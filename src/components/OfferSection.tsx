import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react'
import { OFFER_CONFIG } from '../config/offer'

export function OfferSection() {
  return (
    <section id="oferta" className="border-t border-stone-200/80 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <div className="rounded-3xl border border-stone-200/80 bg-[#FBF9F5] p-7 sm:p-12">
          <div className="max-w-2xl">
            <h2 className="text-section-heading font-bold text-stone-900">
              {OFFER_CONFIG.offerTitle}
            </h2>
            <p className="mt-3 max-w-[58ch] text-base text-stone-600">
              {OFFER_CONFIG.offerSubtitle}
            </p>
          </div>

          <div className="mt-10 grid items-start gap-10 border-t border-stone-200/80 pt-10 md:grid-cols-12">
            <ul className="space-y-3.5 md:col-span-7">
              {OFFER_CONFIG.includedItems.map((item) => (
                <li key={item} className="flex items-start gap-3 text-base text-stone-700">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-amber-700" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="border-t border-stone-200/80 pt-6 md:col-span-5 md:border-t-0 md:border-l md:pt-0 md:pl-8">
              <p className="text-sm text-stone-600">
                De <span className="tabular-nums line-through">{OFFER_CONFIG.originalPriceLabel}</span>{' '}
                por apenas
              </p>
              <p className="font-display tabular-nums mt-1 text-4xl font-bold tracking-tight text-stone-900 sm:text-5xl">
                {OFFER_CONFIG.priceLabel}
              </p>
              <p className="mt-2 text-sm text-stone-600">{OFFER_CONFIG.immediateAccessLabel}</p>

              <a
                href={OFFER_CONFIG.checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-amber-700 px-6 py-4 text-base font-semibold text-white shadow-sm transition-transform duration-150 ease-out hover:-translate-y-0.5 hover:bg-amber-800"
              >
                {OFFER_CONFIG.ctaLabel}
                <ArrowRight className="h-4 w-4" />
              </a>

              <p className="mt-3 text-sm text-stone-600">
                Checkout seguro na Kiwify com envio automático no e-mail.
              </p>
            </div>
          </div>

          <div className="mt-10 flex items-start gap-4 border-t border-stone-200/80 pt-8">
            <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-sky-800" />
            <div>
              <h3 className="text-base font-bold text-stone-900">{OFFER_CONFIG.guaranteeTitle}</h3>
              <p className="mt-1 max-w-[62ch] text-base leading-relaxed text-stone-600">
                {OFFER_CONFIG.guaranteeDescription}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
