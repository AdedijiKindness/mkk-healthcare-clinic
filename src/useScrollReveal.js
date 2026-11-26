import { useEffect } from 'react'

const AOS_SELECTOR = '[data-aos]'

function setAosTiming(el) {
  const delay = el.getAttribute('data-aos-delay')
  if (delay !== null && delay !== '') {
    el.style.setProperty('--aos-delay', `${Number(delay)}ms`)
  }
  const duration = el.getAttribute('data-aos-duration')
  if (duration) {
    el.style.setProperty('--aos-duration', `${Number(duration)}ms`)
  }
}

export function useScrollReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll(AOS_SELECTOR)
    if (!elements.length) return undefined

    elements.forEach(setAosTiming)

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) {
      elements.forEach((el) => {
        el.classList.add('aos-animate')
      })
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('aos-animate')
          if (entry.target.getAttribute('data-aos-once') !== 'false') {
            observer.unobserve(entry.target)
          }
        })
      },
      {
        root: null,
        rootMargin: '0px 0px -8% 0px',
        threshold: 0.1,
      },
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}