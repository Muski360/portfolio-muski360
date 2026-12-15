import { useVideoPlayback } from '../../hooks/useVideoPlayback'

export function Film({ name, src, poster, alt, suspended }) {
  const { videoRef, frameRef, paused, ready, failed, playing, resume, pause, events } =
    useVideoPlayback(src, suspended)

  return (
    <div className="film" ref={frameRef}>
      <img src={poster} alt={alt} width="1280" height="720" loading="lazy" />
      {src && !failed && (
        <>
          <video
            ref={videoRef}
            className={ready ? 'is-ready' : ''}
            poster={poster}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
            {...events}
          />
          <button
            className="film-pause"
            type="button"
            disabled={paused}
            onClick={playing ? pause : resume}
            aria-label={
              paused
                ? `Reproduzir prévia de ${name} — movimento pausado`
                : `${playing ? 'Pausar' : 'Reproduzir'} prévia de ${name}`
            }
          >
            {playing && !paused ? 'Ⅱ' : '▶'}
            <span>{playing && !paused ? 'PAUSAR' : 'REPRODUZIR'}</span>
          </button>
        </>
      )}
    </div>
  )
}
