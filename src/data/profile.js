import { github } from './site.js'

export const courses = [
  ['IA generativa aplicada à programação', 'Generative AI for programming', 'SENAI · 48 h · 2026'],
  ['Programação em Python com Framework', 'Python programming with a framework', 'SENAI · 80 h · 2025'],
  ['Produção de vídeo: conceitos essenciais', 'Video production fundamentals', 'Alura · 2023', 'd1e7f5cd-269c-4d79-838d-0b05782a1a35'],
  ['Premiere: ritmo de edição e manipulando emoções', 'Premiere: pacing and emotion in editing', 'Alura · 2023', 'a95aa906-c66a-4060-97c5-3f29f85465cc'],
  ['Adobe Premiere: vídeos institucionais', 'Adobe Premiere: corporate videos', 'Alura · 2023', 'b5f68625-355f-40aa-b474-f6d659449d4a'],
  ['Adobe Premiere 2020: edição de vídeo', 'Adobe Premiere 2020: video editing', 'Alura · 2023', '8fb6e198-5e97-40c0-9d4c-784c30ca79f3'],
]

export const experiments = [
  {
    name: 'Quem Estuda Assim?',
    pt: 'Uma plataforma de preparação para o ENEM com análises de redações nota mil, exercícios e simulados.',
    en: 'Study tools for Brazil’s ENEM exam, with annotated top-scoring essays, exercises and practice exams.',
    site: 'https://quem-estuda-assim.muski.workers.dev/',
    repository: github + '/quem_estuda_assim',
  },
  {
    name: 'Muski Volley',
    pt: 'Uma simulação de vôlei em 3D com equipes controladas por bots, feita em TypeScript.',
    en: 'A 3D volleyball simulation in TypeScript with bot-controlled teams.',
    repository: github + '/muskivolley',
  },
]
