const AUDIENCE_BENEFITS = [
  {
    title: 'Pais e famílias',
    description:
      'Leve o ensino bíblico para a rotina da casa, antes de dormir ou à mesa, com conversas naturais e sem sermão cansativo.',
  },
  {
    title: 'Professores de ministério infantil',
    description:
      'Tenha um apoio visual pronto para dinâmicas de sala, memorização em grupo e aulas organizadas na igreja.',
  },
  {
    title: 'Educadores e catequistas',
    description:
      'Facilite rodas de conversa e atividades práticas com ilustrações suaves que ajudam as crianças a fixar cada princípio.',
  },
]

const PRINT_SPECS = [
  {
    title: 'PDF A4 no formato A6',
    detail: '4 cartões por folha para recortar, plastificar e prender com argola.',
  },
  {
    title: 'PDF A4 no formato A5',
    detail: '2 cartões por folha com leitura nítida para mural e sala de aula.',
  },
  {
    title: 'Guia rápido de impressão',
    detail: 'Dicas de papel 180g, recorte e dinâmicas simples com as crianças.',
  },
]

export function BenefitsSection() {
  return (
    <section id="beneficios" className="border-t border-stone-200/80 bg-[#FBF9F5] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="text-section-heading font-bold text-stone-900">
            Feito para quem ensina a Palavra no cotidiano das crianças
          </h2>
          <p className="mt-4 max-w-[60ch] text-base text-stone-600">
            Cada detalhe do material foi pensado para unir beleza visual, clareza bíblica e
            praticidade na hora de imprimir.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {AUDIENCE_BENEFITS.map((item) => (
            <div key={item.title} className="border-t border-stone-300/80 pt-6">
              <h3 className="text-base font-bold text-stone-900">{item.title}</h3>
              <p className="mt-2.5 text-base leading-relaxed text-stone-600">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 rounded-3xl border border-stone-200/80 bg-white p-7 sm:p-10">
          <h3 className="font-display text-xl font-bold text-stone-900">
            O que acompanha o download imediato
          </h3>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {PRINT_SPECS.map((spec) => (
              <div key={spec.title} className="border-t border-stone-200/80 pt-4 md:border-t-0 md:pt-0">
                <p className="text-base font-bold text-stone-900">{spec.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-stone-600">{spec.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
