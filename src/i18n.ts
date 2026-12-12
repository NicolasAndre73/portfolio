export type Lang = 'pt' | 'en';

export const links = {
  email: 'nicolaszandre73@gmail.com',
  linkedin: 'https://www.linkedin.com/in/nicolasandre73/',
  github: 'https://github.com/NicolasAndre73',
  antrax: 'https://antrax.app.br',
  showcase: 'https://github.com/NicolasAndre73/antrax-showcase',
};

export const content = {
  pt: {
    htmlLang: 'pt-BR',
    title: 'Nícolas André · Dev Full Stack',
    description:
      'Dev Full Stack (Laravel, React, Go). Criador do Antrax, plataforma de comunidades em tempo real com milhares de usuários.',
    nav: { experience: 'Experiência', antrax: 'Antrax', stack: 'Stack', contact: 'Contato' },
    switchLang: { label: 'EN', href: '/en/' },
    hero: {
      kicker: 'Dev Full Stack · Salinas, MG',
      title: ['Eu construo sistemas', 'que aguentam gente de verdade.'],
      text: 'Criei o Antrax, uma plataforma de comunidades em tempo real usada por milhares de pessoas, e trabalho com logística e pagamentos na GAFIT.',
      ctaPrimary: 'Ver o Antrax',
      ctaSecondary: 'Falar comigo',
    },
    experience: {
      title: 'Experiência',
      jobs: [
        {
          company: 'GAFIT',
          role: 'Desenvolvedor Full Stack',
          period: '2025 – atual',
          summary: 'Trabalho no GUGS, sistema de logística para entregas com motoboys.',
          items: [
            'Integrei o GUGS com as plataformas de pedidos Anota AI e xMenu.',
            'Fiz contribuições significativas no sistema de pagamentos, com o pagamento avulso integrado ao gateway da Efí.',
            'Estou recriando o sistema legado junto com a equipe, numa versão nova mais segura e mais rápida.',
          ],
        },
      ],
      education: 'Sistemas de Informação · IFNMG',
    },
    antrax: {
      title: 'Antrax',
      tag: 'Projeto principal · no ar',
      text: 'Plataforma de comunidades em tempo real: servidores, canais de texto e voz, chamadas com câmera e tela, DMs, amigos e uma Home social. Criei o projeto e lidero o desenvolvimento, do banco de dados ao deploy em VPS própria.',
      stats: [
        { value: '6,7 mil', label: 'contas criadas' },
        { value: '2,3 mil', label: 'servidores' },
        { value: '21 mil', label: 'mensagens em 24 h' },
        { value: '199', label: 'pessoas em call ao mesmo tempo' },
      ],
      statsNote: 'Números do painel de administração em 11/12/2026.',
      shots: [
        { key: 'call', caption: 'Chamada de voz com compartilhamento de tela' },
        { key: 'feed', caption: 'Canal de comunidade com posts' },
        { key: 'dms', caption: 'Mensagens diretas e destaques' },
        { key: 'dashboard', caption: 'Painel de administração' },
      ],
      decisionsTitle: 'Decisões de engenharia',
      decisions: [
        ['Tempo real seguro', 'WebSocket com Reverb, só canais privados e de presença, autorizados pelas mesmas Policies da API. Perdeu acesso, a conexão cai.'],
        ['Voz e vídeo com LiveKit', 'O backend assina tokens com o menor escopo possível e sabe quem está na call pelos webhooks.'],
        ['Permissões em bitmask', 'Cargos com exceções por canal e por membro, resolvidas num serviço só.'],
        ['Feito para aguentar abuso', 'Rate limit em tudo, uploads validados pelo conteúdo real e interruptores de emergência.'],
        ['Filas por domínio', 'Broadcast, push, mídia e padrão separados, cada uma com seu worker.'],
        ['Entrega contínua', 'Testes com Pest, análise estática e CI/CD de develop para homolog e produção.'],
      ],
      ctaSite: 'Abrir o Antrax',
      ctaShowcase: 'Arquitetura no GitHub',
    },
    stack: { title: 'Stack' },
    contact: {
      title: 'Bora conversar?',
      text: 'Estou aberto a oportunidades. O jeito mais rápido de falar comigo é por e-mail.',
      copy: 'Copiar e-mail',
      copied: 'Copiado!',
    },
    footer: 'Feito com Astro e Tailwind.',
  },
  en: {
    htmlLang: 'en',
    title: 'Nícolas André · Full Stack Developer',
    description:
      'Full Stack Developer (Laravel, React, Go). Creator of Antrax, a real-time community platform with thousands of users.',
    nav: { experience: 'Experience', antrax: 'Antrax', stack: 'Stack', contact: 'Contact' },
    switchLang: { label: 'PT', href: '/' },
    hero: {
      kicker: 'Full Stack Developer · Brazil',
      title: ['I build systems', 'that hold up under real people.'],
      text: 'I created Antrax, a real-time community platform used by thousands of people, and I work on logistics and payments at GAFIT.',
      ctaPrimary: 'See Antrax',
      ctaSecondary: 'Get in touch',
    },
    experience: {
      title: 'Experience',
      jobs: [
        {
          company: 'GAFIT',
          role: 'Full Stack Developer',
          period: '2025 – present',
          summary: 'I work on GUGS, a logistics system for motorcycle courier deliveries.',
          items: [
            'Integrated GUGS with the Anota AI and xMenu ordering platforms.',
            'Made significant contributions to the payments system, including one-off payments through the Efí gateway.',
            'Rebuilding the legacy system with the team into a new, more secure and faster version.',
          ],
        },
      ],
      education: 'Information Systems · IFNMG',
    },
    antrax: {
      title: 'Antrax',
      tag: 'Main project · live',
      text: 'A real-time community platform: servers, text and voice channels, calls with camera and screen share, DMs, friends and a social Home. I created it and lead its development, from the database to deployment on my own VPS infrastructure.',
      stats: [
        { value: '6.7k', label: 'accounts' },
        { value: '2.3k', label: 'servers' },
        { value: '21k', label: 'messages in 24 h' },
        { value: '199', label: 'people in calls at once' },
      ],
      statsNote: 'Figures from the admin dashboard on Dec 11, 2026.',
      shots: [
        { key: 'call', caption: 'Voice call with screen share' },
        { key: 'feed', caption: 'Community channel with posts' },
        { key: 'dms', caption: 'Direct messages and highlights' },
        { key: 'dashboard', caption: 'Admin dashboard' },
      ],
      decisionsTitle: 'Engineering decisions',
      decisions: [
        ['Secure real time', 'WebSockets with Reverb, private and presence channels only, authorized by the same Policies as the API. Lose access and the connection drops.'],
        ['Voice and video with LiveKit', 'The backend signs least-privilege tokens and tracks who is in a call through webhooks.'],
        ['Bitmask permissions', 'Roles with per-channel and per-member overrides, resolved by a single service.'],
        ['Built to withstand abuse', 'Rate limits everywhere, uploads checked by their real content and emergency kill switches.'],
        ['Per-domain queues', 'Broadcast, push, media and default queues, each with its own worker.'],
        ['Continuous delivery', 'Pest tests, static analysis and CI/CD from develop to staging and production.'],
      ],
      ctaSite: 'Open Antrax',
      ctaShowcase: 'Architecture on GitHub',
    },
    stack: { title: 'Stack' },
    contact: {
      title: "Let's talk?",
      text: "I'm open to opportunities. Email is the fastest way to reach me.",
      copy: 'Copy email',
      copied: 'Copied!',
    },
    footer: 'Built with Astro and Tailwind.',
  },
} as const;

export const stack = [
  'PHP', 'Laravel', 'React', 'TypeScript', 'Go', 'Tailwind',
  'PostgreSQL', 'Redis', 'WebSocket', 'LiveKit', 'Docker', 'Linux',
];
