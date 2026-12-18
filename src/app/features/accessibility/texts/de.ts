import type { A11yText } from '../accessibility.i18n';

export const text: A11yText = {
  declCommitment:
    'Pomodoro Barrierefreiheit verpflichtet sich, seine Anwendung barrierefrei zu gestalten, gemäß Artikel 47 des französischen Gesetzes Nr. 2005-102 vom 11. Februar 2005.',
  declVoluntary:
    'Diese Anwendung fällt nicht unter die gesetzliche Pflicht, die öffentliche Stellen und Unternehmen mit mehr als 250 Millionen Euro Umsatz betrifft. Die Erklärung wird freiwillig veröffentlicht, in der vom französischen Dekret Nr. 2019-768 vom 24. Juli 2019 vorgesehenen Form.',
  conformityTitle: 'Stand der Konformität',
  conformityText:
    'Pomodoro Barrierefreiheit ist <strong>teilweise konform</strong> mit RGAA 4.1, wegen der unten aufgeführten Abweichungen.',
  testsTitle: 'Testergebnisse',
  testsText:
    'Es wurde kein Konformitätsaudit durch Dritte durchgeführt: Es handelt sich um eine Selbstbewertung. Daher wird keine Konformitätsquote genannt - ein Prozentsatz ohne Audit wäre irreführend. Automatisierte Prüfungen laufen bei jeder Änderung am Code erneut.',
  nonComplianceTitle: 'Abweichungen',
  derogationsTitle: 'Ausnahmen wegen unverhältnismäßiger Belastung',
  derogationsText: 'Keine.',
  notSubjectTitle:
    'Inhalte, die nicht unter die Barrierefreiheitspflicht fallen',
  notSubjectText: 'Keine.',
  establishedTitle: 'Erstellung dieser Erklärung',
  declTech:
    'HTML, CSS, JavaScript (Angular), SVG und ARIA. Die Android-Version zeigt die Anwendung in einer Web-Ansicht (Capacitor).',
  declPages:
    'Der Timer, das Einstellungsfeld (Modi, Statistik, Einstellungen), der Routine-Editor, das Willkommens-Tutorial und diese Seite.',
  remedyItems: [
    'dem Défenseur des droits eine Nachricht schreiben;',
    'die Vertretung des Défenseur des droits in Ihrer Nähe kontaktieren;',
    'kostenlos und ohne Briefmarke schreiben an: Défenseur des droits, Libre réponse 71120, 75342 Paris CEDEX 07.',
  ],
  pageTitle: 'Barrierefreiheit – Pomodoro Barrierefreiheit',
  back: 'Zurück zum Timer',
  skip: 'Zum Inhalt springen',
  h1: 'Barrierefreiheit',
  heroTitle: 'Barrierefreiheit ist nicht optional',
  heroText:
    'Pomodoro Barrierefreiheit ist so gestaltet, dass es mit <strong>Ihnen</strong> funktioniert, egal wie Sie mit dem Bildschirm interagieren.',
  modesTitle: 'So funktioniert Pomodoro für dich',
  kbdTitle: 'Nur Tastatur',
  kbdIntro: 'Navigiere vollständig ohne Maus.',
  kbdTab: 'zwischen Elementen',
  kbdArrowLeft: 'Pfeil nach links',
  kbdArrowRight: 'Pfeil nach rechts',
  kbdArrows: 'Tab wechseln',
  kbdPages: 'Zifferblatt einstellen',
  kbdEsc: 'Dialoge schließen',
  kbdFocus: 'Fokus immer sichtbar',
  srTitle: 'Screenreader',
  srIntro: 'NVDA, JAWS, VoiceOver, TalkBack: alles funktioniert.',
  srItems: [
    'Sprachansagen in Echtzeit',
    'Vollständige Beschriftungen und Beschreibungen',
    'Semantische HTML-Struktur',
    'ARIA-Bereiche für Aktualisierungen',
    'Barrierefreie Metadaten',
    'Restzeit optional laut vorgelesen',
  ],
  visualTitle: 'Visuell und Kontrast',
  visualIntro: 'Für alle lesbar, unabhängig vom Sehvermögen.',
  visualItems: [
    'Kontraste von mindestens 4.5:1 (WCAG AA)',
    'Integrierter Dunkelmodus',
    'Nie allein auf Farbe angewiesen',
    'Optionale OpenDyslexic-Schrift',
    'Gut gesetzter und dimensionierter Text',
    'Einstellbares visuelles Signal: keins, sanft oder stark',
  ],
  structureTitle: 'Klare Struktur',
  structureIntro: 'Alles ist logisch aufgebaut.',
  structureItems: [
    'Semantisches HTML (Überschriften, Abschnitte, main)',
    'Überschriftenhierarchie h1, h2, h3',
    'Explizite Landmarks',
    'Vorhersehbare Navigation',
    '8 Sprachen (FR, EN, ES, DE, IT, PT, AR, JA)',
  ],
  comfortTitle: 'Komfort für Neurodivergente',
  comfortIntro: 'Ruhig, vorhersehbar, ohne Überforderung.',
  comfortItems: [
    'prefers-reduced-motion wird beachtet',
    'Schlichte, auf ADHS zugeschnittene Oberfläche',
    'Kein schnelles Flackern und keine erzwungenen Animationen',
    'Integrierte Pausen (Pomodoro liefert die Struktur)',
    'Klare visuelle Rückmeldungen',
    'Routinen mit Bildzeichen: Was als Nächstes kommt, wird gezeigt, nicht nur die Zeit',
  ],
  profilesTitle: 'Pomodoro funktioniert für',
  profiles: [
    {
      title: 'Blinde Nutzerinnen und Nutzer',
      text: 'Vollständige Screenreader-Unterstützung',
    },
    {
      title: 'Nutzende mit motorischer Einschränkung',
      text: 'Komplette Tastaturnavigation, − / +-Tasten zum Einstellen ohne Ziehen',
    },
    {
      title: 'Sehbehinderte Menschen',
      text: 'Hoher Kontrast, Zoom unterstützt',
    },
    {
      title: 'Gehörlose und schwerhörige Menschen',
      text: 'Optionale Töne, visuelle Rückmeldungen',
    },
    {
      title: 'ADHS und Autismus',
      text: 'Struktur, Klarheit, keine Überforderung',
    },
    { title: 'Legasthenie', text: 'OpenDyslexic, Abstände, Lesehilfe' },
    {
      title: 'Menschen, die nicht lesen',
      text: 'Jeder Routineschritt trägt ein Bildzeichen, noch vor seinem Namen',
    },
  ],
  neuroTitle: 'Was ist Neurodiversität?',
  neuroIntro:
    'Gehirne funktionieren nicht alle gleich, und diese Unterschiede sind natürliche menschliche Variationen. Das ist das Prinzip der <strong>Neurodiversität</strong>: ein sozialer, nicht nur medizinischer Ansatz, der verlangt, die Umgebung anzupassen, statt die Person zu „korrigieren“.',
  neurodivergent: {
    title: 'Neurodivergent',
    text: 'Person, deren neurologische Funktionsweise von den vorherrschenden gesellschaftlichen Normen abweicht.',
  },
  neurotypical: {
    title: 'Neurotypisch',
    text: 'Person, deren Funktionsweise diesen Normen entspricht.',
  },
  neuroProfilesTitle: 'Einige neurodivergente Profile',
  neuroProfiles: [
    {
      title: 'ADHS',
      text: 'Aufmerksamkeitsschwierigkeiten, Impulsivität, manchmal Hyperaktivität. Zeit zu organisieren und Aufgaben aneinanderzureihen kostet mehr Kraft.',
    },
    {
      title: 'Autismus (ASS)',
      text: 'Eine andere Art zu kommunizieren und Reize wahrzunehmen: Lärm, Licht, unerwartete Veränderungen.',
    },
    {
      title: 'DYS-Störungen',
      text: 'Legasthenie, Dyskalkulie, Dyspraxie… Dauerhafte, gezielte Schwierigkeiten beim Lesen, Rechnen oder bei der Koordination.',
    },
    {
      title: 'Intellektuelle Entwicklungsstörung',
      text: 'Ein anderes Lerntempo, das von klaren und einfachen Anweisungen profitiert.',
    },
    {
      title: 'Gilles-de-la-Tourette-Syndrom',
      text: 'Unwillkürliche motorische oder vokale Tics, die unter Druck stärker werden.',
    },
  ],
  strengthsTitle: 'Stärken, nicht nur Schwierigkeiten',
  strengthsText:
    'Der Artikel nennt Kreativität, systemisches und verzweigtes Denken, Ausdauer und Ehrlichkeit. Diese Unterschiede können Innovation und Leistung fördern, solange das Werkzeug kein weiteres Hindernis ist.',
  actionsTitle: 'Was Pomodoro Barrierefreiheit daraus macht',
  actions: [
    'Kurze Sitzungen mit anschließenden Pausen, um die Aufmerksamkeit zu halten, ohne sich zu erschöpfen.',
    'Eine schlichte Oberfläche ohne Flackern und aufgezwungene Animationen.',
    'Optionale Töne, um Reizüberflutung zu vermeiden.',
    'Die OpenDyslexic-Schrift und gut gesetzter Text.',
    'Klare Rückmeldung bei jeder Aktion, damit man nie raten muss, was passiert ist.',
  ],
  workTitle: 'Auch in der Arbeitswelt',
  workText:
    'Neurodiversität betrifft auch Teams. Ein visueller Timer ist eine einfache, diskrete Anpassung, die allen nützt, ohne jemanden bloßzustellen.',
  workItems: [
    'Konzentrationsphasen in Pomodoro-Blöcken, mit Pausen.',
    'Drei Marken vor dem Ende, aus der gewählten Dauer berechnet, um ohne abrupten Bruch abzuschließen und das Thema zu wechseln.',
    'Eine für alle sichtbare Dauer in Besprechungen und Gesprächen.',
    'Dezente Benachrichtigungen, Töne lassen sich im Großraumbüro oder im Homeoffice abschalten.',
  ],
  newTab: ' (neuer Tab)',
  criteriaTitle: 'Angestrebte Standards',
  criteriaStatement:
    '<strong>Pomodoro Barrierefreiheit strebt</strong> <mark>RGAA 4.1</mark> (Frankreich) und <mark>WCAG 2.1 AA</mark> (international) <strong>an. Status: teilweise konform.</strong>',
  criteriaNote:
    'Bewertet mit dem automatischen Werkzeug axe-core und einer Code-Durchsicht, ohne vollständiges manuelles Audit und ohne Tests mit Screenreader. 11 RGAA-Themen betreffen diese Anwendung.',
  badgesLabel: 'Berücksichtigte RGAA-Themen',
  badges: [
    'Bilder',
    'Farben',
    'Multimedia',
    'Tabellen',
    'Links und Schaltflächen',
    'Skripte und Tastatur',
    'Pflichtelemente',
    'Strukturierung',
    'Formulare',
    'Navigation',
    'Bedienung',
  ],
  stackLabel: 'Gebaut mit',
  stack: [
    'Angular 22',
    'TypeScript 6',
    'RxJS 7',
    'Tailwind CSS 4',
    'Capacitor 8',
    'Java (widget Android)',
  ],
  declarationTitle: 'Erklärung zur Barrierefreiheit',
  declarationIntro:
    'Diese Erklärung zur Barrierefreiheit gilt für die Anwendung Pomodoro Barrierefreiheit in den Versionen Web und Android.',
  declLabels: {
    date: 'Erstellt am',
    tech: 'Verwendete Technologien',
    env: 'Testumgebung',
    tools: 'Bewertungswerkzeuge',
    pages: 'Geprüfte Seiten',
  },
  declEnv:
    'Chromium unter macOS. Es wurde keine assistive Technologie eingesetzt: Der Weg mit dem Screenreader ist nicht überprüft.',
  declTools:
    'axe-core 4.13 und Kontrastmessung am gerenderten Ergebnis, bei jeder Änderung automatisch ausgeführt, sowie eine Code-Durchsicht.',
  nonAccessibleTitle: 'Nicht barrierefreie Inhalte',
  nonAccessibleItems: [
    'Das Zifferblatt ist ein Schieberegler, dessen Aktivierung zugleich den Timer startet - das weicht vom erwarteten Verhalten dieser Komponente ab. Name und Beschreibung weisen darauf hin (Kriterien 7.1 und 7.3).',
    'Ein vollständiger Screenreader-Durchlauf wurde nicht manuell geprüft (Kriterium 7.1).',
  ],
  contactTitle: 'Kontakt',
  contactText:
    'Wenn Sie einen Inhalt nicht erreichen können, melden Sie es, damit Ihnen eine barrierefreie Alternative genannt werden kann:',
  contactLink: 'ein Ticket auf GitHub eröffnen',
  remedyTitle: 'Rechtsbehelfe',
  remedyText:
    'Wenn Sie einen Mangel an Barrierefreiheit feststellen, der Sie an einem Inhalt oder einer Funktion hindert, ihn melden und keine Antwort erhalten, können Sie sich an den Défenseur des droits wenden. Dafür stehen mehrere Wege offen:',
  footerText:
    'Barrierefreiheit steckt in <strong>jeder Codezeile</strong> von Pomodoro Barrierefreiheit.',
  officialRef: 'Offizielle RGAA-4.1-Referenz (auf Französisch):',
};
