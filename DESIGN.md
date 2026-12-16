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
typography:
  display:
    fontFamily: "Barlow, 'Barlow Fallback', Impact, sans-serif"
    fontSize: "min(14vw, 26svh, 315px)"
    fontWeight: 800
    lineHeight: 0.84
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Barlow, 'Barlow Fallback', Impact, sans-serif"
    fontSize: "clamp(48px, 6.2vw, 100px)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.025em"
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

**Órbita**

Faixas diagonais de gás âmbar contornam o buraco negro atrás do nome de Murilo Dovigo. A órbita laranja da marca acompanha o visitante nas páginas internas.

Depois da abertura, a leitura segue sobre papel claro, com títulos condensados, retrato em preto e branco e as cores próprias de cada projeto.

- Nome em primeiro plano com ponto laranja.
- Navegação sobre a cena e rolagem livre.

## Colors

O laranja liga o símbolo orbital, o ponto final, a seta e o índice do portfólio. O branco quente destaca o nome na abertura escura. Sobre o papel, use tinta para leitura, cinza para índices e linhas finas para separação.

## Typography

O nome usa Muski Title, um recorte variável da Barlow Condensed com pesos de 600 a 800. Os demais títulos usam Barlow Condensed ExtraBold. Georgia em itálico destaca trechos curtos. DM Sans conduz a leitura e DM Mono identifica seções e legendas.

## Layout

A abertura ocupa no mínimo 100svh. A marca e o menu ficam no topo. Projetos, apresentação e seta de rolagem ocupam três colunas na base. Até 650px, o nome se divide em duas linhas e a apresentação fica acima dos links. Em paisagem até 520px de altura, o nome volta a uma linha.

## Elevation & Depth

A órbita mantém o tamanho e sobe a 20% da velocidade da rolagem. O plasma escurece até restar um anel fino, que desaparece atrás da borda líquida do perfil. O ponteiro desloca suavemente as partículas existentes e ondula a borda líquida sobre o perfil. A letra sob o cursor ganha peso, com uma resposta mais leve nas vizinhas. O espaçamento permanece fixo. Duas sombras quentes separam o nome do gás luminoso. Com pausa, movimento reduzido ou WebGL indisponível, a imagem WebP preserva a composição.

## Shapes

Na marca, o arco superior se prolonga em um disco horizontal de pontas finas. Um espaço aberto separa o arco inferior. Os traços internos aparecem apenas em tamanhos grandes. A seta circular e o botão arredondado do currículo contrastam com os marcadores quadrados e as divisórias retas.

## Components

A navegação sublinha a página atual e responde ao ponteiro e ao foco. O link de texto reforça o sublinhado nesses estados. O botão de currículo passa de tinta para laranja com texto escuro.

## Do's and Don'ts

### Do

- Mantenha o foco de teclado visível com contorno de 2px.

### Don't

- Mantenha a rolagem livre e o raio da órbita constante.
