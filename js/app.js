/* ============================================
   MatteKoden — Core App Logic
   Progress, XP, streaks, animations
   ============================================ */

// --- Storage helpers ---
const MK = {
  get(key, fallback) {
    try { return JSON.parse(localStorage.getItem('mk_' + key)) ?? fallback; }
    catch { return fallback; }
  },
  set(key, val) {
    localStorage.setItem('mk_' + key, JSON.stringify(val));
  }
};

// --- Progress / XP system ---
const Progress = {
  data: null,

  init() {
    this.data = MK.get('progress', {
      xp: 0,
      level: 1,
      streak: 0,
      lastActive: null,
      completed: {},    // { "algebra/uttrykk": { exercises: [true,false,true], quiz: 4 } }
    });
    this.checkStreak();
    this.updateUI();
  },

  checkStreak() {
    const today = new Date().toDateString();
    const last = this.data.lastActive;
    if (!last) {
      this.data.streak = 1;
    } else if (last === today) {
      // same day, keep streak
    } else {
      const diff = (new Date(today) - new Date(last)) / 86400000;
      if (diff <= 1) {
        this.data.streak += 1;
      } else {
        this.data.streak = 1;
      }
    }
    this.data.lastActive = today;
    this.save();
  },

  addXP(amount) {
    this.data.xp += amount;
    // Level up every 100 XP
    this.data.level = Math.floor(this.data.xp / 100) + 1;
    this.save();
    this.updateUI();
    this.showXPToast(amount);
  },

  markExercise(topicKey, index) {
    if (!this.data.completed[topicKey]) {
      this.data.completed[topicKey] = { exercises: [], quiz: 0 };
    }
    this.data.completed[topicKey].exercises[index] = true;
    this.save();
  },

  markQuiz(topicKey, score) {
    if (!this.data.completed[topicKey]) {
      this.data.completed[topicKey] = { exercises: [], quiz: 0 };
    }
    this.data.completed[topicKey].quiz = Math.max(
      this.data.completed[topicKey].quiz, score
    );
    this.save();
  },

  isTopicComplete(topicKey) {
    const c = this.data.completed[topicKey];
    if (!c) return false;
    return c.exercises.filter(Boolean).length >= 3 && c.quiz >= 3;
  },

  getSubjectProgress(subject, topicIds) {
    let done = 0;
    topicIds.forEach(id => {
      if (this.isTopicComplete(subject + '/' + id)) done++;
    });
    return Math.round((done / topicIds.length) * 100);
  },

  save() {
    MK.set('progress', this.data);
  },

  updateUI() {
    // Update nav XP
    const xpEl = document.getElementById('totalXp');
    if (xpEl) xpEl.textContent = this.data.xp + ' XP';

    // Update any progress bars
    document.querySelectorAll('[data-progress-subject]').forEach(el => {
      const pct = el.dataset.progressSubject; // calculated elsewhere
      el.style.width = pct + '%';
    });
  },

  showXPToast(amount) {
    let toast = document.querySelector('.xp-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'xp-toast';
      document.body.appendChild(toast);
    }
    toast.textContent = `+${amount} XP`;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2000);
  }
};

// --- Scroll reveal ---
function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// --- Mobile nav ---
function initMobileNav() {
  const toggle = document.getElementById('mobileToggle');
  const links = document.getElementById('navLinks');
  if (!toggle || !links) return;
  toggle.addEventListener('click', () => {
    links.classList.toggle('open');
  });
}

// --- Init ---
document.addEventListener('DOMContentLoaded', () => {
  Progress.init();
  initReveal();
  initMobileNav();
});
