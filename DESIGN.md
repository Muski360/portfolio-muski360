---
name: MUSKI360
description: Portfólio de Murilo Dovigo, desenvolvedor full stack
colors:
  orange: "#f45b35"
  paper: "#eeece5"
  ink: "#242520"
  muted: "#5d5e55"
  line: "#c8c7bf"
  space: "#030303"
  ivory: "#f8f6f0"
  autenticai: "#2dbbef"
  kernel: "#b6ff3b"
  court: "#86280f"
typography:
  display:
    fontFamily: "'Muski Title', Barlow, 'Barlow Fallback', Impact, sans-serif"
    fontSize: "min(14vw, 26svh, 315px)"
    fontWeight: 600
    lineHeight: 0.84
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Barlow, 'Barlow Fallback', Impact, sans-serif"
    fontSize: "clamp(48px, 6.2vw, 100px)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.025em"
  accent:
    fontFamily: "Georgia, 'Times New Roman', serif"
    fontWeight: 400
    letterSpacing: "-0.065em"
  body:
    fontFamily: "'DM Sans', Arial, sans-serif"
    lineHeight: 1.65
  label:
    fontFamily: "'DM Mono', monospace"
    fontSize: "11px"
    lineHeight: 1.5
    letterSpacing: "0.03em"
rounded:
  resume: "28px"
  circle: "50%"
spacing:
  gutter: "clamp(22px, 4.2vw, 80px)"
components:
  hero-name:
    textColor: "{colors.ivory}"
    typography: "{typography.display}"
  project-arrow:
    backgroundColor: "{colors.orange}"
    rounded: "{rounded.circle}"
    size: "52px"
    padding: "9px"
  section-label:
    typography: "{typography.label}"
  text-link:
    padding: "8px 0"
  resume-download:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.resume}"
    padding: "12px 20px"
  resume-download-hover:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.ink}"
---

# Design System: MUSKI360

## Overview

**Eclipse**

O disco de gás ilumina o lado esquerdo do buraco negro e mergulha em sombra à direita. Dois arcos finos contornam o núcleo atrás do nome de Murilo Dovigo. Na troca de página, um arco de luz revela o próximo destino.

Depois da abertura, a leitura segue sobre papel claro, com títulos condensados, retrato em preto e branco e as cores próprias de cada projeto.

- Nome em primeiro plano com ponto laranja.
- Navegação sobre a cena e rolagem livre.

## Colors

O laranja liga o símbolo orbital, o ponto final, a seta e o índice do portfólio. O branco quente destaca o nome na abertura escura. Sobre o papel, use tinta para leitura, cinza para índices e linhas finas para separação. Use o laranja do Mentup, o azul do AutenticAI e o verde do Kernel nas setas do índice e das contribuições. O traço escuro da quadra fica atrás do Mentup.

## Typography

O nome usa Muski Title, um recorte variável da Barlow Condensed com pesos de 600 a 800. Os demais títulos usam Barlow Condensed ExtraBold. Georgia em itálico destaca trechos curtos. DM Sans conduz a leitura e DM Mono identifica seções e legendas, com tamanho mínimo de 11px.

## Layout

A abertura ocupa no mínimo 100svh. A marca e o menu ficam no topo. Projetos, apresentação e seta de rolagem ocupam três colunas na base. Até 650px, o nome se divide em duas linhas e a apresentação fica acima dos links. Em paisagem até 520px de altura, o nome volta a uma linha.

A Home apresenta o desenvolvedor e deixa as demonstrações em Projetos. Nessa página, o índice de três links divide a abertura com o título e passa para baixo dele até 900px. Em 1366 × 768, preserve pelo menos 180px da interface do Mentup na primeira tela.

## Elevation & Depth

A órbita mantém o tamanho e sobe a 20% da velocidade da rolagem. O plasma escurece até restar um anel fino. Um reflexo percorre o anel até a borda líquida que revela o perfil. O ponteiro inclina o disco, curva três camadas de partículas e ondula a borda. A letra sob o cursor ganha peso, com uma resposta mais leve nas vizinhas. O espaçamento permanece fixo. Duas sombras quentes separam o nome do gás luminoso. Com pausa, movimento reduzido ou WebGL indisponível, a imagem WebP preserva a composição.

## Shapes

Na marca, o arco superior se prolonga em um disco horizontal de pontas finas. Um espaço aberto separa o arco inferior. Os traços internos aparecem apenas em tamanhos grandes. A seta circular e o botão arredondado do currículo contrastam com os marcadores quadrados e as divisórias retas.

## Components

A navegação sublinha a página atual e responde ao ponteiro e ao foco. O link de texto reforça o sublinhado nesses estados. O botão de currículo passa de tinta para laranja com texto escuro. Os links do site e do repositório ficam junto ao título de cada projeto. As linhas da quadra se desenham ao redor da prévia do Mentup.

## Do's and Don'ts

### Do

- Mantenha o foco de teclado visível com contorno de 2px.
- Preserve a rolagem livre e o raio da órbita constante.

### Don't

- Evite sobrepor a entrada dos títulos ao eclipse entre páginas.
- Não condicione a leitura, o foco ou o acesso aos projetos ao fim de uma animação.
