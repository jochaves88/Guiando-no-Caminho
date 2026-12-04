import { OFFER_CONFIG } from '../config/offer'

export function Footer() {
  return (
    <footer className="border-t border-stone-200/80 bg-white py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 text-sm text-stone-600 sm:flex-row sm:items-center sm:px-8">
        <div>
          <p className="font-display font-bold text-stone-900">{OFFER_CONFIG.brandName}</p>
          <p className="mt-0.5">Os 10 Mandamentos em Flashcards Infantis (PDF A6 e A5).</p>
        </div>

        <div className="flex items-center gap-6">
          <a href="#amostra" className="transition-colors duration-150 hover:text-stone-950">
            Amostra do kit
          </a>
          <a href="#beneficios" className="transition-colors duration-150 hover:text-stone-950">
            Para quem é
          </a>
          <a href="#oferta" className="transition-colors duration-150 hover:text-stone-950">
            Garantir kit
          </a>
        </div>
      </div>
    </footer>
  )
}
