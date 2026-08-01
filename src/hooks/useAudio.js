import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Controls the ambient soundtrack.
 * Drop a file at public/audio/piano.mp3 (see README) — the site works
 * gracefully with silence if no file is present.
 */
export function useAudio(src = 'audio/piano.mp3') {
  const audioRef = useRef(null)
  const [muted, setMuted] = useState(() => {
    try {
      return localStorage.getItem('museum-audio-muted') === 'true'
    } catch {
      return false
    }
  })
  const [ready, setReady] = useState(false)
  const [hasStarted, setHasStarted] = useState(false)

  useEffect(() => {
    const audio = new Audio(import.meta.env.BASE_URL + src)
    audio.loop = true
    audio.volume = 0.32
    audio.preload = 'auto'
    audio.addEventListener('canplaythrough', () => setReady(true))
    audio.addEventListener('error', () => setReady(false))
    audioRef.current = audio
    return () => {
      audio.pause()
      audioRef.current = null
    }
  }, [src])

  useEffect(() => {
    try {
      localStorage.setItem('museum-audio-muted', String(muted))
    } catch {
      /* ignore */
    }
    if (audioRef.current) audioRef.current.muted = muted
  }, [muted])

  const start = useCallback(() => {
    if (!audioRef.current || hasStarted) return
    audioRef.current
      .play()
      .then(() => setHasStarted(true))
      .catch(() => {
        /* autoplay may be blocked until a user gesture; toggle button still works */
      })
  }, [hasStarted])

  const toggle = useCallback(() => {
    setMuted((m) => !m)
    if (audioRef.current && audioRef.current.paused && !hasStarted) {
      start()
    }
  }, [hasStarted, start])

  return { muted, toggle, start, ready }
}
