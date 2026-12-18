import type { A11yText } from '../accessibility.i18n';

export const text: A11yText = {
  declCommitment:
    'A Pomodoro Acessibilidade compromete-se a tornar a sua aplicação acessível, nos termos do artigo 47.º da lei francesa n.º 2005-102, de 11 de fevereiro de 2005.',
  declVoluntary:
    'Esta aplicação não está abrangida pela obrigação legal, que visa os organismos públicos e as empresas com mais de 250 milhões de euros de volume de negócios. A declaração é publicada voluntariamente, no formato previsto pelo decreto francês n.º 2019-768, de 24 de julho de 2019.',
  conformityTitle: 'Estado de conformidade',
  conformityText:
    'O Pomodoro Acessibilidade está <strong>parcialmente conforme</strong> com o RGAA 4.1, devido às não conformidades listadas abaixo.',
  testsTitle: 'Resultados dos testes',
  testsText:
    'Não foi realizada qualquer auditoria de conformidade por terceiros: trata-se de uma autoavaliação. Por isso não é anunciada nenhuma taxa de conformidade - uma percentagem sem auditoria seria enganadora. São executadas verificações automáticas a cada alteração do código.',
  nonComplianceTitle: 'Não conformidades',
  derogationsTitle: 'Derrogações por encargo desproporcionado',
  derogationsText: 'Nenhuma.',
  notSubjectTitle: 'Conteúdos não sujeitos à obrigação de acessibilidade',
  notSubjectText: 'Nenhum.',
  establishedTitle: 'Elaboração desta declaração',
  declTech:
    'HTML, CSS, JavaScript (Angular), SVG e ARIA. A versão Android mostra a mesma aplicação numa vista web (Capacitor).',
  declPages:
    'O temporizador, o painel de definições (Modos, Estatísticas, Definições), o editor de rotinas, o tutorial de boas-vindas e esta página.',
  remedyItems: [
    'escrever uma mensagem ao Défenseur des droits;',
    'contactar o delegado do Défenseur des droits da sua área;',
    'enviar uma carta pelo correio, gratuitamente e sem selo: Défenseur des droits, Libre réponse 71120, 75342 Paris CEDEX 07.',
  ],
  pageTitle: 'Acessibilidade – Pomodoro Acessibilidade',
  back: 'Voltar ao temporizador',
  skip: 'Ir para o conteúdo',
  h1: 'Acessibilidade',
  heroTitle: 'A acessibilidade não é opcional',
  heroText:
    'O Pomodoro Acessibilidade foi criado para funcionar com <strong>você</strong>, seja qual for a sua forma de interagir com o ecrã.',
  modesTitle: 'Como o Pomodoro funciona para si',
  kbdTitle: 'Só teclado',
  kbdIntro: 'Navegue por completo sem rato.',
  kbdTab: 'entre elementos',
  kbdArrowLeft: 'Seta para a esquerda',
  kbdArrowRight: 'Seta para a direita',
  kbdArrows: 'mudar de separador',
  kbdPages: 'ajustar o mostrador',
  kbdEsc: 'fechar as janelas',
  kbdFocus: 'Foco sempre visível',
  srTitle: 'Leitor de ecrã',
  srIntro: 'NVDA, JAWS, VoiceOver, TalkBack: tudo funciona.',
  srItems: [
    'Anúncios de voz em tempo real',
    'Etiquetas e descrições completas',
    'Estrutura HTML semântica',
    'Regiões ARIA para as atualizações',
    'Metadados acessíveis',
    'Tempo restante dito em voz alta, opcional',
  ],
  visualTitle: 'Visual e contraste',
  visualIntro: 'Legível para todos, seja qual for a visão.',
  visualItems: [
    'Contrastes de pelo menos 4.5:1 (WCAG AA)',
    'Modo escuro integrado',
    'Sem depender apenas da cor',
    'Fonte OpenDyslexic opcional',
    'Texto bem espaçado e dimensionado',
    'Alerta visual ajustável: nenhum, suave ou forte',
  ],
  structureTitle: 'Estrutura clara',
  structureIntro: 'Tudo está organizado de forma lógica.',
  structureItems: [
    'HTML semântico (títulos, secções, main)',
    'Hierarquia de títulos h1, h2, h3',
    'Landmarks explícitos',
    'Navegação previsível',
    '8 idiomas (FR, EN, ES, DE, IT, PT, AR, JA)',
  ],
  comfortTitle: 'Conforto neurodivergente',
  comfortIntro: 'Calmo, previsível, sem sobrecarga.',
  comfortItems: [
    'Respeita prefers-reduced-motion',
    'Interface sóbria, adaptada ao TDAH',
    'Sem piscar rápido nem animações forçadas',
    'Pausas integradas (o Pomodoro dá a estrutura)',
    'Respostas visuais claras',
    'Rotinas em pictogramas: mostra-se o que vem a seguir, não apenas o tempo',
  ],
  profilesTitle: 'O Pomodoro funciona para',
  profiles: [
    { title: 'Pessoas cegas', text: 'Suporte completo a leitores de ecrã' },
    {
      title: 'Pessoas com deficiência motora',
      text: 'Navegação total por teclado, botões − / + para ajustar sem arrastar',
    },
    {
      title: 'Pessoas com baixa visão',
      text: 'Contraste elevado, zoom suportado',
    },
    {
      title: 'Pessoas surdas e com deficiência auditiva',
      text: 'Sons opcionais, respostas visuais',
    },
    { title: 'TDAH e autismo', text: 'Estrutura, clareza, sem sobrecarga' },
    { title: 'Dislexia', text: 'OpenDyslexic, espaçamento, apoio à leitura' },
    {
      title: 'Pessoas que não leem',
      text: 'Cada etapa de uma rotina tem um pictograma, antes do nome',
    },
  ],
  neuroTitle: 'De que falamos quando falamos de neurodiversidade?',
  neuroIntro:
    'Os cérebros não funcionam todos da mesma maneira, e essas diferenças são variações humanas naturais. É o princípio da <strong>neurodiversidade</strong>: uma abordagem social, e não apenas médica, que pede para adaptar o ambiente em vez de «corrigir» a pessoa.',
  neurodivergent: {
    title: 'Neurodivergente',
    text: 'Pessoa cujo funcionamento neurológico se afasta das normas sociais dominantes.',
  },
  neurotypical: {
    title: 'Neurotípica',
    text: 'Pessoa cujo funcionamento corresponde a essas normas.',
  },
  neuroProfilesTitle: 'Alguns perfis neurodivergentes',
  neuroProfiles: [
    {
      title: 'TDAH',
      text: 'Dificuldades de atenção, impulsividade, por vezes hiperatividade. Organizar o tempo e encadear tarefas exige mais esforço.',
    },
    {
      title: 'Autismo (PEA)',
      text: 'Uma forma diferente de comunicar e de perceber os estímulos: ruído, luz, mudanças imprevistas.',
    },
    {
      title: 'Perturbações DYS',
      text: 'Dislexia, discalculia, dispraxia… Dificuldades duradouras e específicas na leitura, no cálculo ou na coordenação.',
    },
    {
      title: 'Perturbação do desenvolvimento intelectual',
      text: 'Um ritmo de aprendizagem diferente, que beneficia de instruções claras e simples.',
    },
    {
      title: 'Síndrome de Gilles de la Tourette',
      text: 'Tiques motores ou vocais involuntários, que pioram sob pressão.',
    },
  ],
  strengthsTitle: 'Pontos fortes, não só dificuldades',
  strengthsText:
    'O artigo menciona a criatividade, o pensamento sistémico e ramificado, a perseverança e a honestidade. Estas diferenças podem alimentar a inovação e o desempenho, desde que a ferramenta não seja mais um obstáculo.',
  actionsTitle: 'O que o Pomodoro Acessibilidade faz',
  actions: [
    'Sessões curtas seguidas de pausas, para manter a atenção sem se esgotar.',
    'Uma interface sóbria, sem piscar nem animações impostas.',
    'Sons opcionais, para evitar a sobrecarga sensorial.',
    'A fonte OpenDyslexic e um texto bem espaçado.',
    'Respostas claras a cada ação, para nunca ter de adivinhar o que aconteceu.',
  ],
  workTitle: 'Também no mundo profissional',
  workText:
    'A neurodiversidade também diz respeito às equipas. Um temporizador visual é um ajuste simples e discreto, útil para todos sem expor ninguém.',
  workItems: [
    'Sessões de concentração em blocos Pomodoro, com pausas.',
    'Três marcos antes do fim, calculados a partir da duração escolhida, para concluir e mudar de assunto sem cortes bruscos.',
    'Uma duração visível para todos durante reuniões e entrevistas.',
    'Notificações discretas, sons que se podem desativar em open space ou em teletrabalho.',
  ],
  newTab: ' (novo separador)',
  criteriaTitle: 'Normas a que aspiramos',
  criteriaStatement:
    '<strong>O Pomodoro Acessibilidade procura cumprir</strong> <mark>RGAA 4.1</mark> (França) e <mark>WCAG 2.1 AA</mark> (internacional). <strong>Estado: parcialmente conforme.</strong>',
  criteriaNote:
    'Avaliação feita com a ferramenta automática axe-core e uma revisão do código, sem auditoria manual completa nem testes com leitor de ecrã. 11 temas do RGAA aplicam-se a esta aplicação.',
  badgesLabel: 'Temas do RGAA tidos em conta',
  badges: [
    'Imagens',
    'Cores',
    'Multimédia',
    'Tabelas',
    'Ligações e botões',
    'Scripts e teclado',
    'Elementos obrigatórios',
    'Estruturação',
    'Formulários',
    'Navegação',
    'Consulta',
  ],
  stackLabel: 'Construído com',
  stack: [
    'Angular 22',
    'TypeScript 6',
    'RxJS 7',
    'Tailwind CSS 4',
    'Capacitor 8',
    'Java (widget Android)',
  ],
  declarationTitle: 'Declaração de acessibilidade',
  declarationIntro:
    'Esta declaração de acessibilidade aplica-se à aplicação Pomodoro Acessibilidade, nas versões web e Android.',
  declLabels: {
    date: 'Publicada a',
    tech: 'Tecnologias utilizadas',
    env: 'Ambiente de teste',
    tools: 'Ferramentas de avaliação',
    pages: 'Páginas avaliadas',
  },
  declEnv:
    'Chromium em macOS. Não foi usada qualquer tecnologia de apoio: o percurso com leitor de ecrã não está verificado.',
  declTools:
    'axe-core 4.13 e medição dos contrastes no resultado apresentado, executados automaticamente a cada alteração, e uma revisão do código.',
  nonAccessibleTitle: 'Conteúdos não acessíveis',
  nonAccessibleItems: [
    'O mostrador é um cursor cuja ativação também inicia o temporizador, afastando-se do comportamento esperado para este tipo de componente. O nome e a descrição indicam-no (critérios 7.1 e 7.3).',
    'Um percurso completo com leitor de ecrã não foi verificado manualmente (critério 7.1).',
  ],
  contactTitle: 'Contacto',
  contactText:
    'Se não conseguir aceder a algum conteúdo, comunique-o para ser encaminhado para uma alternativa acessível:',
  contactLink: 'abrir um pedido no GitHub',
  remedyTitle: 'Vias de recurso',
  remedyText:
    'Se encontrar uma falha de acessibilidade que o impeça de aceder a um conteúdo ou a uma funcionalidade, a comunicar e não obtiver resposta, tem o direito de enviar a sua reclamação ao Défenseur des droits. Existem várias vias:',
  footerText:
    'A acessibilidade está integrada em <strong>cada linha de código</strong> do Pomodoro Acessibilidade.',
  officialRef: 'Referencial oficial do RGAA 4.1 (em francês):',
};
