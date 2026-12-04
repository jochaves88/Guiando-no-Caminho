import { ArrowRight } from 'lucide-react'
import { OFFER_CONFIG } from '../config/offer'

export function Hero() {
  return (
    <section className="relative flex min-h-[86svh] items-center overflow-hidden pt-24 pb-16 sm:min-h-[90svh] sm:pt-28 sm:pb-24">
      {/* Full-bleed watercolor showcase background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <img
          src="/images/hero-vitrine.jpg"
          alt=""
          className="h-full w-full object-cover object-right-bottom"
        />
        {/* Sunlit cream/sky wash on left & top for crisp AA text legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#FBF9F5]/95 via-[#FBF9F5]/80 to-[#FBF9F5]/15 sm:via-[#FBF9F5]/65 sm:to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#FBF9F5] to-transparent" />
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <h1 className="font-display text-[clamp(2.5rem,5.8vw,4.6rem)] leading-[1.02] font-bold tracking-[-0.03em] text-stone-900">
            Os 10 Mandamentos em flashcards leves para ensinar crianças.
          </h1>

          <p className="mt-6 max-w-[54ch] text-base leading-relaxed text-stone-700 sm:text-lg">
            Material ilustrado em PDF pronto para imprimir em A6 e A5, feito para pais, educadores
            e professores de ministério infantil.
          </p>

          <div className="mt-8">
            <a
              href="#oferta"
              className="inline-flex items-center gap-2.5 rounded-full bg-amber-700 px-7 py-4 text-base font-semibold text-white shadow-sm transition-transform duration-150 ease-out hover:-translate-y-0.5 hover:bg-amber-800"
            >
              {OFFER_CONFIG.ctaLabel}
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
