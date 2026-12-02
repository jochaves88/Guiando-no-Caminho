import { useState } from 'react'
import { BookOpen, ChevronLeft, ChevronRight } from 'lucide-react'
import { COMMANDMENTS } from '../data/commandments'
import { FlashcardVisual } from './FlashcardVisual'

export function CommandmentsPreview() {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const activeCard = COMMANDMENTS[selectedIndex]

  const goPrev = () => {
    setSelectedIndex((prev) => (prev === 0 ? COMMANDMENTS.length - 1 : prev - 1))
  }

  const goNext = () => {
    setSelectedIndex((prev) => (prev === COMMANDMENTS.length - 1 ? 0 : prev + 1))
  }

  return (
    <section id="previa" className="border-t border-stone-200/80 bg-[#FAF8F5] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex rounded-full border border-sky-200/80 bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-800">
            Prévia interativa dos 10 cartões
          </span>
          <h2 className="mt-4 text-2xl font-extrabold text-stone-900 sm:text-4xl">
            Veja como cada mandamento é apresentado às crianças
          </h2>
          <p className="mt-3 text-base text-stone-600">
            Clique em qualquer cartão abaixo para visualizar o número, o título em linguagem
            infantil e a referência bíblica de Êxodo 20.
          </p>
        </div>

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-12">
          {/* Active Flashcard Spotlight */}
          <div className="rounded-3xl border border-stone-200/80 bg-white p-6 shadow-sm sm:p-8 lg:col-span-5">
            <div className="mb-5 flex items-center justify-between gap-2">
              <span className="text-xs font-semibold tracking-wide text-stone-500 uppercase">
                Cartão {String(activeCard.number).padStart(2, '0')} de 10
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Mandamento anterior"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-stone-200/80 bg-[#FAF8F5] text-stone-700 transition hover:bg-stone-100"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Próximo mandamento"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-stone-200/80 bg-[#FAF8F5] text-stone-700 transition hover:bg-stone-100"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <FlashcardVisual
              key={activeCard.number}
              src={activeCard.imagePath}
              alt={`Flashcard ${activeCard.number}: ${activeCard.title}`}
              title={activeCard.title}
              subtitle={activeCard.kidSummary}
              reference={activeCard.reference}
              cardNumber={activeCard.number}
              accent={activeCard.accent}
              className="mx-auto aspect-[1131/1600] max-w-xs"
            />

            <div className="mt-6 rounded-2xl border border-stone-200/80 bg-[#FAF8F5] p-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-bold text-stone-900">
                  {activeCard.number}. {activeCard.title}
                </h3>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-stone-200/80 bg-white px-2.5 py-0.5 text-xs font-semibold text-sky-800">
                  <BookOpen className="h-3 w-3" />
                  {activeCard.reference}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                {activeCard.kidSummary}
              </p>
            </div>
          </div>

          {/* 10 Commandments Interactive Grid */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
            {COMMANDMENTS.map((card, index) => {
              const isSelected = index === selectedIndex
              const badgeColor =
                card.accent === 'sky'
                  ? 'bg-sky-100 text-sky-800 border-sky-200/80'
                  : 'bg-amber-100 text-amber-800 border-amber-200/80'

              return (
                <button
                  key={card.number}
                  type="button"
                  onClick={() => setSelectedIndex(index)}
                  aria-pressed={isSelected}
                  className={`group flex items-start gap-3.5 rounded-2xl border p-4 text-left transition ${
                    isSelected
                      ? 'border-amber-500 bg-white shadow-sm ring-2 ring-amber-500/20'
                      : 'border-stone-200/80 bg-white/80 hover:-translate-y-0.5 hover:border-stone-300 hover:bg-white'
                  }`}
                >
                  <span
                    className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border text-xs font-bold ${badgeColor}`}
                  >
                    {String(card.number).padStart(2, '0')}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-sm font-bold text-stone-900">
                        {card.title}
                      </span>
                    </div>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-stone-600">
                      {card.kidSummary}
                    </p>
                    <span className="mt-2 inline-block text-[11px] font-semibold text-stone-500">
                      {card.reference}
                    </span>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
