import { useCallback, useEffect, useRef, useState } from 'react'
import { useMotion } from './useMotion'

export function useVideoPlayback(src, suspended = false) {
  const { paused: motionPaused } = useMotion()
  const paused = motionPaused || suspended
  const videoRef = useRef(null)
  const frameRef = useRef(null)
  const playback = useRef({ manual: false, attempt: 0 })
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const [playing, setPlaying] = useState(false)

  const stop = useCallback(() => {
    playback.current.attempt += 1
    videoRef.current?.pause()
  }, [])

  const play = useCallback(() => {
    const video = videoRef.current
    if (!video || !src) return
    if (!video.getAttribute('src')) video.src = src
    const attempt = ++playback.current.attempt
    video.play()?.catch((error) => {
      // A pause or unmount can abort an earlier play request.
      if (attempt === playback.current.attempt && error.name !== 'AbortError')
        setPlaying(false)
    })
  }, [src])

  useEffect(() => {
    const video = videoRef.current
    if (!video || failed) return
    let visible = false
    const sync = () => {
      if (!visible || paused || playback.current.manual || document.hidden)
        stop()
      else play()
    }
    const observer =
      typeof IntersectionObserver === 'undefined'
        ? null
        : new IntersectionObserver(
            ([entry]) => {
              visible = entry.isIntersecting
              sync()
            },
            { threshold: 0.08 },
          )
    observer?.observe(frameRef.current)
    document.addEventListener('visibilitychange', sync)
    return () => {
      observer?.disconnect()
      document.removeEventListener('visibilitychange', sync)
      stop()
    }
  }, [paused, failed, play, stop])

  const resume = () => {
    if (paused || failed) return
    playback.current.manual = false
    // Keep play inside the user gesture; no effect cleanup interrupts it.
    play()
  }

  const pause = () => {
    playback.current.manual = true
    stop()
  }

  return {
    videoRef,
    frameRef,
    paused,
    ready,
    failed,
    playing,
    resume,
    pause,
    events: {
      onPlaying: () => {
        setReady(true)
        setPlaying(true)
      },
      onPause: () => setPlaying(false),
      onLoadedData: () => setReady(true),
      onError: () => setFailed(true),
    },
  }
}
