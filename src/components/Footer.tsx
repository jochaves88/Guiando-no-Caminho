import { OFFER_CONFIG } from '../config/offer'

export function Footer() {
  return (
    <footer className="border-t border-stone-200/80 bg-[#FAF8F5] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center text-xs text-stone-500 sm:flex-row sm:px-6 sm:text-left">
        <div>
          <p className="font-semibold text-stone-800">
            {OFFER_CONFIG.brandName} — {OFFER_CONFIG.productName}
          </p>
          <p className="mt-0.5">Material digital em PDF para uso familiar, escolar e ministerial.</p>
        </div>

        <div className="flex items-center gap-5">
          <a href="#para-quem" className="transition hover:text-stone-800">
            Para quem é
          </a>
          <a href="#previa" className="transition hover:text-stone-800">
            Prévia
          </a>
          <a href="#oferta" className="transition hover:text-stone-800">
            Garantir kit
          </a>
        </div>
      </div>
    </footer>
  )
}
