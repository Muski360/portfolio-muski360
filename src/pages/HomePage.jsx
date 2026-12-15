import { Link, useOutletContext } from 'react-router-dom'
import { Film } from '../components/media/Film'
import { Portrait } from '../components/media/Portrait'
import { Arrow } from '../components/ui/Arrow'
import { TextLink } from '../components/ui/TextLink'

function DiskScene() {
  return (
    <div className="disk-scene">
      <div className="disk-stage" data-depth>
        <span className="disk-orbit-label" aria-hidden="true">
          360°
        </span>
        <Film variant="disk" name="MUSKI360" priority />
      </div>
    </div>
  )
}

function PortfolioOverview() {
  return (
    <section className="portfolio-overview" aria-label="Explore o portfólio">
      <Link className="overview-link overview-projects" to="/projetos">
        <div>
          <h2 data-reveal="title">PROJETOS</h2>
          <Arrow diagonal />
        </div>
        <p>Aplicações web, APIs e outros estudos.</p>
      </Link>
      <Link className="overview-link overview-education" to="/experiencias">
        <div>
          <h2 data-reveal="title">FORMAÇÃO</h2>
          <Arrow diagonal />
        </div>
        <p>SENAI Americana, prática e certificações.</p>
      </Link>
    </section>
  )
}
export default function HomePage() {
  const { age } = useOutletContext()

  return (
    <main id="conteudo" tabIndex={-1}>
      <section className="home-hero" id="inicio">
        <div className="hero-overline">
          <span>
            <i /> DESENVOLVEDOR FULL STACK
          </span>
          <span>AMERICANA, SÃO PAULO — BRASIL</span>
        </div>
        <div className="hero-composition">
          <div className="hero-name">
            <h1>
              <span data-reveal="name">MURILO</span>
              <span data-reveal="name">
                DOVIGO<span className="name-dot">.</span>
              </span>
            </h1>
          </div>
          <DiskScene />
        </div>
        <div className="hero-bottom" data-reveal>
          <Link className="hero-project-link" to="/projetos">
            Ver projetos
            <Arrow diagonal />
          </Link>
          <p>
            Tenho {age} anos e construo sistemas, interfaces e experimentos
            enquanto estudo React, Spring Boot e IA.
          </p>
          <Link
            className="scroll-cue"
            to="#perfil"
            aria-label="Continuar para o perfil"
          >
            <span>↓</span>
          </Link>
        </div>
      </section>
      <section className="profile-section section" id="perfil" tabIndex={-1}>
        <div className="profile-layout">
          <figure className="portrait-frame">
            <Portrait />
            <figcaption>
              <span>MURILO DOVIGO</span>
              <span>{age} ANOS / SP</span>
            </figcaption>
          </figure>
          <div className="profile-copy">
            <h2 data-reveal="title">
              Primeiro,
              <br />
              entender.
              <br />
              <span className="serif-word">Depois, criar.</span>
            </h2>
            <p className="profile-statement">
              Gosto de entender como as coisas funcionam e criar minha própria
              versão.
            </p>
            <div className="profile-detail">
              <p>
                Sou formado em Desenvolvimento de Sistemas pelo SENAI Americana.
                Meu foco atual combina React no front-end e Java com Spring Boot
                no back-end.
              </p>
              <p>
                Também estudo inteligência artificial, automação e novas
                ferramentas para criar produtos melhores.
              </p>
            </div>
            <div className="profile-actions">
              <TextLink to="/sobre">Conheça minha história</TextLink>
              <a className="resume-download" href="/Murilo-Dovigo-Bastos-Curriculo.pdf" download>
                Baixar currículo (PDF)
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>
      <PortfolioOverview />
    </main>
  )
}
