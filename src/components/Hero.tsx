import { ArrowRight, CheckCircle2, Eye, Printer } from 'lucide-react'
import { OFFER_CONFIG } from '../config/offer'
import { COMMANDMENTS, COVER_IMAGE_PATH } from '../data/commandments'
import { FlashcardVisual } from './FlashcardVisual'

export function Hero() {
  const previewCards = COMMANDMENTS.slice(0, 2)

  return (
    <section className="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-200/80 bg-sky-50/90 px-3.5 py-1.5 text-xs font-semibold text-sky-800">
            <span className="h-1.5 w-1.5 rounded-full bg-sky-600" />
            {OFFER_CONFIG.audienceBadge}
          </div>

          <h1 className="mt-5 text-3xl leading-[1.12] font-extrabold tracking-tight text-stone-900 sm:text-5xl">
            Ensine os 10 Mandamentos às crianças de forma{' '}
            <span className="font-display text-amber-700">visual, leve e memorável</span>.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-stone-600 sm:text-lg">
            Um kit completo de flashcards ilustrados em <strong>PDF pronto para imprimir</strong>{' '}
            nos formatos <strong>A6 e A5</strong>, criado para transformar devocionais em casa e
            aulas do ministério infantil em conversas que ficam no coração.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#oferta"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-amber-600 px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-amber-700 sm:text-base"
            >
              {OFFER_CONFIG.ctaLabel}
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href="#previa"
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-stone-200/80 bg-white px-5 py-3.5 text-sm font-semibold text-stone-700 transition hover:-translate-y-0.5 hover:border-stone-300 hover:text-stone-900 sm:text-base"
            >
              <Eye className="h-4 w-4 text-sky-700" />
              Ver os 10 cartões
            </a>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs font-medium text-stone-600 sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-amber-600" />
              Acesso imediato no e-mail
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Printer className="h-4 w-4 text-sky-600" />
              PDF A4 (formatos A6 e A5)
            </span>
          </div>
        </div>

        {/* Showcase / Mockup dos Flashcards */}
        <div className="lg:col-span-6">
          <div className="relative mx-auto max-w-md rounded-3xl border border-stone-200/80 bg-white p-5 shadow-sm sm:p-7">
            <div className="mb-4 flex items-center justify-between text-xs font-medium text-stone-500">
              <span>Prévia do Kit Imprimível</span>
              <span className="rounded-full border border-stone-200/80 bg-[#FAF8F5] px-2.5 py-0.5 text-stone-700">
                Capa + 10 cartões
              </span>
            </div>

            <div className="grid grid-cols-12 items-center gap-3 sm:gap-4">
              <div className="col-span-8">
                <FlashcardVisual
                  src={COVER_IMAGE_PATH}
                  alt="Capa do kit Os 10 Mandamentos — Flashcards Infantis"
                  title="Os 10 Mandamentos para Crianças"
                  subtitle="Ilustrações suaves em aquarela e linguagem acolhedora para memorizar e conversar."
                  reference="Êxodo 20"
                  accent="amber"
                  isCover
                  className="aspect-[1131/1600] shadow-md"
                />
              </div>

              <div className="col-span-4 flex flex-col gap-3">
                {previewCards.map((card) => (
                  <a
                    key={card.number}
                    href="#previa"
                    className="group block transition hover:-translate-y-0.5"
                    aria-label={`Ver cartão ${card.number}: ${card.title}`}
                  >
                    <FlashcardVisual
                      src={card.imagePath}
                      alt={`Flashcard ${card.number}: ${card.title}`}
                      title={card.title}
                      reference={card.reference}
                      cardNumber={card.number}
                      accent={card.accent}
                      className="aspect-[1131/1600] transition group-hover:border-amber-300"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
