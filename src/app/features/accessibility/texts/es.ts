import type { A11yText } from '../accessibility.i18n';

export const text: A11yText = {
  declCommitment:
    'Pomodoro Accesibilidad se compromete a hacer accesible su aplicación, conforme al artículo 47 de la ley francesa n.º 2005-102 del 11 de febrero de 2005.',
  declVoluntary:
    'Esta aplicación queda fuera de la obligación legal, que afecta a los organismos públicos y a las empresas con más de 250 millones de euros de facturación. La declaración se publica de forma voluntaria, en el formato previsto por el decreto francés n.º 2019-768 del 24 de julio de 2019.',
  conformityTitle: 'Estado de conformidad',
  conformityText:
    'Pomodoro Accesibilidad es <strong>parcialmente conforme</strong> con el RGAA 4.1, debido a las no conformidades que se enumeran más abajo.',
  testsTitle: 'Resultados de las pruebas',
  testsText:
    'No se ha realizado ninguna auditoría de conformidad por un tercero: se trata de una autoevaluación. Por tanto no se anuncia ningún porcentaje de conformidad - un porcentaje sin auditoría sería engañoso. Se ejecutan comprobaciones automáticas con cada cambio del código.',
  nonComplianceTitle: 'No conformidades',
  derogationsTitle: 'Exenciones por carga desproporcionada',
  derogationsText: 'Ninguna.',
  notSubjectTitle: 'Contenidos no sujetos a la obligación de accesibilidad',
  notSubjectText: 'Ninguno.',
  establishedTitle: 'Elaboración de esta declaración',
  declTech:
    'HTML, CSS, JavaScript (Angular), SVG y ARIA. La versión Android muestra la aplicación en una vista web (Capacitor).',
  declPages:
    'El temporizador, el panel de ajustes (Modos, Estadísticas, Ajustes), el editor de rutinas, el tutorial de bienvenida y esta página.',
  remedyItems: [
    'escribir un mensaje al Défenseur des droits;',
    'contactar con el delegado del Défenseur des droits de su zona;',
    'enviar una carta por correo, gratuitamente y sin franqueo: Défenseur des droits, Libre réponse 71120, 75342 Paris CEDEX 07.',
  ],
  pageTitle: 'Accesibilidad – Pomodoro Accesibilidad',
  back: 'Volver al temporizador',
  skip: 'Ir al contenido',
  h1: 'Accesibilidad',
  heroTitle: 'La accesibilidad no es opcional',
  heroText:
    'Pomodoro Accesibilidad está diseñado para funcionar con <strong>usted</strong>, sea cual sea su forma de interactuar con la pantalla.',
  modesTitle: 'Cómo funciona Pomodoro para ti',
  kbdTitle: 'Solo teclado',
  kbdIntro: 'Navega por completo sin ratón.',
  kbdTab: 'entre elementos',
  kbdArrowLeft: 'Flecha izquierda',
  kbdArrowRight: 'Flecha derecha',
  kbdArrows: 'cambiar de pestaña',
  kbdPages: 'ajustar el dial',
  kbdEsc: 'cerrar los cuadros de diálogo',
  kbdFocus: 'Foco siempre visible',
  srTitle: 'Lector de pantalla',
  srIntro: 'NVDA, JAWS, VoiceOver, TalkBack: todo funciona.',
  srItems: [
    'Anuncios de voz en tiempo real',
    'Etiquetas y descripciones completas',
    'Estructura HTML semántica',
    'Regiones ARIA para las actualizaciones',
    'Metadatos accesibles',
    'Tiempo restante dicho en voz alta, opcional',
  ],
  visualTitle: 'Visual y contraste',
  visualIntro: 'Legible para todos, sea cual sea la vista.',
  visualItems: [
    'Contrastes de al menos 4.5:1 (WCAG AA)',
    'Modo oscuro integrado',
    'Sin depender solo del color',
    'Fuente OpenDyslexic opcional',
    'Texto bien espaciado y dimensionado',
    'Alerta visual ajustable: ninguna, suave o fuerte',
  ],
  structureTitle: 'Estructura clara',
  structureIntro: 'Todo está organizado de forma lógica.',
  structureItems: [
    'HTML semántico (títulos, secciones, main)',
    'Jerarquía de títulos h1, h2, h3',
    'Landmarks explícitos',
    'Navegación predecible',
    '8 idiomas (FR, EN, ES, DE, IT, PT, AR, JA)',
  ],
  comfortTitle: 'Confort neurodivergente',
  comfortIntro: 'Calma, previsibilidad, sin sobrecarga.',
  comfortItems: [
    'Respeta prefers-reduced-motion',
    'Interfaz sobria, adaptada al TDAH',
    'Sin parpadeos rápidos ni animaciones forzadas',
    'Pausas integradas (el Pomodoro aporta la estructura)',
    'Respuestas visuales claras',
    'Rutinas con pictogramas: se muestra lo que viene después, no solo el tiempo',
  ],
  profilesTitle: 'Pomodoro funciona para',
  profiles: [
    { title: 'Personas ciegas', text: 'Lector de pantalla completo' },
    {
      title: 'Personas con discapacidad motora',
      text: 'Navegación total con teclado, botones − / + para ajustar sin deslizar',
    },
    {
      title: 'Personas con baja visión',
      text: 'Contraste alto, zoom compatible',
    },
    {
      title: 'Personas sordas o con pérdida auditiva',
      text: 'Sonidos opcionales, respuestas visuales',
    },
    { title: 'TDAH y autismo', text: 'Estructura, claridad, sin sobrecarga' },
    { title: 'Dislexia', text: 'OpenDyslexic, espaciado, ayuda a la lectura' },
    {
      title: 'Personas que no leen',
      text: 'Cada paso de una rutina lleva un pictograma, antes que su nombre',
    },
  ],
  neuroTitle: '¿De qué hablamos cuando hablamos de neurodiversidad?',
  neuroIntro:
    'Los cerebros no funcionan todos de la misma manera, y esas diferencias son variaciones humanas naturales. Es el principio de la <strong>neurodiversidad</strong>: un enfoque social, no solo médico, que pide adaptar el entorno en lugar de «corregir» a la persona.',
  neurodivergent: {
    title: 'Neurodivergente',
    text: 'Persona cuyo funcionamiento neurológico se aparta de las normas sociales dominantes.',
  },
  neurotypical: {
    title: 'Neurotípica',
    text: 'Persona cuyo funcionamiento se ajusta a esas normas.',
  },
  neuroProfilesTitle: 'Algunos perfiles neurodivergentes',
  neuroProfiles: [
    {
      title: 'TDAH',
      text: 'Dificultades de atención, impulsividad, a veces hiperactividad. Organizar el tiempo y encadenar tareas exige más esfuerzo.',
    },
    {
      title: 'Autismo (TEA)',
      text: 'Una forma distinta de comunicarse y de percibir los estímulos: ruido, luz, cambios imprevistos.',
    },
    {
      title: 'Trastornos DYS',
      text: 'Dislexia, discalculia, dispraxia… Dificultades duraderas y específicas con la lectura, el cálculo o la coordinación.',
    },
    {
      title: 'Trastorno del desarrollo intelectual',
      text: 'Un ritmo de aprendizaje distinto, que se beneficia de instrucciones claras y sencillas.',
    },
    {
      title: 'Síndrome de Gilles de la Tourette',
      text: 'Tics motores o vocales involuntarios, que empeoran bajo presión.',
    },
  ],
  strengthsTitle: 'Puntos fuertes, no solo dificultades',
  strengthsText:
    'El artículo menciona la creatividad, el pensamiento sistémico y ramificado, la perseverancia y la honestidad. Estas diferencias pueden impulsar la innovación y el rendimiento, siempre que la herramienta no sea un obstáculo más.',
  actionsTitle: 'Lo que hace Pomodoro Accesibilidad',
  actions: [
    'Sesiones cortas seguidas de pausas, para mantener la atención sin agotarse.',
    'Una interfaz sobria, sin parpadeos ni animaciones impuestas.',
    'Sonidos opcionales, para evitar la sobrecarga sensorial.',
    'La fuente OpenDyslexic y un texto bien espaciado.',
    'Respuestas claras a cada acción, para no tener que adivinar qué ha pasado.',
  ],
  workTitle: 'También en el mundo profesional',
  workText:
    'La neurodiversidad también afecta a los equipos. Un temporizador visual es un ajuste sencillo y discreto, útil para todos sin señalar a nadie.',
  workItems: [
    'Sesiones de concentración en bloques Pomodoro, con pausas.',
    'Tres avisos antes del final, calculados según la duración elegida, para cerrar y cambiar de tema sin cortes bruscos.',
    'Una duración visible para todos durante reuniones y entrevistas.',
    'Notificaciones discretas, sonidos que se pueden desactivar en una oficina abierta o en teletrabajo.',
  ],
  newTab: ' (nueva pestaña)',
  criteriaTitle: 'Estándares a los que aspiramos',
  criteriaStatement:
    '<strong>Pomodoro Accesibilidad aspira a cumplir</strong> <mark>RGAA 4.1</mark> (Francia) y <mark>WCAG 2.1 AA</mark> (internacional). <strong>Estado: parcialmente conforme.</strong>',
  criteriaNote:
    'Evaluación realizada con la herramienta automática axe-core y una revisión del código, sin auditoría manual completa ni pruebas con lector de pantalla. 11 temas del RGAA se aplican a esta aplicación.',
  badgesLabel: 'Temas del RGAA tenidos en cuenta',
  badges: [
    'Imágenes',
    'Colores',
    'Multimedia',
    'Tablas',
    'Enlaces y botones',
    'Scripts y teclado',
    'Elementos obligatorios',
    'Estructuración',
    'Formularios',
    'Navegación',
    'Consulta',
  ],
  stackLabel: 'Construido con',
  stack: [
    'Angular 22',
    'TypeScript 6',
    'RxJS 7',
    'Tailwind CSS 4',
    'Capacitor 8',
    'Java (widget Android)',
  ],
  declarationTitle: 'Declaración de accesibilidad',
  declarationIntro:
    'Esta declaración de accesibilidad se aplica a la aplicación Pomodoro Accesibilidad, en sus versiones web y Android.',
  declLabels: {
    date: 'Publicada el',
    tech: 'Tecnologías utilizadas',
    env: 'Entorno de prueba',
    tools: 'Herramientas de evaluación',
    pages: 'Páginas evaluadas',
  },
  declEnv:
    'Chromium en macOS. No se ha utilizado ninguna tecnología de apoyo: el recorrido con lector de pantalla no está verificado.',
  declTools:
    'axe-core 4.13 y medición de los contrastes sobre la página renderizada, ejecutados automáticamente en cada cambio, y una revisión del código.',
  nonAccessibleTitle: 'Contenidos no accesibles',
  nonAccessibleItems: [
    'La esfera es un control deslizante cuya activación también inicia el temporizador, lo que se aparta del comportamiento esperado para este tipo de componente. Su nombre y su descripción lo indican (criterios 7.1 y 7.3).',
    'El recorrido completo con lector de pantalla no se ha comprobado manualmente (criterio 7.1).',
  ],
  contactTitle: 'Contacto',
  contactText:
    'Si no consigue acceder a algún contenido, comuníquelo para que se le indique una alternativa accesible:',
  contactLink: 'abrir una incidencia en GitHub',
  remedyTitle: 'Vías de recurso',
  remedyText:
    'Si detecta un defecto de accesibilidad que le impide acceder a un contenido o a una función, lo comunica y no obtiene respuesta, tiene derecho a dirigir su reclamación al Défenseur des droits. Dispone de varias vías:',
  footerText:
    'La accesibilidad está integrada en <strong>cada línea de código</strong> de Pomodoro Accesibilidad.',
  officialRef: 'Referencial oficial del RGAA 4.1 (en francés):',
};
