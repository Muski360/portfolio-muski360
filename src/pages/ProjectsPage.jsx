import { Link } from 'react-router-dom'
import { ProjectCase } from '../components/projects/ProjectCase'
import { Arrow } from '../components/ui/Arrow'
import { TextLink } from '../components/ui/TextLink'
import { experiments, projects } from '../data/projects'
import { github } from '../data/site'

export default function ProjectsPage() {
  return (
    <main id="conteudo" tabIndex={-1}>
      <section className="work-hero section">
        <h1 data-reveal="title">PROJETOS<span className="title-dot">.</span></h1>
        <nav className="project-index" aria-label="Índice de projetos">
          {projects.map((project, index) => (
            <Link
              key={project.id}
              to={`#${project.id}`}
              style={{ '--project-color': project.color }}
            >
              <span className="row-index" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <strong>{project.name}</strong>
              <span>{project.category}</span>
              <Arrow />
            </Link>
          ))}
        </nav>
      </section>
      <div className="project-collection" id="projetos" tabIndex={-1}>
        {projects.map((project, index) => (
          <ProjectCase key={project.id} project={project} index={index} />
        ))}
      </div>
      <section className="experiments-section section">
        <div className="experiments-heading">
          <h2 data-reveal="title">
            ESTUDOS<span className="serif-word"> & experimentos.</span>
          </h2>
        </div>
        <div className="experiment-list">
          {experiments.map((item, index) => (
            <article key={item.area} data-reveal>
              <span className="row-index">0{index + 1}</span>
              <h3>{item.area}</h3>
              <div>
                <p>{item.text}</p>
                <div className="repo-links">
                  {item.projects.map((project) => (
                    <a
                      key={project}
                      href={`${github}/${project}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {project}
                      <span>↗</span>
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
        <TextLink href={`${github}?tab=repositories`} external>
          Ver todos no GitHub
        </TextLink>
      </section>
    </main>
  )
}
