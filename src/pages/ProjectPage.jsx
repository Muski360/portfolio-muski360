import { Link } from 'react-router-dom'
import { projects } from '../data/projects'
import { usePage } from '../hooks/usePage'
import { Film, Artwork } from '../components/media/Film'
import { Arrow } from '../components/ui/Arrow'

export default function ProjectPage() {
  const { route, lang, en, projects: work, path, section } = usePage()
  const project = route.project
  const { id, name, site, repository, evidence, tech } = project
  const copy = project[lang]
  const next = projects[(projects.indexOf(project) + 1) % projects.length]

  return (
    <article className="wrap case">
      <Link to={work} className="back"><Arrow /> {en ? 'All projects' : 'Todos os projetos'}</Link>
      <div className="case-hero">
        <div>
          <h1 className="display">{name}</h1>
          <p className="lead">{copy.intro}</p>
          <div className="actions">
            {site && <a className="primary" href={site}>{copy.action} <Arrow diagonal /></a>}
            <a className={site ? 'text-link' : 'primary'} href={repository}>{en ? 'Source code' : 'Código no GitHub'} <Arrow diagonal /></a>
          </div>
        </div>
        <Film project={project} />
      </div>
      <dl className="credits">
        <div><dt>{en ? 'Project' : 'Projeto'}</dt><dd>{copy.team}</dd></div>
        <div><dt>{en ? 'My role' : 'Minha atuação'}</dt><dd>{copy.role}</dd></div>
        <div><dt>{en ? 'Technologies' : 'Tecnologias'}</dt><dd>{tech.join(', ')}</dd></div>
      </dl>
      <section className="chapter" tabIndex={-1} id={section('contribution')}>
        <h2>{copy.problem}</h2>
        <div>
          <p>{copy.decision}</p>
          <a href={evidence} className="text-link">{en ? 'View my commit' : 'Ver meu commit'} <Arrow diagonal /></a>
        </div>
      </section>
      <figure className={'screen screen-' + id}>
        <a href={'/media/' + id + '-screen.webp'} aria-label={en ? 'Enlarge screenshot' : 'Ampliar captura'}>
          <img src={'/media/' + id + '-screen.webp'} alt={copy.caption} loading="lazy" />
        </a>
        <figcaption>{copy.caption}</figcaption>
      </figure>
      <section className="chapter">
        <h2>{copy.detail}</h2>
        <div><p>{copy.implementation}</p><p>{copy.outcome}</p></div>
      </section>
      <Link to={path(next.id)} className="next">
        <div className="next-thumb"><Artwork project={next} /></div>
        <span>{en ? 'Next project' : 'Próximo projeto'} <strong>{next.name}</strong></span>
        <Arrow />
      </Link>
    </article>
  )
}
