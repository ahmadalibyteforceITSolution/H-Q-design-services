import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

let lenisInstance = null

const HERO_SELECTORS = [
  '.gsap-hero-tag',
  '.gsap-hero-title1',
  '.gsap-hero-title2',
  '.gsap-hero-desc',
  '.gsap-hero-ctas'
]

/**
 * Initializes Lenis smooth inertial scrolling synced with GSAP ScrollTrigger.
 * Returns a cleanup callback that disconnects ticker and destroys Lenis.
 */
export function initSmoothScroll() {
  if (typeof window === 'undefined') return () => {}
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}
  if (window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 1024) return () => {}
  if (lenisInstance) return () => {}

  const lenis = new Lenis({
    duration: 1.25,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 0.9,
    touchMultiplier: 1.5
  })

  lenisInstance = lenis
  lenis.on('scroll', ScrollTrigger.update)

  const tick = (time) => {
    lenis.raf(time * 1000)
  }
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)

  return () => {
    gsap.ticker.remove(tick)
    lenis.destroy()
    if (lenisInstance === lenis) {
      lenisInstance = null
    }
  }
}

/**
 * Resets smooth scroll position to top cleanly on route navigation.
 */
export function scrollToTopSmooth() {
  if (lenisInstance) {
    lenisInstance.scrollTo(0, { immediate: true })
  }
}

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
    { y: 28, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.9,
      stagger: 0.09,
      ease: 'power3.out',
      force3D: true,
      overwrite: 'auto',
      clearProps: 'transform,opacity'
    }
  )
}

function batchReveal(elements, { y = 28, duration = 1.0, stagger = 0.08, start = 'top 90%' } = {}) {
  const belowFold = elements.filter((el) => el.getBoundingClientRect().top >= window.innerHeight * 0.92)
  if (!belowFold.length) return

  gsap.set(belowFold, { y, opacity: 0, force3D: true })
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
        force3D: true,
        overwrite: 'auto',
        clearProps: 'transform,opacity'
      })
    }
  })
}

function batchImageZoom(images) {
  const belowFold = images.filter((img) => img.getBoundingClientRect().top >= window.innerHeight * 0.92)
  if (!belowFold.length) return

  gsap.set(belowFold, { scale: 1.06, force3D: true })
  ScrollTrigger.batch(belowFold, {
    start: 'top 92%',
    once: true,
    onEnter: (batch) => {
      gsap.to(batch, {
        scale: 1,
        duration: 1.2,
        stagger: 0.08,
        ease: 'power2.out',
        force3D: true,
        overwrite: 'auto',
        clearProps: 'transform'
      })
    }
  })
}

/**
 * Initializes site-wide GSAP + ScrollTrigger reveals for hero, cards, images, and headings.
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
      batchReveal(serviceCards, { y: 32, duration: 1.0, stagger: 0.1, start: 'top 88%' })
    }

    const workflowSteps = Array.from(document.querySelectorAll('.gsap-workflow-step'))
    if (workflowSteps.length) {
      batchReveal(workflowSteps, { y: 32, duration: 1.0, stagger: 0.1, start: 'top 88%' })
    }

    const portfolioCards = Array.from(document.querySelectorAll('.sa-portfolio-card'))
    if (portfolioCards.length) {
      batchReveal(portfolioCards, { y: 28, duration: 1.0, stagger: 0.08, start: 'top 90%' })
    }

    const portfolioImages = Array.from(document.querySelectorAll('.sa-portfolio-card img'))
    if (portfolioImages.length) {
      batchImageZoom(portfolioImages)
    }

    const otherCards = Array.from(document.querySelectorAll('main .tecture-card')).filter(
      (el) => !el.classList.contains('gsap-service-card') && !el.classList.contains('gsap-workflow-step')
    )
    if (otherCards.length) {
      batchReveal(otherCards, { y: 28, duration: 0.95, stagger: 0.08, start: 'top 90%' })
    }

    const headings = Array.from(document.querySelectorAll('main section h2'))
    if (headings.length) {
      batchReveal(headings, { y: 24, duration: 0.9, stagger: 0.06, start: 'top 90%' })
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
