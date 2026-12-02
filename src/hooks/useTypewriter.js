import { useState, useEffect, useRef } from 'react'

/**
 * Cycles through `words`, typing each one character by character,
 * pausing, then deleting before moving to the next.
 */
export default function useTypewriter(words, {
  typeSpeed   = 80,
  deleteSpeed = 45,
  pauseAfter  = 1800,
  pauseBefore = 400,
} = {}) {
  const [displayed, setDisplayed] = useState('')
  const [phase, setPhase]         = useState('typing')   // typing | pausing | deleting | waiting
  const [wordIndex, setWordIndex] = useState(0)
  const timeout = useRef(null)

  useEffect(() => {
    const word = words[wordIndex % words.length]

    if (phase === 'typing') {
      if (displayed.length < word.length) {
        timeout.current = setTimeout(() => {
          setDisplayed(word.slice(0, displayed.length + 1))
        }, typeSpeed)
      } else {
        timeout.current = setTimeout(() => setPhase('pausing'), pauseAfter)
      }
    }

    if (phase === 'pausing') {
      timeout.current = setTimeout(() => setPhase('deleting'), 0)
    }

    if (phase === 'deleting') {
      if (displayed.length > 0) {
        timeout.current = setTimeout(() => {
          setDisplayed(d => d.slice(0, -1))
        }, deleteSpeed)
      } else {
        setPhase('waiting')
      }
    }

    if (phase === 'waiting') {
      timeout.current = setTimeout(() => {
        setWordIndex(i => (i + 1) % words.length)
        setPhase('typing')
      }, pauseBefore)
    }

    return () => clearTimeout(timeout.current)
  }, [displayed, phase, wordIndex, words, typeSpeed, deleteSpeed, pauseAfter, pauseBefore])

  return { displayed, isTyping: phase === 'typing' }
}
