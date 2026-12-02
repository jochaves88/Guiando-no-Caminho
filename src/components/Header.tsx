import { Sparkles } from 'lucide-react'
import { OFFER_CONFIG } from '../config/offer'

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-[#FAF8F5]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <a href="#" className="group flex items-center gap-2.5 text-left">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-amber-200/80 bg-amber-50 text-amber-700 transition group-hover:bg-amber-100">
            <Sparkles className="h-4 w-4" />
          </span>
          <div className="leading-tight">
            <span className="block text-sm font-bold tracking-tight text-stone-900">
              {OFFER_CONFIG.brandName}
            </span>
            <span className="block text-xs text-stone-500">
              Os 10 Mandamentos • Flashcards
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-7 text-sm font-medium text-stone-600 md:flex">
          <a href="#para-quem" className="transition hover:text-stone-900">
            Para quem é
          </a>
          <a href="#previa" className="transition hover:text-stone-900">
            Os 10 cartões
          </a>
          <a href="#entregaveis" className="transition hover:text-stone-900">
            O que recebe
          </a>
          <a href="#faq" className="transition hover:text-stone-900">
            Dúvidas
          </a>
        </nav>

        <a
          href="#oferta"
          className="inline-flex items-center justify-center rounded-xl bg-stone-900 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-stone-800 sm:text-sm"
        >
          {OFFER_CONFIG.headerCtaLabel}
        </a>
      </div>
    </header>
  )
}
