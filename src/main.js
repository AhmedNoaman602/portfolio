const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

const root = document.documentElement
const systemDark = window.matchMedia('(prefers-color-scheme: dark)')
const toggles = document.querySelectorAll('[data-theme-toggle]')

const currentTheme = () => root.dataset.theme || (systemDark.matches ? 'dark' : 'light')

function syncToggles() {
  const next = currentTheme() === 'dark' ? 'light' : 'dark'
  toggles.forEach((btn) => btn.setAttribute('aria-label', `Switch to ${next} mode`))
}

toggles.forEach((btn) =>
  btn.addEventListener('click', () => {
    const next = currentTheme() === 'dark' ? 'light' : 'dark'
    root.dataset.theme = next
    try {
      localStorage.setItem('theme', next)
    } catch {}
    syncToggles()
  }),
)

systemDark.addEventListener('change', syncToggles)
syncToggles()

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
