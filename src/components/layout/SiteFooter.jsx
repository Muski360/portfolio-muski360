import { Link } from 'react-router-dom'
import { usePage } from '../../hooks/usePage'
import { email, github, linkedin } from '../../data/site'
import { Arrow } from '../ui/Arrow'
import { ResumeLink } from '../ui/Actions'
import { Brand } from './Brand'

export function SiteFooter() {
  const { en, section, projects, about } = usePage()
  return (
    <footer id={section('contact')} tabIndex={-1} className="site-footer">
      <div className="wrap">
        <h2>{en ? 'Have a project or an opportunity in mind?' : 'Tem um projeto ou uma oportunidade em mente?'}</h2>
        <a className="email" href={'mailto:' + email}>{email}<Arrow diagonal /></a>
        <div className="channels">
          <a href={github}>GitHub <Arrow diagonal /></a>
          <a href={linkedin}>LinkedIn <Arrow diagonal /></a>
          <ResumeLink />
        </div>
        <div className="footer-bottom">
          <Brand />
          <nav aria-label={en ? 'Footer' : 'Rodapé'}>
            <Link to={projects}>{en ? 'Projects' : 'Projetos'}</Link>
            <Link to={about}>{en ? 'About' : 'Sobre'}</Link>
          </nav>
          <a href="#top" className="to-top">{en ? 'Back to top' : 'Voltar ao topo'} <Arrow /></a>
        </div>
      </div>
    </footer>
  )
}
