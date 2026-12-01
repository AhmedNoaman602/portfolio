const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

function countUp(el) {
  const target = Number(el.dataset.count)
  if (reduceMotion || !target) return

  const duration = 1200
  const start = performance.now()

  const tick = (now) => {
    const progress = Math.min((now - start) / duration, 1)
    const eased = 1 - Math.pow(1 - progress, 3)
    el.textContent = Math.round(target * eased)
    if (progress < 1) requestAnimationFrame(tick)
  }

  el.textContent = '0'
  requestAnimationFrame(tick)
}

const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      entry.target.classList.add('is-visible')
      entry.target.querySelectorAll('[data-count]').forEach(countUp)
      observer.unobserve(entry.target)
    }
  },
  { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
)

document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el))
