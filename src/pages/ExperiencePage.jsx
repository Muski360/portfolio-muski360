import { Link } from 'react-router-dom'
import { Arrow } from '../components/ui/Arrow'
import { certifications } from '../data/profile'
import { projects } from '../data/projects'

const contributions = ['mentup', 'kernel', 'autenticai'].map(id =>
  projects.find(project => project.id === id)
)

function CertificateList({ type }) {
  return (
    <div className="certificate-list">
      {certifications.filter(item => item.type === type).map(item => {
        const content = (
          <>
            <div>
              <h3>{item.name}</h3>
              <p>{item.org}</p>
            </div>
            <time>{item.date}</time>
          </>
        )
        return item.url ? (
          <a key={item.name} href={item.url} target="_blank" rel="noreferrer">
            {content}
            <Arrow diagonal />
          </a>
        ) : (
          <article key={item.name}>{content}</article>
        )
      })}
    </div>
  )
}

export default function ExperiencePage() {
  return (
    <main className="experience" id="conteudo" tabIndex={-1}>
      <header className="experience-intro">
        <h1 data-reveal="title">EXPERIÊNCIAS<span className="title-dot">.</span></h1>
        <p>
          Minha experiência vem de projetos individuais e em equipe, da
          concepção de produtos ao desenvolvimento e deploy.
        </p>
      </header>

      <section aria-label="Minhas contribuições">
        {contributions.map(project => (
          <Link
            key={project.id}
            className="contribution"
            style={{ '--project-color': project.color }}
            to={`/projetos#${project.id}`}
          >
            <div>
              <h2>{project.name}</h2>
              <p className="eyebrow">{project.role}</p>
            </div>
            <p>{project.contribution}</p>
            <Arrow diagonal />
          </Link>
        ))}
      </section>

      <section className="experience-details">
        <h2>Formação</h2>
        <div>
          <article>
            <div>
              <h3>Técnico em Desenvolvimento de Sistemas</h3>
              <p>SENAI São Paulo · Americana · Concluído</p>
            </div>
            <span>2025 — 2026</span>
          </article>
          <article>
            <div>
              <h3>Ensino Médio</h3>
              <p>SESI CE 101 · Em andamento</p>
            </div>
            <span>2024 — 2026</span>
          </article>
        </div>
      </section>

      <section className="experience-details">
        <h2>Certificações</h2>
        <div>
          <CertificateList type="Técnica" />
          <details>
            <summary>Certificados de audiovisual</summary>
            <CertificateList type="Audiovisual" />
          </details>
        </div>
      </section>
    </main>
  )
}
