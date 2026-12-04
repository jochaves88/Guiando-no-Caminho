import { useState } from 'react'

type PrintFormat = 'a6' | 'a5'

const FORMAT_DETAILS: Record<
  PrintFormat,
  {
    label: string
    layoutTitle: string
    layoutDescription: string
    gridClass: string
    slots: number
  }
> = {
  a6: {
    label: 'Formato A6 (4 por folha A4)',
    layoutTitle: '4 cartões por folha A4 para uso portátil',
    layoutDescription:
      'Tamanho compacto de mão, pensado para recortar, plastificar e prender com argola em devocionais na família ou revisões rápidas.',
    gridClass: 'grid-cols-2 grid-rows-2',
    slots: 4,
  },
  a5: {
    label: 'Formato A5 (2 por folha A4)',
    layoutTitle: '2 cartões por folha A4 para sala de aula',
    layoutDescription:
      'Formato ampliado com ótima visibilidade à distância, ideal para segurar em rodas de conversa, aulas do ministério infantil e murais.',
    gridClass: 'grid-cols-2 grid-rows-1',
    slots: 2,
  },
}

export function SamplePreview() {
  const [format, setFormat] = useState<PrintFormat>('a6')
  const activeFormat = FORMAT_DETAILS[format]

  return (
    <section id="amostra" className="border-t border-stone-200/80 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="text-section-heading font-bold text-stone-900">
            Conheça a capa e um cartão de exemplo antes de imprimir
          </h2>
          <p className="mt-4 max-w-[60ch] text-base text-stone-600">
            Esta vitrine mostra apenas a capa e o 5º mandamento como amostra visual. O kit completo
            entrega todos os 10 mandamentos e a capa diagramados em PDF A4 para imprimir em casa ou
            na gráfica.
          </p>
        </div>

        {/* Cover + 5th Commandment Sample */}
        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Cover showcase */}
          <figure className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-stone-200/80 bg-[#FBF9F5] shadow-sm">
              <img
                src="/images/capa-vitrine.jpg"
                alt="Capa ilustrada em aquarela: Os 10 Mandamentos Flashcards"
                className="aspect-[3/4] w-full object-cover"
              />
              {/* Clean editorial title aligned inside the blank scroll */}
              <div className="pointer-events-none absolute inset-x-0 top-[18%] flex flex-col items-center px-10 text-center sm:top-[19%]">
                <span className="font-display text-xl leading-tight font-bold text-amber-950 sm:text-2xl">
                  Os 10 Mandamentos
                </span>
                <span className="mt-1 text-sm font-semibold tracking-wide text-amber-900">
                  Flashcards
                </span>
              </div>
            </div>
            <figcaption className="mt-4">
              <h3 className="text-base font-bold text-stone-900">
                Capa temática do baralho infantil
              </h3>
              <p className="mt-1 max-w-[50ch] text-sm text-stone-600">
                Acompanha o conjunto para abrir o kit em pastas, argolas ou no mural da salinha.
              </p>
            </figcaption>
          </figure>

          {/* 5th Commandment sample + A4 format preview */}
          <div className="flex flex-col gap-8 lg:col-span-7">
            <article className="grid gap-6 border-t border-stone-200/80 pt-8 sm:grid-cols-12 sm:items-center lg:border-t-0 lg:pt-0">
              <div className="overflow-hidden rounded-3xl border border-stone-200/80 bg-[#FBF9F5] shadow-sm sm:col-span-6">
                <img
                  src="/images/mandamento-5-vitrine.jpg"
                  alt="Ilustração em aquarela do 5º Mandamento: família reunida de mãos dadas"
                  className="aspect-[3/4] w-full object-cover"
                />
              </div>

              <div className="sm:col-span-6">
                <p className="text-sm font-semibold text-sky-800">
                  Amostra do 5º mandamento · Êxodo 20:12
                </p>
                <h3 className="font-display mt-2 text-2xl leading-snug font-bold text-stone-900">
                  Respeite e honre seus pais
                </h3>
                <p className="mt-3 text-base leading-relaxed text-stone-600">
                  Linguagem acessível para as crianças entenderem o valor de ouvir, respeitar e
                  cuidar com amor de quem Deus colocou para guiá-las.
                </p>
                <p className="mt-4 border-t border-stone-200/80 pt-4 text-sm text-stone-600">
                  No PDF completo, os 10 cartões seguem a mesma paleta suave de céu, nuvens e
                  ilustrações acolhedoras.
                </p>
              </div>
            </article>

            {/* Connected segmented control for A6 vs A5 print layout */}
            <div className="border-t border-stone-200/80 pt-8">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <h3 className="text-base font-bold text-stone-900">
                  Escolha como deseja imprimir na folha A4
                </h3>

                <div
                  role="radiogroup"
                  aria-label="Formato de impressão A4"
                  className="inline-flex rounded-full border border-stone-200 bg-[#FBF9F5] p-1"
                >
                  {(['a6', 'a5'] as const).map((key) => {
                    const active = format === key
                    return (
                      <button
                        key={key}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => setFormat(key)}
                        className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors duration-150 ${
                          active
                            ? 'bg-stone-900 text-white'
                            : 'text-stone-700 hover:text-stone-950'
                        }`}
                      >
                        {key.toUpperCase()}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="mt-6 grid items-center gap-6 sm:grid-cols-12">
                <div
                  aria-hidden="true"
                  className={`grid aspect-[4/3] gap-2.5 rounded-2xl border border-stone-200/80 bg-[#FBF9F5] p-3.5 sm:col-span-5 ${activeFormat.gridClass}`}
                >
                  {Array.from({ length: activeFormat.slots }).map((_, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-center rounded-xl border border-dashed border-amber-400/70 bg-white text-sm font-semibold text-stone-600"
                    >
                      Cartão {format.toUpperCase()}
                    </div>
                  ))}
                </div>

                <div className="sm:col-span-7">
                  <p className="text-base font-bold text-stone-900">{activeFormat.layoutTitle}</p>
                  <p className="mt-2 text-base leading-relaxed text-stone-600">
                    {activeFormat.layoutDescription}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
