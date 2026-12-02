import { useState } from 'react'
import { BookOpen, Sparkles } from 'lucide-react'

interface FlashcardVisualProps {
  src: string
  alt: string
  title: string
  subtitle?: string
  reference?: string
  cardNumber?: number
  accent?: 'sky' | 'amber'
  isCover?: boolean
  className?: string
}

export function FlashcardVisual({
  src,
  alt,
  title,
  subtitle,
  reference,
  cardNumber,
  accent = 'amber',
  isCover = false,
  className = '',
}: FlashcardVisualProps) {
  const [hasError, setHasError] = useState(false)

  const isSky = accent === 'sky'
  const washClasses = isSky
    ? 'from-sky-50 via-[#FAF8F5] to-amber-50/60'
    : 'from-amber-50 via-[#FAF8F5] to-sky-50/70'
  const badgeClasses = isSky
    ? 'bg-sky-100/90 text-sky-800 border-sky-200/80'
    : 'bg-amber-100/90 text-amber-800 border-amber-200/80'
  const numberCircleClasses = isSky
    ? 'bg-sky-600 text-white shadow-sky-600/20'
    : 'bg-amber-600 text-white shadow-amber-600/20'

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-stone-200/80 bg-white shadow-sm ${className}`}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading={isCover ? 'eager' : 'lazy'}
          onError={() => setHasError(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <div
          className={`relative flex h-full w-full flex-col justify-between bg-gradient-to-br ${washClasses} p-5 text-left`}
        >
          {/* Decorative soft watercolor blobs */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-10 -right-10 h-32 w-32 rounded-full bg-sky-200/35 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-amber-200/35 blur-2xl"
          />

          <div className="relative flex items-center justify-between gap-2">
            {cardNumber !== undefined ? (
              <span
                className={`inline-flex h-8 w-8 items-center justify-center rounded-xl text-xs font-bold shadow-sm ${numberCircleClasses}`}
              >
                {String(cardNumber).padStart(2, '0')}
              </span>
            ) : (
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${badgeClasses}`}
              >
                <Sparkles className="h-3 w-3" />
                Edição Ilustrada
              </span>
            )}

            {reference && (
              <span className="inline-flex items-center gap-1 rounded-full border border-stone-200/80 bg-white/85 px-2.5 py-1 text-[11px] font-medium text-stone-600">
                <BookOpen className="h-3 w-3 text-sky-700" />
                {reference}
              </span>
            )}
          </div>

          <div className="relative my-auto py-4">
            {isCover && (
              <p className="mb-1.5 text-[11px] font-semibold tracking-wider text-amber-700 uppercase">
                Flashcards Bíblicos
              </p>
            )}
            <p className="font-display text-lg leading-snug font-semibold text-stone-900 sm:text-xl">
              {title}
            </p>
            {subtitle && (
              <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-stone-600 sm:text-sm">
                {subtitle}
              </p>
            )}
          </div>

          <div className="relative flex items-center justify-between border-t border-stone-200/70 pt-3 text-[11px] text-stone-500">
            <span>A6 e A5 • PDF</span>
            <span className="font-medium text-stone-600">Guiando no Caminho</span>
          </div>
        </div>
      )}
    </div>
  )
}
