import { Link } from 'react-router-dom'
import { Portrait } from '../components/media/Portrait'
import { Arrow } from '../components/ui/Arrow'
import { SectionLabel } from '../components/ui/SectionLabel'
import { skills } from '../data/profile'

function StackSection() {
  return (
    <section className="stack-section section">
      <div className="stack-layout">
        <div className="stack-intro">
          <h2 data-reveal="title">
            DA INTERFACE
            <br />
            <span className="serif-word">ao sistema.</span>
          </h2>
          <Link className="small-link" to="/experiencias">
            Veja minhas experiências <Arrow />
          </Link>
        </div>
        <div className="skill-list">
          {skills.map(({ name, description, category }) => (
            <div className="skill-row" key={name} data-reveal>
              <div>
                <h3>{name}</h3>
                <p>{description}</p>
              </div>
              <span className="skill-tag">{category}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
export default function AboutPage() {
  return (
    <main id="conteudo" tabIndex={-1}>
      <section className="about-hero section">
        <div className="about-hero-grid">
          <div>
            <h1 data-reveal="title">
              CURIOSO
              <br />
              POR NATUREZA<span className="title-dot">.</span>
              <br />
              <span className="serif-word">Dev por escolha<span className="title-dot">.</span></span>
            </h1>
            <p className="about-lead" data-reveal>
              Sou Murilo Dovigo, de Americana, São Paulo. Gosto de entender
              como as coisas funcionam, experimentar ideias e construir produtos
              que tenham a minha identidade.
            </p>
            <p className="about-language">Inglês avançado</p>
            <Link className="small-link" to="#historia">
              Minha história <Arrow />
            </Link>
          </div>
          <figure className="about-portrait">
            <Portrait priority />
            <figcaption>MURILO DOVIGO</figcaption>
          </figure>
        </div>
      </section>
      <section className="story-section section" id="historia" tabIndex={-1}>
        <SectionLabel>MINHA HISTÓRIA</SectionLabel>
        <div className="story-layout">
          <h2 data-reveal="title">
            DO VÍDEO
            <br />
            <span className="serif-word">ao código.</span>
          </h2>
          <div>
            <p className="lead-copy">
              Antes de começar a desenvolver software, eu já editava vídeos.
              Foi ali que aprendi a prestar atenção no ritmo de um corte e na
              composição de uma cena.
            </p>
            <p>
              Hoje levo esse olhar para as interfaces. Penso no que chama a
              atenção primeiro e em quanto tempo uma transição deve durar.
              A curiosidade sobre o que acontece por trás da tela me levou
              à lógica, aos dados e à programação.
            </p>
            <p>
              Gosto de participar de todo o processo de criação de um produto,
              das primeiras ideias à implementação. No tempo livre, exploro
              inteligência artificial, agentes e automação.
            </p>
          </div>
        </div>
      </section>
      <StackSection />
    </main>
  )
}
