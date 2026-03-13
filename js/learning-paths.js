/* ============================================
   MatteKoden — Læringstier (Learning Paths)
   Recommended progression for each subject
   ============================================ */

const LEARNING_PATHS = {
  'blandet': {
    title: 'Matematikk — Blandet',
    desc: 'Blandede oppgaver som tester deg på tvers av nivåer',
    steps: [
      { id: 'grunnleggende', title: 'Grunnleggende regneregler', desc: 'Brøk, prosent, potenser' },
      { id: 'algebra-intro', title: 'Algebra-intro', desc: 'Uttrykk og likninger' },
      { id: 'funksjoner-intro', title: 'Funksjoner-intro', desc: 'Lineære og kvadratiske' },
      { id: 'geometri-intro', title: 'Geometri-intro', desc: 'Areal, volum, Pytagoras' },
      { id: 'statistikk-intro', title: 'Statistikk-intro', desc: 'Gjennomsnitt, median, diagram' },
      { id: 'avansert-blandet', title: 'Avansert blanding', desc: 'Oppgaver som kombinerer flere temaer' },
    ]
  },

  '1p': {
    title: '1P — Matematikk',
    desc: 'Praktisk matte for VG1 — økonomi, statistikk og hverdagsmatematikk',
    steps: [
      { id: 'tall-regning', title: 'Tall og regning', desc: 'Brøk, prosent, prosentpoeng, vekstfaktor' },
      { id: 'algebra-1p', title: 'Algebra', desc: 'Uttrykk, likninger og formler' },
      { id: 'funksjoner-1p', title: 'Lineære funksjoner', desc: 'Stigningstall, konstantledd, grafisk løsning' },
      { id: 'okonomi', title: 'Økonomi', desc: 'Lån, renter, sparing, budsjett' },
      { id: 'statistikk-1p', title: 'Statistikk', desc: 'Sentralmål, spredningsmål, diagrammer' },
      { id: 'geometri-1p', title: 'Geometri', desc: 'Areal, volum, formlikhet, Pytagoras' },
      { id: 'sannsynlighet-1p', title: 'Sannsynlighet', desc: 'Venndiagram, relativ frekvens, uniform modell' },
    ]
  },

  '1t': {
    title: '1T — Matematikk',
    desc: 'Teoretisk matte for VG1 — grunnlaget for R1 og R2',
    steps: [
      { id: 'tallregning-1t', title: 'Tall og algebra', desc: 'Potenser, røtter, regneregler' },
      { id: 'algebra-1t', title: 'Algebra og likninger', desc: 'Faktorisering, brøklikninger, ulikheter' },
      { id: 'funksjoner-1t', title: 'Funksjoner', desc: 'Lineære, kvadratiske, polynomer' },
      { id: 'kvadratiske-1t', title: 'Kvadratiske funksjoner', desc: 'Nullpunkter, abc-formelen, grafanalyse' },
      { id: 'geometri-1t', title: 'Geometri', desc: 'Pytagoras, formlikhet, trigonometri i rettvinklede trekanter' },
      { id: 'sannsynlighet-1t', title: 'Sannsynlighet', desc: 'Kombinatorikk, ordnet/uordnet utvalg' },
    ]
  },

  'r1': {
    title: 'R1 — Matematikk',
    desc: 'Realfagsmatematikk VG2 — bygger videre på 1T',
    prereq: '1T — Matematikk',
    steps: [
      { id: 'algebra-r1', title: 'Algebra', desc: 'Polynomdivisjon, faktorisering, rasjonale uttrykk' },
      { id: 'logaritmer', title: 'Logaritmer', desc: 'Logaritmeregler, eksponentiallikninger' },
      { id: 'funksjoner-r1', title: 'Funksjoner og grafanalyse', desc: 'Sammensatte funksjoner, asymptotisk oppførsel' },
      { id: 'derivasjon-r1', title: 'Derivasjon', desc: 'Derivasjonsregler, kjerneregelen, ekstremalpunkter' },
      { id: 'kombinatorikk-r1', title: 'Kombinatorikk', desc: 'Binomialkoeffisienter, pascals trekant' },
      { id: 'sannsynlighet-r1', title: 'Sannsynlighet', desc: 'Betinget sannsynlighet, Bayes\' setning' },
      { id: 'geometri-r1', title: 'Vektorer i planet', desc: 'Vektorregning, skalarprodukt, parameterform' },
    ]
  },

  'r2': {
    title: 'R2 — Matematikk',
    desc: 'Realfagsmatematikk VG3 — det tyngste mattefaget på VGS',
    prereq: 'R1 — Matematikk',
    steps: [
      { id: 'rekker', title: 'Rekker og følger', desc: 'Aritmetiske, geometriske rekker, konvergens' },
      { id: 'integrasjon-r2', title: 'Integrasjon', desc: 'Ubestemt/bestemt integral, substitusjon, delvis integrasjon' },
      { id: 'diff-likninger', title: 'Differensiallikninger', desc: 'Separable, lineære 1. ordens diff.likninger' },
      { id: 'funksjonsdrofting', title: 'Funksjonsdrøfting', desc: 'Vendepunkter, krumning, analysere komplekse funksjoner' },
      { id: 'romgeometri', title: 'Romgeometri', desc: 'Vektorer i rommet, planlikninger, avstand punkt–plan' },
    ]
  },

  'tma4100': {
    title: 'Matematikk 1 (TMA4100)',
    desc: 'NTNU — Ettvartiabel kalkulus med vekt på bevis og forståelse',
    prereq: 'R2 — Matematikk',
    steps: [
      { id: 'grenser-4100', title: 'Grenseverdier og kontinuitet', desc: 'Epsilon-delta, skviseteoremet' },
      { id: 'derivasjon-4100', title: 'Derivasjon', desc: 'Middelverdisetningen, L\'Hôpitals regel, Taylorpolynom' },
      { id: 'integrasjon-4100', title: 'Integrasjon', desc: 'Riemannintegralet, analysens fundamentalteorem' },
      { id: 'teknikker-4100', title: 'Integrasjonsteknikker', desc: 'Substitusjon, delbrøk, delvis integrasjon' },
      { id: 'rekker-4100', title: 'Uendelige rekker', desc: 'Konvergenstester, potensrekker, Taylorrerekker' },
      { id: 'difflign-4100', title: 'Diff.likninger', desc: '1. og 2. ordens lineære ODE, karakteristisk likning' },
    ]
  },

  'tma4104': {
    title: 'Matematikk 2 (TMA4104)',
    desc: 'NTNU — Lineær algebra og flervariabel kalkulus',
    prereq: 'Matematikk 1 (TMA4100)',
    steps: [
      { id: 'linalg-intro', title: 'Lineær algebra: matriser', desc: 'Radreduksjon, inversmatriser, determinanter' },
      { id: 'vektorrom', title: 'Vektorrom og underrom', desc: 'Lineær uavhengighet, basis, dimensjon' },
      { id: 'egenverdier', title: 'Egenverdier og diagonalisering', desc: 'Karakteristisk polynom, jordanform-intro' },
      { id: 'flervariabel', title: 'Flervariabel kalkulus', desc: 'Partielle deriverte, gradient, kjereregel' },
      { id: 'optimering', title: 'Optimering', desc: 'Lagrange-multiplikatorer, kritiske punkter' },
      { id: 'vektoranalyse', title: 'Vektoranalyse', desc: 'Linje-, flate- og volumintegraler, Green/Stokes' },
    ]
  },

  'algebra': {
    title: 'Algebra',
    desc: 'Komplett algebra fra grunnleggende til avansert',
    steps: [
      { id: 'uttrykk', title: 'Uttrykk og forenkling', desc: 'Like ledd, parenteser, fortegnsregler', active: true },
      { id: 'likninger', title: 'Likninger', desc: 'Første- og andregradslikninger', active: true },
      { id: 'ulikheter', title: 'Ulikheter', desc: 'Løse og tolke ulikheter', active: true },
      { id: 'faktorisering', title: 'Faktorisering', desc: 'Felles faktor, konjugatsetningen, kvadratsetninger', active: true },
      { id: 'formler', title: 'Formler og omforming', desc: 'Isolere variabler i formler', active: true },
    ]
  },

  'analyse': {
    title: 'Analyse / Kalkulus',
    desc: 'Fra grenseverdier til integrasjon og rekker',
    steps: [
      { id: 'grenser', title: 'Grenseverdier', desc: 'Intuisjon, beregning, epsilon-delta' },
      { id: 'kontinuitet', title: 'Kontinuitet', desc: 'Definisjon, skjøtekontinuitet' },
      { id: 'derivasjon', title: 'Derivasjon', desc: 'Definisjonen, regneregler, kjerneregelen' },
      { id: 'anvendelser-deriv', title: 'Anvendelser av derivasjon', desc: 'Ekstremalpunkter, optimering, Newtons metode' },
      { id: 'integrasjon', title: 'Integrasjon', desc: 'Riemann-summer, fundamentalteoremet' },
      { id: 'teknikker', title: 'Integrasjonsteknikker', desc: 'Substitusjon, delvis, delbrøk' },
      { id: 'taylorrekker', title: 'Taylorrekker', desc: 'Taylorpolynom, restledd, konvergens' },
    ]
  },

  'statistikk': {
    title: 'Statistikk',
    desc: 'Beskrivende og slutningsstatistikk',
    steps: [
      { id: 'sentralmal', title: 'Sentralmål', desc: 'Gjennomsnitt, median, modus, kvartiler' },
      { id: 'spredningsmal', title: 'Spredningsmål', desc: 'Standardavvik, varians, variasjonsbredde' },
      { id: 'diagrammer', title: 'Diagrammer', desc: 'Histogram, boksplott, sektordiagram' },
      { id: 'sannsynlighet-stat', title: 'Sannsynlighet', desc: 'Addisjon, multiplikasjon, betinget' },
      { id: 'normalfordeling', title: 'Normalfordeling', desc: 'Standardisering, z-verdier, tabellbruk' },
      { id: 'hypotesetesting', title: 'Hypotesetesting', desc: 'Signifikansnivå, p-verdi, t-test' },
    ]
  },

  'tallteori': {
    title: 'Tallteori',
    desc: 'Heltallenes egenskaper og struktur',
    steps: [
      { id: 'delbarhet', title: 'Delbarhet', desc: 'Divisjon, rest, delbarhetsregler' },
      { id: 'primtall', title: 'Primtall', desc: 'Entydig faktorisering, Eratosthenes sil' },
      { id: 'sff-mfm', title: 'SFF og MFM', desc: 'Euklids algoritme, største felles faktor' },
      { id: 'modulo', title: 'Moduloregning', desc: 'Kongruenser, modulær aritmetikk' },
      { id: 'diofantiske', title: 'Diofantiske likninger', desc: 'Lineære diofantiske likninger, løsbarhet' },
      { id: 'krypto-intro', title: 'Kryptografi-intro', desc: 'RSA-prinsippet, Fermats lille teorem' },
    ]
  },

  'diskret': {
    title: 'Diskret matematikk',
    desc: 'Logikk, grafer og kombinatorikk for informatikk',
    steps: [
      { id: 'logikk', title: 'Logikk', desc: 'Utsagnslogikk, sannhetstabeller, predikatlogikk' },
      { id: 'mengdelaere', title: 'Mengdelære', desc: 'Operasjoner, Venndiagram, kardinalitet' },
      { id: 'relasjoner', title: 'Relasjoner og funksjoner', desc: 'Ekvivalens, ordning, injeksjon/surjeksjon' },
      { id: 'kombinatorikk-disk', title: 'Kombinatorikk', desc: 'Telle-prinsipper, inklusjon–eksklusjon' },
      { id: 'grafteori', title: 'Grafteori', desc: 'Eulersti, trær, planære grafer, farging' },
      { id: 'induksjon', title: 'Induksjon', desc: 'Matematisk induksjon, sterk induksjon' },
    ]
  },

  'numerisk': {
    title: 'Numeriske metoder',
    desc: 'Beregningsmatematikk og algoritmisk problemløsning',
    steps: [
      { id: 'feilanalyse', title: 'Feilanalyse', desc: 'Avrunding, flytall, feilforplantning' },
      { id: 'rotfunksjon', title: 'Likningsløsning', desc: 'Halveringsmetoden, Newtons metode, sekantmetoden' },
      { id: 'interpolasjon', title: 'Interpolasjon', desc: 'Lagrange, Newton, splines' },
      { id: 'num-integrasjon', title: 'Numerisk integrasjon', desc: 'Trapesmetoden, Simpsons regel' },
      { id: 'num-ode', title: 'Numerisk ODE', desc: 'Eulers metode, Runge–Kutta' },
      { id: 'linalg-num', title: 'Lineære systemer', desc: 'Gausseliminasjon, LU-faktorisering, iterative metoder' },
    ]
  },

  'hoyere': {
    title: 'Matematikk — Høyskole/universitet',
    desc: 'Generelle temaer for høyere utdanning',
    steps: [
      { id: 'linalg-gen', title: 'Lineær algebra', desc: 'Matriser, vektorrom, egenverdier' },
      { id: 'analyse-gen', title: 'Matematisk analyse', desc: 'Reell analyse, metriske rom' },
      { id: 'flervariabel-gen', title: 'Flervariabel kalkulus', desc: 'Partielle deriverte, multippelintegraler' },
      { id: 'difflign-gen', title: 'Differensiallikninger', desc: 'ODE, PDE, systemer' },
      { id: 'abstrakt-alg', title: 'Abstrakt algebra', desc: 'Grupper, ringer, kropper' },
      { id: 'topologi-intro', title: 'Topologi-intro', desc: 'Metriske rom, kompakthet, sammenheng' },
    ]
  },

  'fysikk': {
    title: 'Fysikk',
    desc: 'Mekanikk, termodynamikk, elektromagnetisme og mer',
    steps: [
      { id: 'mekanikk', title: 'Mekanikk', desc: 'Newtons lover, energi, bevegelsesmengde' },
      { id: 'termodynamikk', title: 'Termodynamikk', desc: 'Termodynamikkens lover, entropi' },
      { id: 'bolger', title: 'Bølger og svingninger', desc: 'Harmonisk svingning, bølgeligningen, lyd og lys' },
      { id: 'elektro', title: 'Elektromagnetisme', desc: 'Coulombs lov, Maxwells likninger, kretser' },
      { id: 'moderne', title: 'Moderne fysikk', desc: 'Relativitet, kvantemekanikk-intro' },
    ]
  },

  'python': {
    title: 'Python-programmering',
    desc: 'Python for matematikk og naturvitenskap',
    steps: [
      { id: 'py-grunnlag', title: 'Grunnleggende Python', desc: 'Variabler, løkker, funksjoner, betingelser' },
      { id: 'py-funksjoner', title: 'Funksjoner og moduler', desc: 'Egne funksjoner, import, filbehandling' },
      { id: 'py-numpy', title: 'NumPy', desc: 'Arrays, vektorisering, lineær algebra' },
      { id: 'py-plotting', title: 'Matplotlib', desc: 'Grafer, plotting, visualisering' },
      { id: 'py-sympy', title: 'SymPy', desc: 'Symbolsk matematikk, derivasjon, integrasjon' },
      { id: 'py-numerisk', title: 'Numerisk Python', desc: 'SciPy, numeriske metoder, simulering' },
    ]
  },

  'rubiks': {
    title: 'Rubiks Kube',
    desc: 'Fra nybegynner til speed-cubing',
    steps: [
      { id: 'rubiks-intro', title: 'Intro og notasjon', desc: 'Kubens deler, trekk-notasjon (R, U, F...)' },
      { id: 'rubiks-kryss', title: 'Hvitt kryss', desc: 'Lag krysset på undersiden' },
      { id: 'rubiks-forste', title: 'Første lag', desc: 'Plasser hjørnene, fullfør bunnen' },
      { id: 'rubiks-andre', title: 'Andre lag', desc: 'Kantbitene i midtlaget' },
      { id: 'rubiks-gult-kryss', title: 'Gult kryss', desc: 'Orienter kantbitene på toppen' },
      { id: 'rubiks-ferdig', title: 'Fullføre kuben', desc: 'Permuter og orienter siste lags biter' },
    ]
  },

  'udl-info': {
    title: 'Informasjon om UDL',
    desc: 'Ressurser, sammenligning og bakgrunn',
    steps: [
      { id: 'hva-er-udl', title: 'Hva er UDL?', desc: 'Oversikt over plattformen' },
      { id: 'sammenligning', title: 'UDL vs MatteKoden', desc: 'Styrker, svakheter, forskjeller' },
      { id: 'tips', title: 'Tips for å lykkes', desc: 'Hvordan bruke ressursene effektivt' },
    ]
  },

  'annet': {
    title: 'Alt annet',
    desc: 'Spør AI-tutoren om hva som helst',
    steps: [
      { id: 'ai-hjelp', title: 'AI-tutor', desc: 'Skriv inn et spørsmål og få hjelp med en gang' },
    ]
  }
};

/* ============================================
   Render a learning path as HTML
   ============================================ */
function renderLearningPath(pathKey) {
  const path = LEARNING_PATHS[pathKey];
  if (!path) return '';

  const stepsHTML = path.steps.map((step, i) => {
    const isActive = step.active ? ' path-step-active' : '';
    const isLast = i === path.steps.length - 1;
    return `
      <div class="path-step${isActive}">
        <div class="path-step-connector">
          <div class="path-step-dot"></div>
          ${!isLast ? '<div class="path-step-line"></div>' : ''}
        </div>
        <div class="path-step-content">
          <div class="path-step-title">${step.title}</div>
          <div class="path-step-desc">${step.desc}</div>
        </div>
      </div>
    `;
  }).join('');

  const prereqHTML = path.prereq
    ? `<div class="path-prereq">Forkunnskaper: ${path.prereq}</div>`
    : '';

  return `
    <div class="learning-path">
      <div class="path-header">
        <h3 class="path-title">${path.title}</h3>
        <p class="path-desc">${path.desc}</p>
        ${prereqHTML}
      </div>
      <div class="path-steps">
        ${stepsHTML}
      </div>
    </div>
  `;
}
