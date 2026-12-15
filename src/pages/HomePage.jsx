import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { projects } from '../data/projects'
import { usePage } from '../hooks/usePage'
import { Montage } from '../components/projects/Montage'
import { Film } from '../components/media/Film'
import { Actions } from '../components/ui/Actions'
import { Arrow } from '../components/ui/Arrow'
import { Portrait } from '../components/media/Portrait'

export default function HomePage() {
  const { en, lang, section, path, about } = usePage()
  const [current, select] = useState(0)
  const list = useRef(null)

  useEffect(() => {
    const media = matchMedia('(min-width: 901px) and (min-height: 620px)')
    const rows = Array.from(list.current.querySelectorAll('article'))
    let visible = -1
    function observe() {
      if (!media.matches || document.querySelector('dialog[open]')) return
      const line = Math.min(window.innerHeight * 0.34, 370)
      const row = rows.findIndex(el => {
        const bounds = el.getBoundingClientRect()
        return bounds.top <= line && bounds.bottom > line
      })
      if (row >= 0 && row !== visible) select(row)
      visible = row
    }
    observe()
    window.addEventListener('scroll', observe, { passive: true })
    window.addEventListener('resize', observe)
    return () => {
      window.removeEventListener('scroll', observe)
      window.removeEventListener('resize', observe)
    }
  }, [])

  return (
    <div className="wrap">
      <div className="showcase">
        <div className="intro">
          <h1 className="display">Murilo <span>Dovigo<span className="period" /></span></h1>
          <p className="role">{en ? 'Full-stack developer' : 'Desenvolvedor full stack'}</p>
          <p className="bio">{en
            ? 'I build interfaces and integrate APIs for projects ranging from AI fact-checking to volleyball tournaments.'
            : 'Crio interfaces e integro APIs para projetos que vão da checagem de fatos com IA a torneios de vôlei.'}</p>
          <Actions />
        </div>
        <Montage current={current} select={select} />
        <section className="project-index" ref={list} id={section('projects')} tabIndex={-1}>
          <h2>{en ? 'Selected work' : 'Projetos selecionados'}</h2>
          {projects.map((p, i) => (
            <article key={p.id} className={current === i ? 'selected' : ''}
              onFocus={() => select(i)}>
              <div className="inline-film"><Film project={p} priority={false} /></div>
              <h3>
                <Link to={path(p.id)}><small>0{i + 1}</small>{p.name} <Arrow diagonal /></Link>
              </h3>
              <p>{p[lang].summary}</p>
              <strong>{p[lang].role}</strong>
            </article>
          ))}
        </section>
      </div>
      <section className="home-about">
        <Portrait />
        <div>
          <h2>{en ? 'About me' : 'Sobre mim'}</h2>
          <p>{en ? 'I learned to edit video before I learned to code. Today, I still think in sequences, from the first click to the response from the server.'
            : 'Aprendi a editar vídeos antes de programar. Hoje ainda penso em sequências, do primeiro clique à resposta do servidor.'}</p>
          <Link className="text-link" to={about}>{en ? 'My background' : 'Minha trajetória'} <Arrow /></Link>
        </div>
      </section>
    </div>
  )
}
