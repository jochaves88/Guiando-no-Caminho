import { BookMarked, Check, FileText, Layers } from 'lucide-react'
import { OFFER_CONFIG } from '../config/offer'

const DELIVERABLE_ICONS = {
  'pdf-a6': Layers,
  'pdf-a5': FileText,
  'guia-impressao': BookMarked,
} as const

export function DeliverablesSection() {
  return (
    <section id="entregaveis" className="border-t border-stone-200/80 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex rounded-full border border-amber-200/80 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800">
            O que você recebe no download
          </span>
          <h2 className="mt-4 text-2xl font-extrabold text-stone-900 sm:text-4xl">
            Arquivos organizados para imprimir sem dor de cabeça
          </h2>
          <p className="mt-3 text-base text-stone-600">
            Dois tamanhos pensados para diferentes momentos de ensino, além de um guia prático
            para deixar o acabamento bonito e durável.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {OFFER_CONFIG.deliverables.map((item, idx) => {
            const Icon = DELIVERABLE_ICONS[item.id as keyof typeof DELIVERABLE_ICONS] ?? FileText
            const isMiddle = idx === 1

            return (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-3xl border border-stone-200/80 bg-[#FAF8F5]/70 p-7 transition hover:-translate-y-0.5 hover:bg-white hover:shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl border ${
                        isMiddle
                          ? 'border-sky-200/80 bg-sky-50 text-sky-700'
                          : 'border-amber-200/80 bg-amber-50 text-amber-700'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="rounded-full border border-stone-200/80 bg-white px-3 py-1 text-xs font-semibold text-stone-600">
                      {item.badge}
                    </span>
                  </div>

                  <p className="mt-5 text-xs font-bold tracking-wide text-sky-700 uppercase">
                    {item.format}
                  </p>
                  <h3 className="mt-1.5 text-lg font-bold text-stone-900">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-stone-600">
                    {item.description}
                  </p>
                </div>

                <ul className="mt-6 space-y-2 border-t border-stone-200/70 pt-4">
                  {item.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-center gap-2 text-xs font-medium text-stone-700"
                    >
                      <Check className="h-4 w-4 shrink-0 text-amber-600" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
