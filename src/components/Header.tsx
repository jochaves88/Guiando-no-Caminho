import { useEffect, useState } from 'react'
import { OFFER_CONFIG } from '../config/offer'

export function Header() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ease-out ${
        scrolled
          ? 'border-b border-stone-200/80 bg-[#FBF9F5]/92 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <a
          href="#"
          className="font-display text-lg font-bold tracking-tight text-stone-900 sm:text-xl"
        >
          {OFFER_CONFIG.brandName}
        </a>

        <nav className="hidden items-center gap-7 text-sm font-medium text-stone-700 md:flex">
          <a href="#amostra" className="transition-colors duration-150 hover:text-stone-950">
            Amostra do kit
          </a>
          <a href="#beneficios" className="transition-colors duration-150 hover:text-stone-950">
            Para quem é
          </a>
          <a href="#faq" className="transition-colors duration-150 hover:text-stone-950">
            Dúvidas
          </a>
        </nav>

        <a
          href="#oferta"
          className="inline-flex items-center justify-center rounded-full bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white transition-transform duration-150 ease-out hover:-translate-y-0.5 hover:bg-stone-800"
        >
          {OFFER_CONFIG.headerCtaLabel}
        </a>
      </div>
    </header>
  )
}
