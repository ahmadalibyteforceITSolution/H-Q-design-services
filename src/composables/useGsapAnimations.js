import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const HERO_SELECTORS = [
  '.gsap-hero-tag',
  '.gsap-hero-title1',
  '.gsap-hero-title2',
  '.gsap-hero-desc',
  '.gsap-hero-ctas'
]

/**
 * Staggers hero typography and action buttons with quiet-luxury easing.
 */
export function animateHeroEntrance(rootEl = document) {
  if (typeof window === 'undefined') return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const targets = HERO_SELECTORS.flatMap((sel) => Array.from(rootEl.querySelectorAll(sel)))
  if (!targets.length) return

  gsap.fromTo(
    targets,
    { y: 30, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.85,
      stagger: 0.09,
      ease: 'power3.out',
      overwrite: 'auto',
      clearProps: 'transform,opacity'
    }
  )
}

function batchReveal(elements, { y = 34, duration = 0.8, stagger = 0.08, start = 'top 90%' } = {}) {
  const belowFold = elements.filter((el) => el.getBoundingClientRect().top >= window.innerHeight * 0.92)
  if (!belowFold.length) return

  gsap.set(belowFold, { y, opacity: 0 })
  ScrollTrigger.batch(belowFold, {
    start,
    once: true,
    onEnter: (batch) => {
      gsap.to(batch, {
        y: 0,
        opacity: 1,
        duration,
        stagger,
        ease: 'power3.out',
        overwrite: 'auto',
        clearProps: 'transform,opacity'
      })
    }
  })
}

/**
 * Initializes site-wide GSAP + ScrollTrigger reveals for hero, cards, and section headings.
 * Returns a cleanup callback that reverts the GSAP context.
 */
export function initSiteGsapAnimations() {
  if (typeof window === 'undefined') return () => {}
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}

  let refreshTimer = null
  const ctx = gsap.context(() => {
    animateHeroEntrance()

    const serviceCards = Array.from(document.querySelectorAll('.gsap-service-card'))
    if (serviceCards.length) {
      batchReveal(serviceCards, { y: 38, duration: 0.85, stagger: 0.1, start: 'top 88%' })
    }

    const workflowSteps = Array.from(document.querySelectorAll('.gsap-workflow-step'))
    if (workflowSteps.length) {
      batchReveal(workflowSteps, { y: 38, duration: 0.85, stagger: 0.1, start: 'top 88%' })
    }

    const portfolioCards = Array.from(document.querySelectorAll('.sa-portfolio-card'))
    if (portfolioCards.length) {
      batchReveal(portfolioCards, { y: 34, duration: 0.85, stagger: 0.08, start: 'top 90%' })
    }

    const otherCards = Array.from(document.querySelectorAll('main .tecture-card')).filter(
      (el) => !el.classList.contains('gsap-service-card') && !el.classList.contains('gsap-workflow-step')
    )
    if (otherCards.length) {
      batchReveal(otherCards, { y: 34, duration: 0.8, stagger: 0.08, start: 'top 90%' })
    }

    const headings = Array.from(document.querySelectorAll('main section h2'))
    if (headings.length) {
      batchReveal(headings, { y: 26, duration: 0.8, stagger: 0.06, start: 'top 90%' })
    }
  })

  refreshTimer = setTimeout(() => {
    ScrollTrigger.refresh()
  }, 300)

  return () => {
    if (refreshTimer) clearTimeout(refreshTimer)
    ctx.revert()
  }
}
