export type Lang = 'pt' | 'en';

export const links = {
  email: 'nicolaszandre73@gmail.com',
  linkedin: 'https://www.linkedin.com/in/nicolasandre73/',
  github: 'https://github.com/NicolasAndre73',
  gitlab: 'https://gitlab.com/nicolasandre',
  antrax: 'https://antrax.app.br',
  showcase: 'https://github.com/NicolasAndre73/antrax-showcase',
  gugs: 'https://app.gugsmotoboys.com.br',
  aem: 'https://www.aemimoveis.com.br/',
  rd: 'https://rdexpansao.com.br/',
  boletim: 'https://www.instagram.com/boletimmarkets/',
};

type ProjectKey = 'gugs' | 'aem' | 'rd';

interface Project {
  key: ProjectKey;
  name: string;
  role: string;
  period?: string;
  summary: string;
  items: string[];
  linkLabel: string;
  desktopAlt: string;
  mobileAlt: string;
}

interface Job {
  role: string;
  place: string;
  period: string;
  text: string;
}

const pt = {
  htmlLang: 'pt-BR',
  title: 'Nícolas André, desenvolvedor full stack',
  description:
    'Portfólio de Nícolas André, desenvolvedor full stack: sites, sistemas e apps com Laravel, React e Vue.js. Criador do Antrax.',
  nav: { work: 'Projetos', experience: 'Experiência', contact: 'Contato' },
  switchLang: { label: 'English', href: '/en/', hreflang: 'en' },
  hero: {
    name: 'Nícolas André',
    role: 'Desenvolvedor full stack em Salinas, MG',
    title: 'Crio sistemas, sites e apps que vão para o ar e aguentam uso de verdade.',
    text: 'Trabalho do banco de dados à interface, com Laravel, React e Vue.js. Meu projeto principal é o Antrax, usado por milhares de pessoas.',
    ctaWork: 'Ver projetos',
    ctaMail: 'Mandar um e-mail',
    notes: ['6,7 mil contas no Antrax', 'Web, desktop e celular', 'Do banco ao deploy'],
    imageAlt: 'Chamada de voz com compartilhamento de tela no Antrax',
  },
  services: [
    ['Web', 'Sites e sistemas com Laravel, React e Vue.js, de portais em WordPress a plataformas em tempo real.'],
    ['Apps', 'Apps desktop com Electron e apps mobile com React Native, ligados à mesma API.'],
    ['Infra', 'Deploy em VPS com Docker, testes automáticos e entrega contínua até a produção.'],
  ] as [string, string][],
  techLabel: 'Tecnologias com que já trabalhei',
  antrax: {
    heading: 'Antrax',
    role: 'Criador: produto, design e desenvolvimento',
    period: '2025 – atual',
    lead: 'Uma plataforma brasileira de comunidades com chat em tempo real, voz, vídeo, compartilhamento de tela, mensagens diretas e amigos, na web, no desktop e no celular.',
    stats: [
      ['6,7 mil', 'contas criadas'],
      ['2,3 mil', 'servidores'],
      ['21 mil', 'mensagens em um dia'],
    ],
    statsNote: 'Números do painel de administração em 11 de dezembro de 2026.',
    callNotes: [
      'Quem está na call aparece no próprio canal, com o tempo ao vivo',
      'Todos os controles da chamada num lugar só',
    ],
    columns: [
      {
        title: 'O que fiz',
        items: [
          'O produto inteiro: servidores, canais, chamadas de voz, perfis, aparência, cadastro e login.',
          'A mesma plataforma no navegador, no app desktop e no app mobile.',
          'Segurança desde o início: denúncias, moderação, rate limit e privacidade do nome real.',
        ],
      },
      {
        title: 'Como priorizo',
        items: [
          'Canais de sugestões e de bugs dentro do próprio Antrax, abertos para a comunidade.',
          'Um painel de administração com crescimento, chamadas ao vivo, denúncias e suporte.',
          'Correções de atrito na interface a partir do que a comunidade relata.',
        ],
      },
      {
        title: 'O que construí',
        items: [
          'Laravel, React e TypeScript, com chat em tempo real por WebSocket e voz e vídeo com LiveKit.',
          'Infra própria em VPS, com testes automáticos e deploy contínuo para homologação e produção.',
        ],
      },
    ],
    gallery: [
      ['feed', 'Canal de comunidade com posts e regras à vista'],
      ['dms', 'Mensagens diretas e destaques'],
      ['dashboard', 'Painel de administração com métricas'],
    ] as [string, string][],
    linkSite: 'Abrir o Antrax',
    linkCode: 'Ler a arquitetura no GitHub',
  },
  projects: {
    heading: 'Outros projetos',
    items: [
      {
        key: 'gugs',
        name: 'GUGS',
        role: 'Desenvolvedor full stack na GAFIT',
        period: '2025 – atual',
        summary: 'Sistema de logística para entregas com motoboys, usado por empresas para chamar e acompanhar entregas.',
        items: [
          'Integrei o GUGS com as plataformas de pedidos Anota AI e xMenu.',
          'Trabalhei no sistema de pagamentos, com o pagamento avulso integrado ao gateway da Efí.',
          'Estou recriando o sistema legado com a equipe, numa versão nova mais segura e mais rápida.',
        ],
        linkLabel: 'Abrir o GUGS',
        desktopAlt: 'Tela de acesso do GUGS no computador',
        mobileAlt: 'Tela de acesso do GUGS no celular',
      },
      {
        key: 'aem',
        name: 'A&M Imóveis',
        role: 'Desenvolvedor WordPress',
        period: '2025',
        summary: 'Portal de uma imobiliária de Belo Horizonte para quem quer comprar, alugar ou avaliar um imóvel.',
        items: [
          'Estruturei a navegação e as páginas de imóveis, com listagens integradas e busca.',
          'Organizei o conteúdo para SEO e para leitura fácil no celular.',
        ],
        linkLabel: 'Abrir o site da A&M',
        desktopAlt: 'Página inicial da A&M Imóveis com a busca de imóveis',
        mobileAlt: 'Busca de imóveis da A&M no celular',
      },
      {
        key: 'rd',
        name: 'RD Expansão',
        role: 'Desenvolvedor',
        summary: 'Site de compra e venda de empresas e franquias, com busca de negócios por segmento, região e investimento.',
        items: [],
        linkLabel: 'Abrir o site da RD',
        desktopAlt: 'Página inicial da RD Expansão',
        mobileAlt: 'Página inicial da RD Expansão no celular',
      },
    ] satisfies Project[],
    bot: {
      name: 'Boletim Markets',
      role: 'Automação com n8n',
      summary: 'Criei um bot no n8n que monta as publicações da página Boletim Markets no Instagram.',
      linkLabel: 'Ver a página no Instagram',
    },
  },
  experience: {
    heading: 'Experiência',
    jobs: [
      { role: 'Desenvolvedor full stack', place: 'GAFIT Soluções em Automação', period: 'set. 2025 – atual', text: 'Levanto requisitos com clientes e transformo necessidades de negócio em fluxos e telas de sites e apps, com Laravel, Vue.js e React Native.' },
      { role: 'Desenvolvedor WordPress', place: 'A&M Imóveis', period: 'mai. – nov. 2025', text: 'Navegação, páginas de imóveis, busca e SEO do portal.' },
      { role: 'Desenvolvedor web', place: 'Boletim Bitcoin', period: 'mai. – ago. 2025', text: 'Site de conteúdo sobre criptomoedas em WordPress, com arquitetura de informação pensada para quem chega pela busca.' },
      { role: 'Professor de inglês', place: 'Instituto Mix, Salinas', period: 'jun. – jul. 2025', text: 'Adaptei explicações e materiais ao nível de cada aluno, testando o que funcionava.' },
    ] satisfies Job[],
    education: [
      ['Bacharelado em Sistemas de Informação', 'IFNMG, Campus Salinas', '2022 – 2026'],
      ['Técnico em Informática', 'IFNMG, Campus Salinas', '2018 – 2022'],
    ],
    educationHeading: 'Formação',
    skillsHeading: 'O que eu uso',
    skills: [
      ['Front-end', 'React, React Native, Vue.js, TypeScript, Tailwind e design responsivo'],
      ['Back-end', 'Laravel, PHP, PostgreSQL, MySQL, Redis e WebSocket'],
      ['Ferramentas', 'Docker, Git, WordPress, n8n e ferramentas de IA'],
    ],
  },
  contact: {
    heading: 'Vamos conversar?',
    text: 'Estou aberto a vagas de desenvolvimento e a projetos de sites, sistemas e apps. O jeito mais rápido de falar comigo é por e-mail.',
    copy: 'Copiar e-mail',
    copied: 'E-mail copiado',
  },
  footer: 'Feito por mim, com Astro e Tailwind.',
};

const en: typeof pt = {
  htmlLang: 'en',
  title: 'Nícolas André, full stack developer',
  description:
    "Portfolio of Nícolas André, full stack developer: websites, systems and apps with Laravel, React and Vue.js. Creator of Antrax.",
  nav: { work: 'Work', experience: 'Experience', contact: 'Contact' },
  switchLang: { label: 'Português', href: '/', hreflang: 'pt-BR' },
  hero: {
    name: 'Nícolas André',
    role: 'Full stack developer based in Brazil',
    title: 'I build systems, websites and apps that ship and hold up under real use.',
    text: 'I work from the database to the interface, with Laravel, React and Vue.js. My main project is Antrax, used by thousands of people.',
    ctaWork: 'See my work',
    ctaMail: 'Send me an email',
    notes: ['6.7k accounts on Antrax', 'Web, desktop and mobile', 'From database to deploy'],
    imageAlt: 'Voice call with screen sharing on Antrax',
  },
  services: [
    ['Web', 'Websites and systems with Laravel, React and Vue.js, from WordPress sites to real-time platforms.'],
    ['Apps', 'Desktop apps with Electron and mobile apps with React Native, on the same API.'],
    ['Infra', 'VPS deployment with Docker, automated tests and continuous delivery to production.'],
  ],
  techLabel: "Technologies I've worked with",
  antrax: {
    heading: 'Antrax',
    role: 'Creator: product, design and development',
    period: '2025 – present',
    lead: 'A Brazilian community platform with real-time chat, voice, video, screen sharing, direct messages and friends, on the web, desktop and mobile.',
    stats: [
      ['6.7k', 'accounts'],
      ['2.3k', 'servers'],
      ['21k', 'messages in a day'],
    ],
    statsNote: 'Figures from the admin dashboard on December 11, 2026.',
    callNotes: [
      'People in a call show up in the channel itself, with a live timer',
      'Every call control in one place',
    ],
    columns: [
      {
        title: 'What I did',
        items: [
          'The whole product: servers, channels, voice calls, profiles, appearance, sign-up and login.',
          'The same platform in the browser, a desktop app and a mobile app.',
          'Safety from the start: reports, moderation, rate limits and real-name privacy.',
        ],
      },
      {
        title: 'How I prioritize',
        items: [
          'Suggestion and bug channels inside Antrax, open to the community.',
          'An admin dashboard with growth, live calls, reports and support.',
          'Fixes to interface friction based on what the community reports.',
        ],
      },
      {
        title: 'What I built',
        items: [
          'Laravel, React and TypeScript, with real-time chat over WebSockets and voice and video with LiveKit.',
          'My own VPS infrastructure, with automated tests and continuous delivery to staging and production.',
        ],
      },
    ],
    gallery: [
      ['feed', 'Community channel with posts and rules in view'],
      ['dms', 'Direct messages and highlights'],
      ['dashboard', 'Admin dashboard with metrics'],
    ],
    linkSite: 'Open Antrax',
    linkCode: 'Read the architecture on GitHub',
  },
  projects: {
    heading: 'Other work',
    items: [
      {
        key: 'gugs',
        name: 'GUGS',
        role: 'Full stack developer at GAFIT',
        period: '2025 – present',
        summary: 'A logistics system for motorcycle courier deliveries, used by businesses to request and track deliveries.',
        items: [
          'Integrated GUGS with the Anota AI and xMenu ordering platforms.',
          'Worked on the payments system, including one-off payments through the Efí gateway.',
          'Rebuilding the legacy system with the team into a new, more secure and faster version.',
        ],
        linkLabel: 'Open GUGS',
        desktopAlt: 'GUGS sign-in screen on desktop',
        mobileAlt: 'GUGS sign-in screen on mobile',
      },
      {
        key: 'aem',
        name: 'A&M Imóveis',
        role: 'WordPress developer',
        period: '2025',
        summary: 'The website of a real estate agency in Belo Horizonte, for people who want to buy, rent or value a property.',
        items: [
          'Structured the navigation and property pages, with integrated listings and search.',
          'Organized the content for SEO and easy reading on mobile.',
        ],
        linkLabel: 'Open the A&M website',
        desktopAlt: 'A&M Imóveis home page with property search',
        mobileAlt: 'A&M property search on mobile',
      },
      {
        key: 'rd',
        name: 'RD Expansão',
        role: 'Developer',
        summary: 'A website for buying and selling businesses and franchises, with search by sector, region and investment.',
        items: [],
        linkLabel: 'Open the RD website',
        desktopAlt: 'RD Expansão home page',
        mobileAlt: 'RD Expansão home page on mobile',
      },
    ],
    bot: {
      name: 'Boletim Markets',
      role: 'Automation with n8n',
      summary: 'I built an n8n bot that creates the posts for the Boletim Markets Instagram page.',
      linkLabel: 'See the page on Instagram',
    },
  },
  experience: {
    heading: 'Experience',
    jobs: [
      { role: 'Full stack developer', place: 'GAFIT Soluções em Automação', period: 'Sep 2025 – present', text: 'I gather requirements with clients and turn business needs into flows and screens for websites and apps, with Laravel, Vue.js and React Native.' },
      { role: 'WordPress developer', place: 'A&M Imóveis', period: 'May – Nov 2025', text: 'Navigation, property pages, search and SEO for the website.' },
      { role: 'Web developer', place: 'Boletim Bitcoin', period: 'May – Aug 2025', text: 'A WordPress content site about cryptocurrencies, with information architecture built for people arriving from search.' },
      { role: 'English teacher', place: 'Instituto Mix, Salinas', period: 'Jun – Jul 2025', text: "Adapted explanations and materials to each student's level, testing what worked." },
    ],
    education: [
      ['B.S. in Information Systems', 'IFNMG, Salinas campus', '2022 – 2026'],
      ['IT technical degree', 'IFNMG, Salinas campus', '2018 – 2022'],
    ],
    educationHeading: 'Education',
    skillsHeading: 'What I use',
    skills: [
      ['Front end', 'React, React Native, Vue.js, TypeScript, Tailwind and responsive design'],
      ['Back end', 'Laravel, PHP, PostgreSQL, MySQL, Redis and WebSockets'],
      ['Tools', 'Docker, Git, WordPress, n8n and AI tools'],
    ],
  },
  contact: {
    heading: "Let's talk?",
    text: "I'm open to development roles and to website, system and app projects. Email is the fastest way to reach me.",
    copy: 'Copy email',
    copied: 'Email copied',
  },
  footer: 'Made by me, with Astro and Tailwind.',
};

export const content = { pt, en };
