/* ============================================
   MatteKoden — Algebra Data
   5 topics × (theory + 3 exercises + quiz)
   ============================================ */

const ALGEBRA_TOPICS = [
  {
    id: 'uttrykk',
    title: 'Uttrykk og forenkling',
    level: 'Ungdomsskole / 1P',
    theory: `
      <h2>Uttrykk og forenkling</h2>
      <p>Et <strong>algebraisk uttrykk</strong> er en kombinasjon av tall, variabler og regneoperasjoner. Å <strong>forenkle</strong> et uttrykk betyr å skrive det på en kortere eller enklere form.</p>

      <h3>Samle like ledd</h3>
      <p>Like ledd har samme variabel opphøyd i samme potens. Vi kan bare legge sammen eller trekke fra like ledd.</p>
      <div class="math-block">3x + 5x = 8x<br>4a + 2b − a = 3a + 2b</div>

      <div class="example-box">
        <div class="example-label">Eksempel</div>
        <p>Forenkle <span class="math-inline">2x + 3y − x + 5y</span></p>
        <p>Vi samler like ledd: <span class="math-inline">(2x − x) + (3y + 5y) = x + 8y</span></p>
      </div>

      <h3>Multiplikasjon med parenteser</h3>
      <p>Når vi ganger et tall med en parentes, ganger vi med hvert ledd inni parentesen.</p>
      <div class="math-block">a(b + c) = ab + ac</div>

      <div class="example-box">
        <div class="example-label">Eksempel</div>
        <p>Utvid <span class="math-inline">3(2x − 4)</span></p>
        <p><span class="math-inline">3 · 2x + 3 · (−4) = 6x − 12</span></p>
      </div>

      <div class="tip-box">Husk: Minus foran en parentes snur fortegnet til alle leddene inni.</div>
    `,
    exercises: [
      {
        question: 'Forenkle uttrykket: <span class="math-inline">5x + 3 − 2x + 7</span>',
        answer: '3x+10',
        acceptAlso: ['3x + 10'],
        difficulty: 'easy',
        hint: 'Samle x-leddene for seg og tallene for seg.',
        steps: [
          'Sorter like ledd: (5x − 2x) + (3 + 7)',
          'Regn ut x-leddene: 5x − 2x = 3x',
          'Regn ut tallene: 3 + 7 = 10',
          'Svar: 3x + 10'
        ]
      },
      {
        question: 'Utvid og forenkle: <span class="math-inline">2(3a + 4) − 5a</span>',
        answer: 'a+8',
        acceptAlso: ['a + 8', '1a+8', '1a + 8'],
        difficulty: 'medium',
        hint: 'Multipliser først 2 med hvert ledd i parentesen, så forenkle.',
        steps: [
          'Utvid parentesen: 2 · 3a + 2 · 4 − 5a',
          'Regn ut: 6a + 8 − 5a',
          'Samle like ledd: (6a − 5a) + 8',
          'Svar: a + 8'
        ]
      },
      {
        question: 'Forenkle: <span class="math-inline">4(x − 2) − 3(x + 1)</span>',
        answer: 'x-11',
        acceptAlso: ['x − 11', 'x- 11', 'x -11', 'x - 11'],
        difficulty: 'hard',
        hint: 'Utvid begge parentesene først. Husk at minus foran parentesen snur fortegnene.',
        steps: [
          'Utvid første parentes: 4x − 8',
          'Utvid andre parentes: −3x − 3',
          'Kombiner: 4x − 8 − 3x − 3',
          'Samle like ledd: (4x − 3x) + (−8 − 3)',
          'Svar: x − 11'
        ]
      }
    ],
    quiz: [
      {
        question: 'Hva er <span class="math-inline">7y − 3y</span> forenklet?',
        options: ['4y', '10y', '4', '21y'],
        correct: 0
      },
      {
        question: 'Hva er <span class="math-inline">3(x + 5)</span> utvidet?',
        options: ['3x + 5', '3x + 15', 'x + 15', '3x + 8'],
        correct: 1
      },
      {
        question: 'Forenkle <span class="math-inline">2a + 3b − a + b</span>',
        options: ['3a + 4b', 'a + 4b', '2a + 4b', 'a + 3b'],
        correct: 1
      },
      {
        question: 'Hva er <span class="math-inline">−2(x − 3)</span>?',
        options: ['−2x − 3', '−2x + 6', '−2x − 6', '2x − 6'],
        correct: 1
      },
      {
        question: 'Forenkle <span class="math-inline">5(2x + 1) − 3x</span>',
        options: ['7x + 1', '7x + 5', '13x + 1', '10x − 3'],
        correct: 1
      }
    ]
  },

  {
    id: 'likninger',
    title: 'Likninger',
    level: 'Ungdomsskole / 1P',
    theory: `
      <h2>Likninger</h2>
      <p>En <strong>likning</strong> er et utsagn om at to uttrykk er like. Å <strong>løse</strong> en likning betyr å finne verdien av den ukjente (vanligvis x) som gjør at likheten stemmer.</p>

      <h3>Grunnregelen</h3>
      <p>Du kan gjøre hva du vil med en likning — så lenge du gjør <strong>det samme på begge sider</strong>.</p>
      <div class="math-block">x + 5 = 12<br>x + 5 − 5 = 12 − 5<br>x = 7</div>

      <h3>Likninger med x på begge sider</h3>
      <p>Samle alle x-ledd på én side og alle tall på den andre.</p>
      <div class="math-block">3x + 2 = x + 10<br>3x − x = 10 − 2<br>2x = 8<br>x = 4</div>

      <div class="example-box">
        <div class="example-label">Eksempel</div>
        <p>Løs <span class="math-inline">5x − 3 = 2x + 9</span></p>
        <p>Flytt x: <span class="math-inline">5x − 2x = 9 + 3</span></p>
        <p><span class="math-inline">3x = 12</span></p>
        <p><span class="math-inline">x = 4</span></p>
      </div>

      <h3>Likninger med parenteser</h3>
      <p>Utvid parentesene først, så løs som vanlig.</p>

      <div class="tip-box">Sjekk alltid svaret ditt ved å sette x-verdien tilbake i den opprinnelige likningen!</div>
    `,
    exercises: [
      {
        question: 'Løs likningen: <span class="math-inline">3x + 7 = 22</span>',
        answer: '5',
        acceptAlso: ['x=5', 'x = 5'],
        difficulty: 'easy',
        hint: 'Trekk fra 7 på begge sider, deretter del på 3.',
        steps: [
          '3x + 7 = 22',
          'Trekk fra 7: 3x = 22 − 7 = 15',
          'Del på 3: x = 15 / 3',
          'Svar: x = 5'
        ]
      },
      {
        question: 'Løs likningen: <span class="math-inline">4x − 5 = 2x + 9</span>',
        answer: '7',
        acceptAlso: ['x=7', 'x = 7'],
        difficulty: 'medium',
        hint: 'Flytt x-leddene til venstre og tallene til høyre.',
        steps: [
          '4x − 5 = 2x + 9',
          'Flytt x: 4x − 2x = 9 + 5',
          '2x = 14',
          'x = 7'
        ]
      },
      {
        question: 'Løs likningen: <span class="math-inline">2(x + 3) = 5x − 6</span>',
        answer: '4',
        acceptAlso: ['x=4', 'x = 4'],
        difficulty: 'hard',
        hint: 'Utvid parentesen først: 2x + 6 = 5x − 6',
        steps: [
          'Utvid: 2x + 6 = 5x − 6',
          'Flytt x-ledd: 2x − 5x = −6 − 6',
          '−3x = −12',
          'x = 4'
        ]
      }
    ],
    quiz: [
      {
        question: 'Hva er løsningen av <span class="math-inline">x + 8 = 15</span>?',
        options: ['x = 23', 'x = 7', 'x = 8', 'x = −7'],
        correct: 1
      },
      {
        question: 'Løs <span class="math-inline">2x = 18</span>',
        options: ['x = 36', 'x = 16', 'x = 9', 'x = 20'],
        correct: 2
      },
      {
        question: 'Løs <span class="math-inline">5x − 10 = 3x + 4</span>',
        options: ['x = 7', 'x = 3', 'x = −3', 'x = 14'],
        correct: 0
      },
      {
        question: 'Løs <span class="math-inline">3(x − 2) = 12</span>',
        options: ['x = 2', 'x = 6', 'x = 4', 'x = 10'],
        correct: 1
      },
      {
        question: 'Hva er x hvis <span class="math-inline">7 − x = 3</span>?',
        options: ['x = 10', 'x = 4', 'x = −4', 'x = 3'],
        correct: 1
      }
    ]
  },

  {
    id: 'ulikheter',
    title: 'Ulikheter',
    level: '1P / 1T',
    theory: `
      <h2>Ulikheter</h2>
      <p>En <strong>ulikhet</strong> bruker tegnene <span class="math-inline">&lt;</span>, <span class="math-inline">&gt;</span>, <span class="math-inline">≤</span> eller <span class="math-inline">≥</span> i stedet for likhetstegn.</p>

      <h3>Løse ulikheter</h3>
      <p>Vi løser ulikheter på nesten samme måte som likninger. <strong>Men:</strong> når vi ganger eller deler med et negativt tall, må vi <strong>snu ulikhetstegnet</strong>.</p>

      <div class="math-block">2x + 3 &lt; 11<br>2x &lt; 8<br>x &lt; 4</div>

      <div class="example-box">
        <div class="example-label">Eksempel med fortegnbytte</div>
        <p>Løs <span class="math-inline">−3x &gt; 12</span></p>
        <p>Del på −3 og <strong>snu tegnet</strong>: <span class="math-inline">x &lt; −4</span></p>
      </div>

      <h3>Doble ulikheter</h3>
      <p>Noen ganger har vi ulikheter med to grenser:</p>
      <div class="math-block">−2 &lt; x + 1 ≤ 5<br>−3 &lt; x ≤ 4</div>

      <div class="tip-box">Husk: Snuing av ulikhetstegnet gjelder KUN ved ganging/deling med negativt tall, ikke ved addisjon/subtraksjon.</div>
    `,
    exercises: [
      {
        question: 'Løs ulikheten: <span class="math-inline">2x + 1 &lt; 9</span>. Skriv svaret som f.eks. <span class="math-inline">x&lt;4</span>',
        answer: 'x<4',
        acceptAlso: ['x < 4', 'x<4'],
        difficulty: 'easy',
        hint: 'Trekk fra 1 på begge sider, deretter del på 2.',
        steps: [
          '2x + 1 < 9',
          'Trekk fra 1: 2x < 8',
          'Del på 2: x < 4',
          'Svar: x < 4'
        ]
      },
      {
        question: 'Løs ulikheten: <span class="math-inline">5 − x ≥ 2</span>',
        answer: 'x≤3',
        acceptAlso: ['x <= 3', 'x ≤ 3', 'x<=3', 'x≤3'],
        difficulty: 'medium',
        hint: 'Flytt x til én side. Husk fortegnbytte når du ganger/deler med negativt tall.',
        steps: [
          '5 − x ≥ 2',
          'Trekk fra 5: −x ≥ −3',
          'Gang med −1 (snu tegnet!): x ≤ 3',
          'Svar: x ≤ 3'
        ]
      },
      {
        question: 'Løs: <span class="math-inline">3(x − 1) &gt; 2x + 4</span>',
        answer: 'x>7',
        acceptAlso: ['x > 7', 'x>7'],
        difficulty: 'hard',
        hint: 'Utvid parentesen først, samle x på én side.',
        steps: [
          'Utvid: 3x − 3 > 2x + 4',
          'Flytt x: 3x − 2x > 4 + 3',
          'x > 7',
          'Svar: x > 7'
        ]
      }
    ],
    quiz: [
      {
        question: 'Løs <span class="math-inline">x + 5 &gt; 8</span>',
        options: ['x > 3', 'x > 13', 'x < 3', 'x ≥ 3'],
        correct: 0
      },
      {
        question: 'Hva skjer når vi ganger en ulikhet med et negativt tall?',
        options: ['Ingenting endres', 'Ulikhetstegnet snur', 'Vi må sette inn absoluttverdi', 'Ulikheten blir en likning'],
        correct: 1
      },
      {
        question: 'Løs <span class="math-inline">−2x &lt; 10</span>',
        options: ['x < −5', 'x > −5', 'x < 5', 'x > 5'],
        correct: 1
      },
      {
        question: 'Løs <span class="math-inline">4x − 3 ≤ x + 6</span>',
        options: ['x ≤ 3', 'x ≤ 1', 'x ≥ 3', 'x ≤ 9'],
        correct: 0
      },
      {
        question: 'Hvilken x-verdi er IKKE en løsning av <span class="math-inline">x &gt; 2</span>?',
        options: ['x = 3', 'x = 2.5', 'x = 100', 'x = 2'],
        correct: 3
      }
    ]
  },

  {
    id: 'faktorisering',
    title: 'Faktorisering',
    level: '1P / 1T',
    theory: `
      <h2>Faktorisering</h2>
      <p><strong>Faktorisering</strong> er det motsatte av å utvide parenteser. Vi skriver et uttrykk som et produkt av faktorer.</p>

      <h3>Felles faktor</h3>
      <p>Finn den største felles faktoren og sett den utenfor parentesen.</p>
      <div class="math-block">6x + 9 = 3(2x + 3)<br>4x² + 8x = 4x(x + 2)</div>

      <div class="example-box">
        <div class="example-label">Eksempel</div>
        <p>Faktoriser <span class="math-inline">10a − 15</span></p>
        <p>Felles faktor er 5: <span class="math-inline">5(2a − 3)</span></p>
      </div>

      <h3>Konjugatsetningen</h3>
      <p>Et viktig faktoriseringsverktøy:</p>
      <div class="math-block">a² − b² = (a + b)(a − b)</div>

      <div class="example-box">
        <div class="example-label">Eksempel</div>
        <p>Faktoriser <span class="math-inline">x² − 25</span></p>
        <p>Her er a = x og b = 5: <span class="math-inline">(x + 5)(x − 5)</span></p>
      </div>

      <h3>Kvadratsetningene</h3>
      <div class="math-block">(a + b)² = a² + 2ab + b²<br>(a − b)² = a² − 2ab + b²</div>

      <div class="tip-box">Faktorisering er nøkkelen til å forenkle brøker med bokstavuttrykk og til å løse andregradslikninger.</div>
    `,
    exercises: [
      {
        question: 'Faktoriser: <span class="math-inline">8x + 12</span>',
        answer: '4(2x+3)',
        acceptAlso: ['4(2x + 3)'],
        difficulty: 'easy',
        hint: 'Hva er den største felles faktoren for 8 og 12?',
        steps: [
          'Finn felles faktor: SFF(8, 12) = 4',
          '8x ÷ 4 = 2x',
          '12 ÷ 4 = 3',
          'Svar: 4(2x + 3)'
        ]
      },
      {
        question: 'Faktoriser: <span class="math-inline">x² − 16</span> (bruk konjugatsetningen)',
        answer: '(x+4)(x-4)',
        acceptAlso: ['(x + 4)(x - 4)', '(x+4)(x−4)', '(x + 4)(x − 4)', '(x-4)(x+4)', '(x − 4)(x + 4)'],
        difficulty: 'medium',
        hint: 'Her er 16 = 4². Bruk a² − b² = (a + b)(a − b).',
        steps: [
          'Gjenkjenn mønsteret: x² − 16 = x² − 4²',
          'Bruk konjugatsetningen: a² − b² = (a + b)(a − b)',
          'Her er a = x og b = 4',
          'Svar: (x + 4)(x − 4)'
        ]
      },
      {
        question: 'Faktoriser: <span class="math-inline">3x² + 6x</span>',
        answer: '3x(x+2)',
        acceptAlso: ['3x(x + 2)'],
        difficulty: 'medium',
        hint: 'Begge ledd har 3 og x som felles faktorer.',
        steps: [
          'Finn felles faktor: SFF = 3x',
          '3x² ÷ 3x = x',
          '6x ÷ 3x = 2',
          'Svar: 3x(x + 2)'
        ]
      }
    ],
    quiz: [
      {
        question: 'Hva er <span class="math-inline">6a + 9</span> faktorisert?',
        options: ['3(2a + 3)', '6(a + 3)', '3(2a + 9)', '2(3a + 9)'],
        correct: 0
      },
      {
        question: 'Faktoriser <span class="math-inline">x² − 9</span>',
        options: ['(x − 3)²', '(x + 3)(x − 3)', '(x + 9)(x − 1)', 'x(x − 9)'],
        correct: 1
      },
      {
        question: 'Hva er konjugatsetningen?',
        options: ['a² + b² = (a+b)²', 'a² − b² = (a+b)(a−b)', '(a+b)² = a² + b²', 'a² − b² = (a−b)²'],
        correct: 1
      },
      {
        question: 'Faktoriser <span class="math-inline">5x² − 10x</span>',
        options: ['5(x² − 2x)', '5x(x − 2)', 'x(5x − 10)', '10x(x − 1)'],
        correct: 1
      },
      {
        question: 'Hva er <span class="math-inline">(a + b)²</span> utvidet?',
        options: ['a² + b²', 'a² + ab + b²', 'a² + 2ab + b²', '2a² + 2b²'],
        correct: 2
      }
    ]
  },

  {
    id: 'formler',
    title: 'Formler og omforming',
    level: '1P / 1T / R1',
    theory: `
      <h2>Formler og omforming</h2>
      <p>Formler beskriver sammenhenger mellom størrelser. <strong>Omforming</strong> betyr å løse en formel med hensyn på en bestemt variabel.</p>

      <h3>Strategi for omforming</h3>
      <p>Samme regler som for likninger: gjør det samme på begge sider for å isolere variabelen du vil ha alene.</p>

      <div class="example-box">
        <div class="example-label">Eksempel 1 — Fart</div>
        <p>Formelen <span class="math-inline">s = v · t</span> (strekning = fart × tid)</p>
        <p>Løs for v: <span class="math-inline">v = s / t</span></p>
        <p>Løs for t: <span class="math-inline">t = s / v</span></p>
      </div>

      <div class="example-box">
        <div class="example-label">Eksempel 2 — Sirkelens areal</div>
        <p>Formelen <span class="math-inline">A = πr²</span></p>
        <p>Løs for r: del på π, ta kvadratroten:</p>
        <p><span class="math-inline">r = √(A / π)</span></p>
      </div>

      <h3>Omforming med brøk</h3>
      <p>Når variabelen er i nevneren, gang begge sider med nevneren for å «befri» den.</p>
      <div class="math-block">Formelen: v = s / t<br>Gang med t: vt = s<br>Del på v: t = s / v</div>

      <div class="tip-box">Tips: Skriv hvert steg under hverandre og marker hvilken operasjon du gjør. Det gjør det lettere å unngå feil.</div>
    `,
    exercises: [
      {
        question: 'Formelen er <span class="math-inline">A = b · h</span>. Løs for h.',
        answer: 'h=A/b',
        acceptAlso: ['h = A/b', 'A/b', 'h=A / b', 'h = A / b'],
        difficulty: 'easy',
        hint: 'Del begge sider på b.',
        steps: [
          'Start: A = b · h',
          'Del begge sider på b:',
          'A / b = h',
          'Svar: h = A / b'
        ]
      },
      {
        question: 'Formelen er <span class="math-inline">F = m · a</span>. Løs for m.',
        answer: 'm=F/a',
        acceptAlso: ['m = F/a', 'F/a', 'm=F / a', 'm = F / a'],
        difficulty: 'easy',
        hint: 'Del begge sider på a.',
        steps: [
          'Start: F = m · a',
          'Del begge sider på a:',
          'F / a = m',
          'Svar: m = F / a'
        ]
      },
      {
        question: 'Formelen er <span class="math-inline">P = 2l + 2b</span> (omkrets av rektangel). Løs for l.',
        answer: 'l=(P-2b)/2',
        acceptAlso: ['l = (P-2b)/2', 'l = (P - 2b) / 2', '(P-2b)/2', '(P - 2b)/2', 'l=(P-2b) / 2'],
        difficulty: 'hard',
        hint: 'Trekk fra 2b på begge sider, deretter del på 2.',
        steps: [
          'Start: P = 2l + 2b',
          'Trekk fra 2b: P − 2b = 2l',
          'Del på 2: (P − 2b) / 2 = l',
          'Svar: l = (P − 2b) / 2'
        ]
      }
    ],
    quiz: [
      {
        question: 'Formelen er <span class="math-inline">v = s/t</span>. Hva er t?',
        options: ['t = v/s', 't = s/v', 't = sv', 't = s − v'],
        correct: 1
      },
      {
        question: 'Løs <span class="math-inline">A = ½bh</span> for b:',
        options: ['b = Ah/2', 'b = 2Ah', 'b = 2A/h', 'b = A/2h'],
        correct: 2
      },
      {
        question: 'Formelen er <span class="math-inline">E = mc²</span>. Hva er m?',
        options: ['m = Ec²', 'm = E/c²', 'm = c²/E', 'm = √(E/c)'],
        correct: 1
      },
      {
        question: 'Løs <span class="math-inline">y = mx + b</span> for x:',
        options: ['x = y − b/m', 'x = (y − b)/m', 'x = ym − b', 'x = (y + b)/m'],
        correct: 1
      },
      {
        question: 'Formelen er <span class="math-inline">C = 2πr</span>. Hva er r?',
        options: ['r = 2πC', 'r = C/2π', 'r = C − 2π', 'r = 2C/π'],
        correct: 1
      }
    ]
  }
];
