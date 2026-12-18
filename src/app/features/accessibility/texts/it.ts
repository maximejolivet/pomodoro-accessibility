import type { A11yText } from '../accessibility.i18n';

export const text: A11yText = {
  declCommitment:
    "Pomodoro Accessibilità si impegna a rendere accessibile la propria applicazione, conformemente all'articolo 47 della legge francese n. 2005-102 dell'11 febbraio 2005.",
  declVoluntary:
    "Questa applicazione non rientra nell'obbligo di legge, che riguarda gli enti pubblici e le imprese con più di 250 milioni di euro di fatturato. La dichiarazione è pubblicata volontariamente, nel formato previsto dal decreto francese n. 2019-768 del 24 luglio 2019.",
  conformityTitle: 'Stato di conformità',
  conformityText:
    'Pomodoro Accessibilità è <strong>parzialmente conforme</strong> al RGAA 4.1, a causa delle non conformità elencate di seguito.',
  testsTitle: 'Risultati dei test',
  testsText:
    "Non è stato svolto alcun audit di conformità da parte di terzi: si tratta di un'autovalutazione. Non viene quindi indicata alcuna percentuale di conformità - una percentuale senza audit sarebbe fuorviante. Controlli automatici vengono rieseguiti a ogni modifica del codice.",
  nonComplianceTitle: 'Non conformità',
  derogationsTitle: 'Deroghe per onere sproporzionato',
  derogationsText: 'Nessuna.',
  notSubjectTitle: "Contenuti non soggetti all'obbligo di accessibilità",
  notSubjectText: 'Nessuno.',
  establishedTitle: 'Redazione di questa dichiarazione',
  declTech:
    'HTML, CSS, JavaScript (Angular), SVG e ARIA. La versione Android mostra la stessa applicazione in una vista web (Capacitor).',
  declPages:
    "Il timer, il pannello delle impostazioni (Modalità, Statistiche, Impostazioni), l'editor di routine, il tutorial di benvenuto e questa pagina.",
  remedyItems: [
    'scrivere un messaggio al Défenseur des droits;',
    'contattare il delegato del Défenseur des droits della tua zona;',
    'inviare una lettera per posta, gratuitamente e senza affrancatura: Défenseur des droits, Libre réponse 71120, 75342 Paris CEDEX 07.',
  ],
  pageTitle: 'Accessibilità – Pomodoro Accessibilità',
  back: 'Torna al timer',
  skip: 'Vai al contenuto',
  h1: 'Accessibilità',
  heroTitle: "L'accessibilità non è facoltativa",
  heroText:
    'Pomodoro Accessibilità è progettato per funzionare con <strong>te</strong>, in qualunque modo tu interagisca con lo schermo.',
  modesTitle: 'Come funziona Pomodoro per te',
  kbdTitle: 'Solo tastiera',
  kbdIntro: 'Naviga completamente senza mouse.',
  kbdTab: 'tra gli elementi',
  kbdArrowLeft: 'Freccia sinistra',
  kbdArrowRight: 'Freccia destra',
  kbdArrows: 'cambiare scheda',
  kbdPages: 'regolare il quadrante',
  kbdEsc: 'chiudere le finestre',
  kbdFocus: 'Focus sempre visibile',
  srTitle: 'Lettore di schermo',
  srIntro: 'NVDA, JAWS, VoiceOver, TalkBack: tutto funziona.',
  srItems: [
    'Annunci vocali in tempo reale',
    'Etichette e descrizioni complete',
    'Struttura HTML semantica',
    'Regioni ARIA per gli aggiornamenti',
    'Metadati accessibili',
    'Tempo restante detto a voce alta, opzionale',
  ],
  visualTitle: 'Visivo e contrasto',
  visualIntro: 'Leggibile da tutti, qualunque sia la vista.',
  visualItems: [
    'Contrasti di almeno 4.5:1 (WCAG AA)',
    'Modalità scura integrata',
    'Non si affida al solo colore',
    'Carattere OpenDyslexic opzionale',
    'Testo ben spaziato e dimensionato',
    'Avviso visivo regolabile: nessuno, leggero o forte',
  ],
  structureTitle: 'Struttura chiara',
  structureIntro: 'Tutto è organizzato in modo logico.',
  structureItems: [
    'HTML semantico (titoli, sezioni, main)',
    'Gerarchia dei titoli h1, h2, h3',
    'Landmark espliciti',
    'Navigazione prevedibile',
    '8 lingue (FR, EN, ES, DE, IT, PT, AR, JA)',
  ],
  comfortTitle: 'Comfort neurodivergente',
  comfortIntro: 'Calmo, prevedibile, senza sovraccarico.',
  comfortItems: [
    'prefers-reduced-motion rispettato',
    "Interfaccia sobria, adatta all'ADHD",
    'Niente lampeggiamenti rapidi né animazioni forzate',
    'Pause integrate (il Pomodoro dà la struttura)',
    'Riscontri visivi chiari',
    'Routine a pittogrammi: si vede cosa viene dopo, non solo il tempo',
  ],
  profilesTitle: 'Pomodoro funziona per',
  profiles: [
    {
      title: 'Persone non vedenti',
      text: 'Supporto completo per il lettore di schermo',
    },
    {
      title: 'Persone con disabilità motoria',
      text: 'Navigazione completa da tastiera, pulsanti − / + per regolare senza trascinare',
    },
    { title: 'Persone ipovedenti', text: 'Contrasto elevato, zoom supportato' },
    {
      title: 'Persone sorde e con problemi di udito',
      text: 'Suoni opzionali, riscontri visivi',
    },
    {
      title: 'ADHD e autismo',
      text: 'Struttura, chiarezza, nessun sovraccarico',
    },
    {
      title: 'Dislessia',
      text: 'OpenDyslexic, spaziatura, aiuto alla lettura',
    },
    {
      title: 'Persone che non leggono',
      text: 'Ogni passo di una routine porta un pittogramma, prima del nome',
    },
  ],
  neuroTitle: 'Che cos’è la neurodiversità?',
  neuroIntro:
    'I cervelli non funzionano tutti allo stesso modo, e queste differenze sono variazioni umane naturali. È il principio della <strong>neurodiversità</strong>: un approccio sociale, non solo medico, che chiede di adattare l’ambiente invece di «correggere» la persona.',
  neurodivergent: {
    title: 'Neurodivergente',
    text: 'Persona il cui funzionamento neurologico si discosta dalle norme sociali dominanti.',
  },
  neurotypical: {
    title: 'Neurotipica',
    text: 'Persona il cui funzionamento corrisponde a queste norme.',
  },
  neuroProfilesTitle: 'Alcuni profili neurodivergenti',
  neuroProfiles: [
    {
      title: 'ADHD',
      text: 'Difficoltà di attenzione, impulsività, a volte iperattività. Organizzare il tempo e concatenare i compiti richiede più fatica.',
    },
    {
      title: 'Autismo (ASD)',
      text: 'Un modo diverso di comunicare e di percepire gli stimoli: rumore, luce, cambiamenti imprevisti.',
    },
    {
      title: 'Disturbi DYS',
      text: 'Dislessia, discalculia, disprassia… Difficoltà durature e mirate nella lettura, nel calcolo o nella coordinazione.',
    },
    {
      title: 'Disturbo dello sviluppo intellettivo',
      text: 'Un ritmo di apprendimento diverso, che trae vantaggio da istruzioni chiare e semplici.',
    },
    {
      title: 'Sindrome di Gilles de la Tourette',
      text: 'Tic motori o vocali involontari, che peggiorano sotto pressione.',
    },
  ],
  strengthsTitle: 'Punti di forza, non solo difficoltà',
  strengthsText:
    'L’articolo cita la creatività, il pensiero sistemico e ramificato, la perseveranza e l’onestà. Queste differenze possono alimentare innovazione e prestazioni, purché lo strumento non sia un ostacolo in più.',
  actionsTitle: 'Che cosa ne fa Pomodoro Accessibilità',
  actions: [
    'Sessioni brevi seguite da pause, per mantenere l’attenzione senza esaurirsi.',
    'Un’interfaccia sobria, senza lampeggiamenti né animazioni imposte.',
    'Suoni opzionali, per evitare il sovraccarico sensoriale.',
    'Il carattere OpenDyslexic e un testo ben spaziato.',
    'Riscontri chiari a ogni azione, per non dover mai indovinare cosa è successo.',
  ],
  workTitle: 'Anche nel mondo del lavoro',
  workText:
    'La neurodiversità riguarda anche i team. Un timer visivo è un accorgimento semplice e discreto, utile a tutti senza mettere in evidenza nessuno.',
  workItems: [
    'Sessioni di concentrazione a blocchi Pomodoro, con pause.',
    'Tre traguardi prima della fine, calcolati sulla durata scelta, per concludere e cambiare argomento senza stacchi bruschi.',
    'Una durata visibile a tutti durante riunioni e colloqui.',
    'Notifiche discrete, suoni disattivabili in open space o in smart working.',
  ],
  newTab: ' (nuova scheda)',
  criteriaTitle: 'Standard a cui puntiamo',
  criteriaStatement:
    '<strong>Pomodoro Accessibilità punta a</strong> <mark>RGAA 4.1</mark> (Francia) e <mark>WCAG 2.1 AA</mark> (internazionale). <strong>Stato: parzialmente conforme.</strong>',
  criteriaNote:
    'Valutazione svolta con lo strumento automatico axe-core e una revisione del codice, senza un audit manuale completo né test con lettore di schermo. 11 temi RGAA si applicano a questa applicazione.',
  badgesLabel: 'Temi RGAA presi in considerazione',
  badges: [
    'Immagini',
    'Colori',
    'Multimedia',
    'Tabelle',
    'Link e pulsanti',
    'Script e tastiera',
    'Elementi obbligatori',
    'Strutturazione',
    'Moduli',
    'Navigazione',
    'Consultazione',
  ],
  stackLabel: 'Realizzato con',
  stack: [
    'Angular 22',
    'TypeScript 6',
    'RxJS 7',
    'Tailwind CSS 4',
    'Capacitor 8',
    'Java (widget Android)',
  ],
  declarationTitle: 'Dichiarazione di accessibilità',
  declarationIntro:
    "Questa dichiarazione di accessibilità riguarda l'applicazione Pomodoro Accessibilità, nelle versioni web e Android.",
  declLabels: {
    date: 'Redatta il',
    tech: 'Tecnologie utilizzate',
    env: 'Ambiente di prova',
    tools: 'Strumenti di valutazione',
    pages: 'Pagine valutate',
  },
  declEnv:
    'Chromium su macOS. Non è stata usata alcuna tecnologia assistiva: il percorso con lo screen reader non è verificato.',
  declTools:
    'axe-core 4.13 e misura dei contrasti sul risultato renderizzato, rieseguiti automaticamente a ogni modifica, e una revisione del codice.',
  nonAccessibleTitle: 'Contenuti non accessibili',
  nonAccessibleItems: [
    'Il quadrante è un cursore la cui attivazione avvia anche il timer, discostandosi dal comportamento atteso per questo tipo di componente. Il nome e la descrizione lo dichiarano (criteri 7.1 e 7.3).',
    'Un percorso completo con screen reader non è stato verificato manualmente (criterio 7.1).',
  ],
  contactTitle: 'Contatti',
  contactText:
    "Se non riesci a raggiungere un contenuto, segnalalo per essere indirizzato a un'alternativa accessibile:",
  contactLink: 'aprire una segnalazione su GitHub',
  remedyTitle: 'Mezzi di ricorso',
  remedyText:
    'Se riscontri un difetto di accessibilità che ti impedisce di accedere a un contenuto o a una funzione, lo segnali e non ricevi risposta, hai diritto di rivolgerti al Défenseur des droits. Sono disponibili più strade:',
  footerText:
    'L’accessibilità è integrata in <strong>ogni riga di codice</strong> di Pomodoro Accessibilità.',
  officialRef: 'Riferimento ufficiale RGAA 4.1 (in francese):',
};
