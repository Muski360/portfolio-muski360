// Add complete projects here. The project route renders this collection in order.
export const projects = [
  {
    id: 'mentup',
    name: 'Mentup',
    role: 'Full stack · Projeto individual',
    contribution:
      'Desenvolvi o Mentup sozinho. Levantei os requisitos, criei o protótipo, modelei o banco de dados, implementei o front-end e o back-end e fiz o deploy.',
    category: 'Campeonatos de vôlei de praia',
    type: 'Aplicação web',
    color: '#f45b35',
    graphic: 'court',
    description:
      'Plataforma para criação e gerenciamento de campeonatos de vôlei de praia. O sistema reúne usuários, times, jogadores, fases, partidas, resultados e classificação.',
    technologies: ['PHP 8.3', 'PostgreSQL', 'JavaScript', 'Docker', 'Apache'],
    repository: 'https://github.com/Muski360/Mentup',
    video: '/media/mentup.mp4',
    poster: '/media/mentup-poster.webp',
    mediaAlt: 'Interface real do Mentup, plataforma para organizar campeonatos',
    detailTitle: ['Do cadastro', 'ao resultado.'],
    detailText:
      'Autenticação, banco relacional e regras de negócio conectam cada etapa do campeonato em um só sistema.',
    features: [
      ['Geração automática', 'Geração automática de partidas e fases.'],
      ['Formatos de disputa', 'Grupos, pontos corridos e mata-mata.'],
      ['Usuários e dados', 'Autenticação e modelagem relacional.'],
      ['Partidas e classificação', 'Resultados por sets e avanço automático.'],
    ],
  },
  {
    id: 'autenticai',
    name: 'AutenticAI',
    role: 'Back-end · Banco de dados',
    contribution:
      'Fui responsável pela modelagem do banco de dados e pelo desenvolvimento do back-end da plataforma de verificação de informações com IA.',
    category: 'Verificação de informações',
    type: 'Web, Android e extensão para Chrome',
    color: '#2dbbef',
    website: 'https://autenticai-web.muski.workers.dev/',
    repository: 'https://github.com/Muski360/AutenticAI',
    description:
      'Desenvolvi o AutenticAI para ajudar quem lê uma notícia ou recebe uma mensagem a verificar as informações com inteligência artificial.',
    technologies: ['Next.js', 'Flutter', 'Supabase', 'PostgreSQL', 'Cloudflare'],
    detailTitle: ['Da dúvida', 'à pesquisa.'],
    detailText:
      'O AutenticAI combina buscas na web com modelos de linguagem para analisar uma afirmação à luz do que as fontes publicaram.',
    features: [
      ['Pesquisa na web', 'APIs de pesquisa encontram materiais sobre o assunto.'],
      ['Análise com IA', 'Modelos de linguagem comparam a informação com os resultados da busca.'],
      ['Extensão para Chrome', 'A verificação acontece durante a navegação.'],
      ['Web e Android', 'A plataforma também funciona pelo site e pelo aplicativo.'],
    ],
  },
  {
    id: 'kernel',
    name: 'Kernel',
    role: 'Idealização · Metodologia · Front-end',
    contribution:
      'Idealizei o Kernel, defini a metodologia do projeto e desenvolvi grande parte da interface da plataforma.',
    category: 'Desenvolvimento de software com IA',
    type: 'Aplicação web · MVP',
    color: '#b6ff3b',
    website: 'https://kernel-landing.muski.workers.dev/',
    repository: 'https://github.com/Muski360/Kernel',
    description:
      'Participei da criação do Kernel, uma plataforma que usa IA para transformar requisitos de software em protótipos que a equipe pode avaliar e aprovar.',
    technologies: ['Next.js', 'Node.js', 'Fastify', 'PostgreSQL', 'Supabase', 'Cloudflare'],
    detailTitle: ['Da ideia', 'ao protótipo.'],
    detailText:
      'Ajudei a estruturar as etapas do projeto, desde as primeiras perguntas sobre o produto até a aprovação da proposta.',
    features: [
      ['Requisitos', 'A equipe registra o que o software precisa fazer.'],
      ['Prototipagem', 'O protótipo dá forma aos requisitos para facilitar a revisão.'],
      ['Aprovação', 'A equipe avalia a proposta antes de seguir com o projeto.'],
      ['Arquitetura', 'Um monorepo reúne serviços independentes com processamento assíncrono.'],
    ],
  },
]

export const experiments = [
  {
    area: 'Frontend',
    projects: ['EstudosReact', 'SimuladoSAEP-Angular'],
    text: 'Estudos de interfaces, componentes e aplicações com React e Angular.',
  },
  {
    area: 'Backend & APIs',
    projects: ['API_crud', 'Estudo_API', 'biblioteca_api_json'],
    text: 'Exercícios com APIs, operações CRUD, persistência e regras de negócio.',
  },
  {
    area: 'IA & Python',
    projects: ['Curso_IA_SENAI', 'curso_python', 'curso_ds_projetos'],
    text: 'Experimentos com Python, dados e inteligência artificial aplicada.',
  },
  {
    area: 'Mobile & outros',
    projects: ['mobile', 'fit_life', 'gamestore'],
    text: 'Projetos que ampliam o contato com mobile e diferentes formatos de produto.',
  },
]
