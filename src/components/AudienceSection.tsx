import { BookHeart, Home, Users } from 'lucide-react'
import { AUDIENCE_CARDS } from '../data/landing'

const ICONS = {
  pais: Home,
  ministerio: Users,
  educadores: BookHeart,
} as const

export function AudienceSection() {
  return (
    <section id="para-quem" className="border-t border-stone-200/80 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex rounded-full border border-amber-200/80 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800">
            Para quem este kit foi criado
          </span>
          <h2 className="mt-4 text-2xl font-extrabold text-stone-900 sm:text-4xl">
            Pensado para quem ensina a Palavra no dia a dia das crianças
          </h2>
          <p className="mt-3 text-base text-stone-600">
            Sem linguagem difícil ou aulas longas: cartões visuais que abrem espaço para o diálogo
            e ajudam os pequenos a lembrar cada mandamento.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {AUDIENCE_CARDS.map((item) => {
            const Icon = ICONS[item.id as keyof typeof ICONS] ?? Home
            const iconStyle =
              item.accent === 'sky'
                ? 'border-sky-200/80 bg-sky-50 text-sky-700'
                : 'border-amber-200/80 bg-amber-50 text-amber-700'

            return (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-3xl border border-stone-200/80 bg-[#FAF8F5]/70 p-7 transition hover:-translate-y-0.5 hover:bg-white hover:shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl border ${iconStyle}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="rounded-full border border-stone-200/80 bg-white px-3 py-1 text-xs font-semibold text-stone-600">
                      {item.tag}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-stone-900">{item.role}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-stone-600">
                    {item.description}
                  </p>
                </div>

                <ul className="mt-6 space-y-2 border-t border-stone-200/70 pt-4 text-xs font-medium text-stone-700">
                  {item.highlights.map((point) => (
                    <li key={point} className="flex items-center gap-2">
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          item.accent === 'sky' ? 'bg-sky-600' : 'bg-amber-600'
                        }`}
                      />
                      {point}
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
