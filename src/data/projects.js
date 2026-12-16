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
      'Como organizar um campeonato sem perder o controle das equipes, partidas e classificações? Criei o Mentup para reunir tudo em um só sistema. Trabalhei sozinho, do levantamento de requisitos e da prototipagem ao deploy.',
    technologies: ['PHP 8.3', 'PostgreSQL', 'JavaScript', 'Docker', 'Apache'],
    repository: 'https://github.com/Muski360/Mentup',
    video: '/media/mentup.mp4',
    poster: '/media/mentup-poster.webp',
    mediaAlt: 'Interface real do Mentup, plataforma para organizar campeonatos',
    detailTitle: ['Um campeonato inteiro,', 'do cadastro à final.'],
    detailText:
      'Modelei as relações entre equipes, fases e partidas no PostgreSQL. A cada resultado, o sistema calcula quem avança.',
    features: [
      ['Organização da tabela', 'O sistema gera as fases e os confrontos automaticamente.'],
      ['Formatos de disputa', 'Grupos, pontos corridos e mata-mata.'],
      ['Participantes', 'Cadastro de usuários, times e jogadores.'],
      ['Placar', 'Registro dos resultados de cada set.'],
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
      'O AutenticAI ajuda a verificar informações usando inteligência artificial e pesquisa na web. Fui responsável pelo back-end e pela modelagem do banco de dados da plataforma.',
    technologies: ['Next.js', 'Flutter', 'Supabase', 'PostgreSQL', 'Cloudflare'],
    detailTitle: ['Uma segunda leitura', 'antes de compartilhar.'],
    detailText:
      'Quem recebe uma mensagem pode consultar as fontes e conferir a justificativa da análise antes de repassá-la.',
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
    category: 'Prototipagem com IA',
    type: 'Aplicação web · MVP',
    color: '#b6ff3b',
    website: 'https://kernel-landing.muski.workers.dev/',
    repository: 'https://github.com/Muski360/Kernel',
    description:
      'O Kernel nasceu de uma ideia minha para aproximar o levantamento de requisitos da prototipagem. Criei a metodologia e desenvolvi grande parte do front-end para que a equipe pudesse avaliar a proposta antes de avançar.',
    technologies: ['Next.js', 'Node.js', 'Fastify', 'PostgreSQL', 'Supabase', 'Cloudflare'],
    detailTitle: ['Antes da primeira', 'linha de código.'],
    detailText:
      'A equipe descreve o produto em uma conversa. A IA transforma os requisitos em um protótipo que pode ser revisado antes da implementação.',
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
