import { Link } from 'react-router-dom'
import { Portrait } from '../components/media/Portrait'
import { Actions } from '../components/ui/Actions'
import { Arrow } from '../components/ui/Arrow'
import { usePage } from '../hooks/usePage'
import { courses, experiments } from '../data/profile'

export default function AboutPage() {
  const { en, lang, section, projects } = usePage()
  return (
    <div className="wrap about">
      <section className="about-hero" id={section('story')} tabIndex={-1}>
        <div>
          <h1 className="display">{en ? 'About me' : 'Sobre mim'}<span className="period" /></h1>
          <p className="lead">{en
            ? 'I’m Murilo Dovigo, a full-stack developer based in Americana, Brazil. You’ll find me on GitHub as Muski360.'
            : 'Sou Murilo Dovigo, desenvolvedor full stack de Americana, SP. No GitHub, você me encontra como Muski360.'}</p>
          <p>{en
            ? 'In video editing, changing the order of two shots can change the whole story. That attention to sequence stayed with me when I started building software. Which API calls can run together? What should people see before they approve a prototype?'
            : 'Na edição de vídeo, trocar duas cenas de lugar pode mudar a história inteira. Levei essa atenção à sequência para o desenvolvimento. Quais consultas podem rodar juntas? O que alguém precisa ver antes de aprovar um protótipo?'}</p>
          <p>{en
            ? 'I’m looking for my first professional role in software development and I’m open to freelance web projects. I speak Portuguese and have advanced English proficiency.'
            : 'Busco minha primeira oportunidade profissional em desenvolvimento e aceito projetos web como freelancer. Falo português e tenho inglês avançado.'}</p>
          <Actions />
        </div>
        <Portrait priority />
      </section>
      <section className="chapter" id={section('education')} tabIndex={-1}>
        <h2>{en ? 'Education' : 'Formação'}</h2>
        <div className="education">
          <h3>{en ? 'Technical diploma in Systems Development' : 'Técnico em Desenvolvimento de Sistemas'}</h3>
          <p>SENAI Americana · 2025–2026 · {en ? 'Completed' : 'Concluído'}</p>
          <h3>{en ? 'High school' : 'Ensino médio'}</h3>
          <p>SESI · 2024–2026</p>
          <details>
            <summary>{en ? 'Courses and certificates' : 'Cursos e certificados'}</summary>
            <ul>{courses.map(([pt, english, org, code]) => (
              <li key={pt}>
                {code ? <a href={'https://cursos.alura.com.br/certificate/' + code}>{en ? english : pt} <Arrow diagonal /></a> : (en ? english : pt)}
                <small>{org}</small>
              </li>
            ))}</ul>
          </details>
        </div>
      </section>
      <section className="chapter" id={section('experiments')} tabIndex={-1}>
        <h2>{en ? 'Experiments' : 'Experimentos'}</h2>
        <div>
          {experiments.map(item => (
            <article key={item.name} className="experiment">
              <h3>{item.name}</h3>
              <p>{item[lang]}</p>
              <div className="channels">
                {item.site && <a href={item.site}>{en ? 'Try it' : 'Experimentar'} <Arrow diagonal /></a>}
                <a href={item.repository}>GitHub <Arrow diagonal /></a>
              </div>
            </article>
          ))}
          <Link className="text-link" to={projects}>{en ? 'Selected work' : 'Projetos selecionados'} <Arrow /></Link>
        </div>
      </section>
    </div>
  )
}
