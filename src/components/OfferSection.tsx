import { ArrowRight, CheckCircle2, ShieldCheck, Zap } from 'lucide-react'
import { OFFER_CONFIG } from '../config/offer'

export function OfferSection() {
  return (
    <section id="oferta" className="border-t border-stone-200/80 bg-[#FAF8F5] py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="rounded-3xl border border-stone-200/80 bg-white p-7 shadow-sm sm:p-11">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200/80 bg-amber-50 px-3.5 py-1 text-xs font-semibold text-amber-800">
              <Zap className="h-3.5 w-3.5" />
              {OFFER_CONFIG.immediateAccessLabel}
            </span>

            <h2 className="mt-4 text-2xl font-extrabold text-stone-900 sm:text-4xl">
              {OFFER_CONFIG.offerTitle}
            </h2>
            <p className="mt-3 text-base text-stone-600">{OFFER_CONFIG.offerSubtitle}</p>
          </div>

          <div className="mt-9 grid items-center gap-8 border-t border-stone-200/80 pt-9 md:grid-cols-12">
            <ul className="space-y-3.5 md:col-span-7">
              {OFFER_CONFIG.includedItems.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-stone-700">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="rounded-2xl border border-stone-200/80 bg-[#FAF8F5] p-6 text-center md:col-span-5">
              <p className="text-xs font-medium text-stone-500">
                De <span className="line-through">{OFFER_CONFIG.originalPriceLabel}</span> por apenas
              </p>
              <p className="mt-1 text-4xl font-extrabold tracking-tight text-stone-900 sm:text-5xl">
                {OFFER_CONFIG.priceLabel}
              </p>
              <p className="mt-2 text-xs text-stone-600">{OFFER_CONFIG.paymentNote}</p>

              <a
                href={OFFER_CONFIG.checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-amber-600 px-6 py-4 text-sm font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-amber-700 sm:text-base"
              >
                {OFFER_CONFIG.ctaLabel}
                <ArrowRight className="h-4 w-4" />
              </a>

              <p className="mt-3 text-[11px] text-stone-500">
                Checkout seguro via Kiwify • Cartão, Pix ou Boleto
              </p>
            </div>
          </div>

          {/* Guarantee block */}
          <div className="mt-9 flex flex-col items-start gap-4 rounded-2xl border border-sky-200/70 bg-sky-50/70 p-5 sm:flex-row sm:items-center sm:p-6">
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-sky-200 bg-white text-sky-700">
              <ShieldCheck className="h-6 w-6" />
            </span>
            <div>
              <h3 className="text-base font-bold text-stone-900">{OFFER_CONFIG.guaranteeTitle}</h3>
              <p className="mt-1 text-sm leading-relaxed text-stone-600">
                {OFFER_CONFIG.guaranteeDescription}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
