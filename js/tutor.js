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
      modeBtn.textContent = this.simpleMode ? '👶 Enkel modus PÅ' : '👶 Enkel modus';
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
    if (lower.match(/2\s*[x×]\s*\+\s*3\s*=\s*7/) || lower.includes('2x+3=7') || lower.includes('2x + 3 = 7')) {
      return this.simpleMode
        ? 'Ok, tenk deg at du har noen klosser! 🧱<br><br><span class="step-label">Steg 1:</span>Vi har 2x + 3 = 7. La oss fjerne de 3 klossene fra venstre side. Da fjerner vi 3 fra høyre side også: <span class="math-inline">2x = 4</span><br><br><span class="step-label">Steg 2:</span>Nå har vi 2 grupper med x-klosser som til sammen er 4. Deler vi 4 på 2, får vi: <span class="math-inline">x = 2</span> 🎉'
        : '<span class="step-label">Steg 1:</span>Trekk fra 3 på begge sider:<br><span class="math-inline">2x = 7 − 3 = 4</span><br><br><span class="step-label">Steg 2:</span>Del på 2:<br><span class="math-inline">x = 4/2 = 2</span><br><br>✅ Sjekk: 2(2) + 3 = 4 + 3 = 7 ✓';
    }

    if (lower.includes('x²') || lower.includes('x^2') || lower.includes('andregradsligning') || lower.includes('kvadratisk')) {
      return this.simpleMode
        ? 'En andregradsligning er som å finne hvor en ball som kastes i luften lander! 🏀<br><br>Ballen lager en bue (parabel). Punktene der buen treffer bakken er løsningene. Vi bruker en magisk formel som heter <span class="math-inline">abc-formelen</span> for å finne dem!'
        : 'For å løse <span class="math-inline">ax² + bx + c = 0</span> bruker vi abc-formelen:<br><br><span class="math-inline">x = (−b ± √(b²−4ac)) / 2a</span><br><br><span class="step-label">Fremgangsmåte:</span><br>1. Identifiser a, b og c<br>2. Regn ut diskriminanten: b² − 4ac<br>3. Sett inn i formelen<br>4. Regn ut begge løsningene (+ og −)';
    }

    if (lower.includes('faktoriser') || lower.includes('faktorisering')) {
      return this.simpleMode
        ? 'Faktorisering er som å pakke ting ned i en boks! 📦<br><br>Hvis du har <span class="math-inline">6 epler + 9 pærer</span>, kan du si: "Jeg har <span class="math-inline">3 × (2 epler + 3 pærer)</span>". Du finner det som er felles og setter det utenfor!'
        : 'For å faktorisere et uttrykk:<br><br><span class="step-label">Metode 1 — Felles faktor:</span><br>Finn SFF og sett utenfor parentes.<br>F.eks: <span class="math-inline">6x + 9 = 3(2x + 3)</span><br><br><span class="step-label">Metode 2 — Konjugatsetningen:</span><br><span class="math-inline">a² − b² = (a+b)(a−b)</span><br><br>Lim inn uttrykket du vil faktorisere, så hjelper jeg deg steg for steg!';
    }

    if (lower.includes('ulikhet') || lower.includes('ulikheter')) {
      return this.simpleMode
        ? 'En ulikhet er som en vippeleke! ⚖️<br><br>I stedet for at sidene er helt like (=), er den ene siden tyngre (&gt;) eller lettere (&lt;). Du løser den akkurat som en likning, men PASS PÅ: Hvis du ganger med minus, snur vippeleken seg!'
        : 'Ulikheter løses som likninger, med én viktig forskjell:<br><br>⚠️ <strong>Når du ganger eller deler med et negativt tall, snur ulikhetstegnet!</strong><br><br>Eksempel:<br><span class="math-inline">−2x &gt; 6</span><br>Del på −2 (snu tegnet!):<br><span class="math-inline">x &lt; −3</span>';
    }

    if (lower.includes('derivasjon') || lower.includes('deriver')) {
      return this.simpleMode
        ? 'Derivasjon handler om fart og endring! 🚗<br><br>Tenk deg at du kjører bil. Speedometeret viser derivasjonen — altså hvor fort posisjonen din endrer seg akkurat nå. Derivasjon er en dings som finner «farten» til en hvilken som helst kurve!'
        : 'Derivasjon finner den momentane endringsraten.<br><br><span class="step-label">Potensregelen:</span><br><span class="math-inline">f(x) = xⁿ → f\'(x) = nxⁿ⁻¹</span><br><br><span class="step-label">Eksempler:</span><br><span class="math-inline">f(x) = x³ → f\'(x) = 3x²</span><br><span class="math-inline">f(x) = 5x² → f\'(x) = 10x</span><br><br>Send meg en funksjon, så deriverer jeg den for deg!';
    }

    if (lower.includes('hei') || lower.includes('hallo') || lower.includes('heisann')) {
      return `Hei! 👋 Jeg er MatteKoden-tutoren din. Still meg et mattespørsmål, lim inn en oppgave, eller spør om et tema — f.eks. «forklar faktorisering» eller «løs 2x + 3 = 7».`;
    }

    if (lower.includes('hvem') || lower.includes('hva er du')) {
      return 'Jeg er MatteKodens AI-tutor! 🤖 Jeg kan hjelpe deg med matte fra ungdomsskole til universitet. Prøv å lime inn en oppgave eller spør om et tema!';
    }

    // Generic fallback with useful suggestion
    const fallbacks = [
      `Godt spørsmål! La meg tenke...<br><br>Kan du skrive oppgaven/spørsmålet på formen «løs ...» eller «forklar ...»? Da kan jeg gi deg et bedre svar.<br><br>Jeg er best på:<br>• Likninger og ulikheter<br>• Faktorisering<br>• Derivasjon<br>• Formeloppsett`,
      `Hmm, jeg trenger litt mer kontekst. 🤔<br><br>Prøv å:<br>1. Lime inn den eksakte oppgaven<br>2. Spør «forklar [tema]»<br>3. Skriv «løs [likning]»<br><br>Eksempel: «løs 3x − 7 = 14»`,
      `Bra at du spør! Prøv å formulere spørsmålet som en matteoppgave, f.eks.:<br><br><span class="math-inline">2x + 5 = 13</span><br><br>…eller spør om et tema som «hva er konjugatsetningen?»`
    ];
    return fallbacks[Math.floor(Math.random() * fallbacks.length)];
  }
};
