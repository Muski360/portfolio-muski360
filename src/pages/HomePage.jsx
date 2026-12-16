import { ResumeDownload } from '../components/ui/ResumeDownload'
import { Link, useOutletContext } from 'react-router-dom'
import { BlackHoleScene } from '../components/media/BlackHoleScene'
import { Portrait } from '../components/media/Portrait'
import { Arrow } from '../components/ui/Arrow'
import { TextLink } from '../components/ui/TextLink'

function nameLetters(word) {
  return [...word].map((letter, index) => (
    <span className="name-letter" key={index}>{letter}</span>
  ))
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
          <h2 data-reveal="title">EXPERIÊNCIAS</h2>
          <Arrow diagonal />
        </div>
        <p>Minhas contribuições em projetos, formação e certificações.</p>
      </Link>
    </section>
  )
}
export default function HomePage() {
  const { age } = useOutletContext()

  return (
    <main id="conteudo" tabIndex={-1}>
      <section className="home-hero" id="inicio">
        <BlackHoleScene />
        <h1 className="hero-name" data-reveal="name" aria-label="Murilo Dovigo">
          <span>{nameLetters('Murilo')}</span>{' '}
          <span>{nameLetters('Dovigo')}<span className="title-dot">.</span></span>
        </h1>
        <div className="hero-bottom">
          <Link className="hero-project-link" to="/projetos">
            Ver projetos
            <Arrow diagonal />
          </Link>
          <div className="hero-bio">
            <p>Desenvolvedor Full Stack</p>
            <p>Americana, SP · {age} anos</p>
          </div>
          <Link className="scroll-cue" to="#perfil" aria-label="Continuar para o perfil">
            <Arrow />
          </Link>
        </div>
      </section>
      <section className="profile-section section" id="perfil" tabIndex={-1}>
        <div className="profile-layout">
          <figure className="portrait-frame">
            <Portrait />
            <figcaption>
              <span>MURILO DOVIGO</span>
              <span>AMERICANA, SP</span>
            </figcaption>
          </figure>
          <div className="profile-copy">
            <h2 data-reveal="title">
              DO CLIQUE
              <br />
              <span className="serif-word">à resposta.</span>
            </h2>
            <p className="profile-statement">
              Quando edito um vídeo, penso no momento certo de fazer um corte.
              Quando desenvolvo uma aplicação, penso no que acontece entre um
              clique e a resposta que aparece na tela.
            </p>
            <div className="profile-detail">
              <p>
                Sou formado em Desenvolvimento de Sistemas pelo SENAI Americana.
                Uso React na interface e Java com Spring Boot nas APIs.
                Também estudo inteligência artificial e automação.
              </p>
            </div>
            <div className="profile-actions">
              <TextLink to="/sobre">Conheça minha história</TextLink>
              <ResumeDownload />
            </div>
          </div>
        </div>
      </section>
      <PortfolioOverview />
    </main>
  )
}
