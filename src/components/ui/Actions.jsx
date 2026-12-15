import { cv, email } from '../../data/site'
import { usePage } from '../../hooks/usePage'
import { Arrow } from './Arrow'

export function ResumeLink() {
  const { en } = usePage()
  return (
    <a className="cv-link" href={cv} download="Murilo-Dovigo-PT.pdf" hrefLang="pt-BR">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M12 2v13m-5-5 5 5 5-5M4 15v5h16v-5" />
      </svg>
      {en ? 'Download CV' : 'Baixar currículo'} <small>PDF · PT</small>
    </a>
  )
}

export function Actions() {
  const { en } = usePage()
  return (
    <div className="actions">
      <a className="primary" href={'mailto:' + email}>
        {en ? 'Get in touch' : 'Entrar em contato'} <Arrow diagonal />
      </a>
      <ResumeLink />
    </div>
  )
}
