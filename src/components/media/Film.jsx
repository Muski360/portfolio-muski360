import { useId, useRef } from 'react'
import { Link } from 'react-router-dom'
import { usePage } from '../../hooks/usePage'
import { Arrow } from '../ui/Arrow'

export function Artwork({ project, priority = false }) {
  const src = '/media/' + project.id
  return (
    <div className={'artwork ' + project.id} aria-hidden="true">
      <img className="backdrop" loading={priority ? 'eager' : 'lazy'} src={src + '.webp'} alt=""
        srcSet={project.id === 'autenticai' ? src + '-720.webp 720w, ' + src + '.webp 1280w' : undefined}
        sizes="(max-width: 900px) 90vw, 48vw" fetchPriority={priority ? 'high' : 'low'} />
      <img className="lockup" loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'auto' : 'low'} src={src + '-logo.webp'} alt="" />
    </div>
  )
}

export function Film({ project, preview, children, priority = true }) {
  const { path, en, lang } = usePage()
  const { id, name, duration } = project
  const dialog = useRef(null)
  const video = useRef(null)
  const description = useId()
  const src = '/media/' + id + '.mp4'
  const play = en ? 'Play video' : 'Assistir'
  const more = en ? 'View project' : 'Ver projeto'

  function open(event) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !dialog.current.showModal) return
    event.preventDefault()
    event.currentTarget.focus({ preventScroll: true })
    dialog.current.showModal()
    video.current.src = src
    video.current.play().catch(() => { /* Native controls remain available. */ })
  }

  function stop() {
    const player = video.current
    player.pause()
    player.removeAttribute('src')
    player.load()
  }

  return (
    <div className="film">
      {children || <Artwork project={project} priority={priority} />}
      <div className="film-bar">
        <a className="play" href={src} onClick={open} aria-haspopup="dialog" aria-label={play + ' ' + duration + ' — ' + name}>
          <span className="play-icon">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 3.8q0-1.8 1.7-.9l13 8q1.7 1.1 0 2.2l-13 8q-1.7.9-1.7-.9Z" /></svg>
          </span>
          {play} <span className="duration">{duration}</span>
        </a>
        {preview && <Link className="case-link" to={path(id)} aria-label={more + ' — ' + name}>{more} <Arrow diagonal /></Link>}
      </div>
      <dialog className="player" aria-label={name} ref={dialog} onClose={stop}
        onClick={e => { if (e.target === e.currentTarget) dialog.current.close() }}>
        <div>
          <div className="player-header">
            <strong>{name}</strong>
            <button className="icon-button" onClick={() => dialog.current.close()} aria-label={en ? 'Close video' : 'Fechar vídeo'}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 4 16 16M20 4 4 20" stroke="currentColor" strokeWidth="2"/></svg>
            </button>
          </div>
          <video ref={video} playsInline controls muted preload="none" aria-label={name} aria-describedby={description} />
          <p id={description}>{project[lang].video} <span>{en ? 'Silent video. Interface in Portuguese.' : 'Vídeo sem áudio.'}</span></p>
        </div>
      </dialog>
    </div>
  )
}
