/* ============================================
   MatteKoden — AI Tutor Chat (mocked)
   ============================================ */

const TutorChat = {
  panel: null,
  messages: null,
  input: null,
  simpleMode: false,
  isOpen: false,

  init() {
    this.panel = document.querySelector('.tutor-panel');
    this.messages = document.querySelector('.tutor-messages');
    this.input = document.querySelector('.tutor-input');
    const toggle = document.querySelector('.tutor-toggle');
    const sendBtn = document.querySelector('.tutor-send');
    const modeBtn = document.querySelector('.tutor-mode-toggle');

    if (!this.panel) return;

    toggle.addEventListener('click', () => this.toggle());
    sendBtn.addEventListener('click', () => this.send());
    this.input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') this.send();
    });
    modeBtn.addEventListener('click', () => {
      this.simpleMode = !this.simpleMode;
      modeBtn.classList.toggle('active', this.simpleMode);
      modeBtn.textContent = this.simpleMode ? 'Enkel modus PA' : 'Enkel modus';
    });
  },

  toggle() {
    this.isOpen = !this.isOpen;
    this.panel.classList.toggle('open', this.isOpen);
    if (this.isOpen) this.input.focus();
  },

  send() {
    const text = this.input.value.trim();
    if (!text) return;
    this.addMessage(text, 'user');
    this.input.value = '';
    this.showTyping();

    setTimeout(() => {
      this.removeTyping();
      const response = this.getResponse(text);
      this.addMessage(response, 'bot');
    }, 800 + Math.random() * 800);
  },

  addMessage(html, type) {
    const msg = document.createElement('div');
    msg.className = 'tutor-msg ' + type;
    msg.innerHTML = html;
    this.messages.appendChild(msg);
    this.messages.scrollTop = this.messages.scrollHeight;
  },

  showTyping() {
    const typing = document.createElement('div');
    typing.className = 'typing-indicator';
    typing.id = 'typingIndicator';
    typing.innerHTML = '<span></span><span></span><span></span>';
    this.messages.appendChild(typing);
    this.messages.scrollTop = this.messages.scrollHeight;
  },

  removeTyping() {
    const t = document.getElementById('typingIndicator');
    if (t) t.remove();
  },

  getResponse(q) {
    const lower = q.toLowerCase();

    // Pattern matching for common queries
    if (lower.match(/2\s*[x\xd7]\s*\+\s*3\s*=\s*7/) || lower.includes('2x+3=7') || lower.includes('2x + 3 = 7')) {
      return this.simpleMode
        ? 'Ok, tenk deg at du har noen klosser!<br><br><span class="step-label">Steg 1:</span>Vi har 2x + 3 = 7. La oss fjerne de 3 klossene fra venstre side. Da fjerner vi 3 fra hoyre side ogsa: <span class="math-inline">2x = 4</span><br><br><span class="step-label">Steg 2:</span>Na har vi 2 grupper med x-klosser som til sammen er 4. Deler vi 4 pa 2, far vi: <span class="math-inline">x = 2</span>'
        : '<span class="step-label">Steg 1:</span>Trekk fra 3 pa begge sider:<br><span class="math-inline">2x = 7 - 3 = 4</span><br><br><span class="step-label">Steg 2:</span>Del pa 2:<br><span class="math-inline">x = 4/2 = 2</span><br><br>Sjekk: 2(2) + 3 = 4 + 3 = 7 &#10003;';
    }

    if (lower.includes('x\u00b2') || lower.includes('x^2') || lower.includes('andregradsligning') || lower.includes('kvadratisk')) {
      return this.simpleMode
        ? 'En andregradsligning er som a finne hvor en ball som kastes i luften lander!<br><br>Ballen lager en bue (parabel). Punktene der buen treffer bakken er losningene. Vi bruker en magisk formel som heter <span class="math-inline">abc-formelen</span> for a finne dem!'
        : 'For a lose <span class="math-inline">ax\u00b2 + bx + c = 0</span> bruker vi abc-formelen:<br><br><span class="math-inline">x = (-b \u00b1 \u221a(b\u00b2-4ac)) / 2a</span><br><br><span class="step-label">Fremgangsmate:</span><br>1. Identifiser a, b og c<br>2. Regn ut diskriminanten: b\u00b2 - 4ac<br>3. Sett inn i formelen<br>4. Regn ut begge losningene (+ og -)';
    }

    if (lower.includes('faktoriser') || lower.includes('faktorisering')) {
      return this.simpleMode
        ? 'Faktorisering er som a pakke ting ned i en boks!<br><br>Hvis du har <span class="math-inline">6 epler + 9 paerer</span>, kan du si: "Jeg har <span class="math-inline">3 \u00d7 (2 epler + 3 paerer)</span>". Du finner det som er felles og setter det utenfor!'
        : 'For a faktorisere et uttrykk:<br><br><span class="step-label">Metode 1 — Felles faktor:</span><br>Finn SFF og sett utenfor parentes.<br>F.eks: <span class="math-inline">6x + 9 = 3(2x + 3)</span><br><br><span class="step-label">Metode 2 — Konjugatsetningen:</span><br><span class="math-inline">a\u00b2 - b\u00b2 = (a+b)(a-b)</span><br><br>Lim inn uttrykket du vil faktorisere, sa hjelper jeg deg steg for steg!';
    }

    if (lower.includes('ulikhet') || lower.includes('ulikheter')) {
      return this.simpleMode
        ? 'En ulikhet er som en vippeleke!<br><br>I stedet for at sidene er helt like (=), er den ene siden tyngre (&gt;) eller lettere (&lt;). Du loser den akkurat som en likning, men PASS PA: Hvis du ganger med minus, snur vippeleken seg!'
        : 'Ulikheter loses som likninger, med en viktig forskjell:<br><br><strong>Nar du ganger eller deler med et negativt tall, snur ulikhetstegnet!</strong><br><br>Eksempel:<br><span class="math-inline">-2x &gt; 6</span><br>Del pa -2 (snu tegnet!):<br><span class="math-inline">x &lt; -3</span>';
    }

    if (lower.includes('derivasjon') || lower.includes('deriver')) {
      return this.simpleMode
        ? 'Derivasjon handler om fart og endring!<br><br>Tenk deg at du kjorer bil. Speedometeret viser derivasjonen — altsa hvor fort posisjonen din endrer seg akkurat na. Derivasjon er en dings som finner "farten" til en hvilken som helst kurve!'
        : 'Derivasjon finner den momentane endringsraten.<br><br><span class="step-label">Potensregelen:</span><br><span class="math-inline">f(x) = x\u207f \u2192 f\'(x) = nx\u207f\u207b\u00b9</span><br><br><span class="step-label">Eksempler:</span><br><span class="math-inline">f(x) = x\u00b3 \u2192 f\'(x) = 3x\u00b2</span><br><span class="math-inline">f(x) = 5x\u00b2 \u2192 f\'(x) = 10x</span><br><br>Send meg en funksjon, sa deriverer jeg den for deg!';
    }

    if (lower.includes('hei') || lower.includes('hallo') || lower.includes('heisann')) {
      return 'Hei! Jeg er MatteKoden-tutoren din. Still meg et mattesporsmal, lim inn en oppgave, eller spor om et tema — f.eks. «forklar faktorisering» eller «los 2x + 3 = 7».';
    }

    if (lower.includes('hvem') || lower.includes('hva er du')) {
      return 'Jeg er MatteKodens AI-tutor! Jeg kan hjelpe deg med matte fra ungdomsskole til universitet. Prov a lime inn en oppgave eller spor om et tema!';
    }

    // Generic fallback with useful suggestion
    const fallbacks = [
      'Godt sporsmal! La meg tenke...<br><br>Kan du skrive oppgaven/sporsmalet pa formen «los ...» eller «forklar ...»? Da kan jeg gi deg et bedre svar.<br><br>Jeg er best pa:<br>- Likninger og ulikheter<br>- Faktorisering<br>- Derivasjon<br>- Formeloppsett',
      'Hmm, jeg trenger litt mer kontekst.<br><br>Prov a:<br>1. Lime inn den eksakte oppgaven<br>2. Spor «forklar [tema]»<br>3. Skriv «los [likning]»<br><br>Eksempel: «los 3x - 7 = 14»',
      'Bra at du spor! Prov a formulere sporsmalet som en matteoppgave, f.eks.:<br><br><span class="math-inline">2x + 5 = 13</span><br><br>...eller spor om et tema som «hva er konjugatsetningen?»'
    ];
    return fallbacks[Math.floor(Math.random() * fallbacks.length)];
  }
};
