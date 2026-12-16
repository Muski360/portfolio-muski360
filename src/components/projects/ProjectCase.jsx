import { TextLink } from '../ui/TextLink'
import { ProjectPreview } from './ProjectPreview'

export function ProjectCase({ project, index }) {
  return (
    <section
      className="project-case"
      id={project.id}
      tabIndex={-1}
      style={{ '--project-color': project.color || '#deded4' }}
    >
      <div className="section project-heading">
        <div className="project-title-row">
          <h2 data-reveal="title">{project.name}</h2>
          <p>
            {project.category}
            <span>{project.type}</span>
          </p>
        </div>
      </div>
      <div className="project-stage">
        {project.graphic === 'court' && (
          <div className="court-lines" aria-hidden="true" />
        )}
        {project.video || project.poster ? (
          <ProjectPreview project={project} />
        ) : (
          <div className="project-screen project-placeholder">
            <svg viewBox="0 0 120 120" aria-hidden="true">
              {project.id === 'autenticai' ? (
                <>
                  <circle cx="60" cy="60" r="54" strokeDasharray="1 4.65" />
                  <circle cx="60" cy="60" r="43" />
                  <path d="m35 60 17 17 34-36" strokeWidth="9" />
                </>
              ) : (
                <>
                  <path d="M6 78 60 107 114 78M6 60 60 89 114 60" />
                  <path d="M6 42 60 13 114 42 60 71Z" fill="currentColor" />
                </>
              )}
            </svg>
            <span aria-hidden="true">{project.name}</span>
            <p>Vídeo em breve</p>
          </div>
        )}
      </div>
      <div className="project-summary section">
        <span className="project-number" aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>
        <div>
          <p>{project.description}</p>
          <div className="tech-line">{project.technologies.join(' · ')}</div>
        </div>
        <div className="project-links">
          {project.website && (
            <TextLink href={project.website} external>
              Acessar site
            </TextLink>
          )}
          {project.repository && (
            <TextLink href={project.repository} external>
              Ver no GitHub
            </TextLink>
          )}
        </div>
      </div>
      <div className="project-details section">
        <div>
          <h3 data-reveal="title">
            {project.detailTitle[0]}
            <br />
            <span className="serif-word">{project.detailTitle[1]}</span>
          </h3>
          <p>{project.detailText}</p>
        </div>
        <ol className="feature-list">
          {project.features.map(([title, description], i) => (
            <li key={title} data-reveal>
              <span>{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h4>{title}</h4>
                <p>{description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
