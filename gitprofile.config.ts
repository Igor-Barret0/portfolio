// gitprofile.config.ts

const CONFIG = {
  github: {
    username: 'Igor-Barret0', // Your GitHub org/user name. (This is the only required config)
  },
  

  /**
   * If you are deploying to https://<USERNAME>.github.io/, for example your repository is at https://github.com/arifszn/arifszn.github.io, set base to '/'.
   * If you are deploying to https://<USERNAME>.github.io/<REPO_NAME>/,
   * for example your repository is at https://github.com/arifszn/portfolio, then set base to '/portfolio/'.
   */
  base: '/portfolio/',
  projects: {
    github: {
      display: true, // Display GitHub projects?
      header: 'Github Projects',
      mode: 'automatic', // Mode can be: 'automatic' or 'manual'
      automatic: {
        sortBy: 'stars', // Sort projects by 'stars' or 'updated'
        limit: 8, // How many projects to display.
        exclude: {
          forks: false, // Forked projects will not be displayed if set to true.
          projects: [
            'Igor-Barret0/Portf-lio01',
            'Igor-Barret0/Igor-Barret0',
            'Igor-Barret0/Portf-lio',
            'Igor-Barret0/Atos-Capital',
            'Igor-Barret0/CAD',
            'Igor-Barret0/SEFAZ_dados',
            'Igor-Barret0/portfolio',
          ], // Estes projetos não serão exibidos
        },
      },
      manual: {
        // Properties for manually specifying projects
        projects: ['arifszn/gitprofile', 'arifszn/pandora'], // List of repository names to display. example: ['arifszn/my-project1', 'arifszn/my-project2']
      },
    },
    external: {
      header: 'My Projects',
      // To hide the `External Projects` section, keep it empty.
      projects: [
        {
          title: 'Contract-Info',
          description:
            'Sistema web para gestão do ciclo de vida de contratos: criação, acompanhamento de status, controle de prazos e atualizações contratuais. Interface responsiva com foco em usabilidade.',
          imageUrl: './getinfo.png',
          link: 'https://getinfo-seven.vercel.app',
        },
        {
          title: 'MyQuimicaLab',
          description:
            'Projeto de Iniciação Científica com o foco em ensinar química orgânica através da experiência lúdica e descontraída de um jogo.',
          imageUrl:
            './myquimicalab.png',
          link: 'https://myquimicalab.github.io/',
        },
      ],
    },
  },
  bio: 'Desenvolvedor de software júnior com experiência prática em automação de processos e desenvolvimento web. Atuo como estagiário de TI na SEFAZ/SE, onde desenvolvo integrações com APIs REST, automações com Power Automate e scripts Python para análise de dados. Tenho domínio em TypeScript, JavaScript, React e Java, com projetos reais publicados. Apaixonado por tecnologia e em constante evolução.',
  seo: { title: 'Portfolio of Igor Barreto', description: '', imageURL: '' },
  social: {
    linkedin: 'igor-barreto-fagundes-b8086b389',
    discord: '1332680356175937571',
    Github: 'https://github.com/Igor-Barret0',
    email: 'ig0r.barr3to@gmail.com',
  },
  resume: {
    fileUrl:
      'https://drive.google.com/uc?export=download&id=1HjRtkj83kim1fAGODbYmVgov1KOarnV_', // Empty fileUrl will hide the `Download Resume` button.
  },
  skills: [
    'JavaScript',
    'TypeScript',
    'React.js',
    'Node.js',
    'Python',
    'Java',
    'HTML',
    'CSS',
    'SQL',
    'PostgreSQL',
    'Git',
    'Postman',
    'Power Automate',
    'Power Apps',
  ],
  experiences: [
    {
      company: 'Secretaria de Estado da Fazenda de Sergipe (SEFAZ/SE)',
      position: 'Estagiário de Tecnologia da Informação',
      from: 'Janeiro 2026',
      to: 'Atual',
      companyLink: 'https://www.sefaz.se.gov.br/',
      description:
        'Desenvolvimento de automações com Power Automate e Power Apps. Integração de APIs REST (Moodle, Microsoft Graph) com Python para sincronização de dados em planilhas SharePoint. Criação de scripts com pandas para cruzamento de bases de dados de pessoal.',
    },
    {
      company: 'Del Tech Ltda',
      position: 'Técnico de Suporte I',
      from: 'Setembro 2025',
      to: 'Outubro 2025',
      companyLink: '',
      description:
        'Atuei no monitoramento de sistemas em tempo real, com análise contínua de logs para identificação e tratamento preventivo de falhas operacionais. Utilizei PostgreSQL e SQL para consultas e análise de dados diretamente na base, apoiando o diagnóstico ágil de ocorrências. Trabalhei com RabbitMQ no acompanhamento de filas de mensagens, garantindo a continuidade dos fluxos de processamento. Realizei testes e validação de integrações via Postman e Insomnia, assegurando o funcionamento correto das APIs. A infraestrutura monitorada estava hospedada na Amazon Web Services (AWS), o que proporcionou contato prático com ambientes de nuvem em produção. Prestei suporte técnico direto a usuários internos, atuando no diagnóstico e resolução de incidentes, além de elaborar relatórios técnicos detalhados de ocorrências para registro e rastreabilidade das situações atendidas.',
    },
    {
      company: 'Secretaria de Estado da Educação, do Esporte e da Cultura (SEDUC)',
      position: 'Estagiário de Suporte de TI',
      from: 'Março 2025',
      to: 'Janeiro 2026',
      companyLink: '',
      description:
        'Atuação na área de Tecnologia da Informação com foco em automação de processos, suporte técnico ao usuário e análise de dados. Contribuí para a modernização de fluxos internos por meio da automação de tarefas repetitivas, reduzindo retrabalho e otimizando a rotina das equipes. Prestei atendimento técnico a usuários internos, diagnosticando e solucionando problemas de software e sistemas. Participei de atividades de levantamento e análise de dados, apoiando a tomada de decisão com informações estruturadas.',
    },
  ],
  educations: [
    {
      institution: 'Universidade Tiradentes',
      institutionLink: 'https://www.unit.br/',
      degree: 'Bacharelado em Ciência da Computação',
      from: '2021',
      to: '2027',
    },
  ],
  certifications: [
    {
      body: 'Ada Tech',
      name: 'Introdução à Plataforma Node.js',
      year: '20/06/2025',
    },
    {
      body: 'Ada Tech',
      name: 'Banco de Dados',
      year: '15/06/2025',
    },
    {
      body: 'Ada Tech',
      name: 'Linguagem de Programação Java',
      year: '01/06/2025',
    },
    {
      body: 'Ada Tech',
      name: 'GIT e Versionamento',
      year: '03/04/2025',
    },
    {
      body: 'Ada Tech',
      name: 'Linguagem de Programação Python',
      year: '01/03/2025',
    },
    {
      body: 'Ada Tech',
      name: 'Introdução ao Google Cloud',
      year: '26/03/2023',
    },
  ],
  // Display articles from your medium or dev account. (Optional)
  blog: {
    source: 'dev', // medium | dev
    username: 'arifszn', // to hide blog section, keep it empty
    limit: 2, // How many articles to display. Max is 10.
  },
  googleAnalytics: {
    id: '', // GA3 tracking id/GA4 tag id UA-XXXXXXXXX-X | G-XXXXXXXXXX
  },
  // Track visitor interaction and behavior. https://www.hotjar.com
  hotjar: { id: '', snippetVersion: 6 },
  themeConfig: {
    defaultTheme: 'lofi',

    // Hides the switch in the navbar
    // Useful if you want to support a single color mode
    disableSwitch: false,

    // Should use the prefers-color-scheme media-query,
    // using user system preferences, instead of the hardcoded defaultTheme
    respectPrefersColorScheme: false,

    // Display the ring in Profile picture
    displayAvatarRing: true,

    // Available themes. To remove any theme, exclude from here.
    themes: [
      'light',
      'dark',
      'cupcake',
      'bumblebee',
      'emerald',
      'corporate',
      'synthwave',
      'retro',
      'cyberpunk',
      'valentine',
      'halloween',
      'garden',
      'forest',
      'aqua',
      'lofi',
      'pastel',
      'fantasy',
      'wireframe',
      'black',
      'luxury',
      'dracula',
      'cmyk',
      'autumn',
      'business',
      'acid',
      'lemonade',
      'night',
      'coffee',
      'winter',
      'dim',
      'nord',
      'sunset',
      'caramellatte',
      'abyss',
      'silk',
      'procyon',
    ],
  },

  enablePWA: true,
};

export default CONFIG;
