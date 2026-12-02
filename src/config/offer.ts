export interface DeliverableItem {
  id: string
  badge: string
  title: string
  format: string
  description: string
  highlights: string[]
}

export interface OfferConfig {
  brandName: string
  productName: string
  audienceBadge: string
  checkoutUrl: string
  ctaLabel: string
  headerCtaLabel: string
  priceLabel: string
  originalPriceLabel: string
  paymentNote: string
  immediateAccessLabel: string
  guaranteeDays: number
  guaranteeTitle: string
  guaranteeDescription: string
  offerTitle: string
  offerSubtitle: string
  includedItems: string[]
  deliverables: DeliverableItem[]
}

/**
 * Central de configuração da oferta.
 * Atualize o link da Kiwify, valores e textos principais aqui.
 */
export const OFFER_CONFIG: OfferConfig = {
  brandName: 'Guiando no Caminho',
  productName: 'Os 10 Mandamentos — Flashcards Infantis',
  audienceBadge: 'Para Pais, Educadores e Ministério Infantil',
  checkoutUrl: 'https://pay.kiwify.com.br/SEU-LINK-AQUI',
  ctaLabel: 'Garantir meu kit agora',
  headerCtaLabel: 'Garantir meu kit',
  priceLabel: 'R$ 27,00',
  originalPriceLabel: 'R$ 49,90',
  paymentNote: 'Pagamento único • Acesso vitalício • Envio automático no e-mail',
  immediateAccessLabel: 'Acesso imediato após a confirmação',
  guaranteeDays: 7,
  guaranteeTitle: 'Garantia incondicional de 7 dias',
  guaranteeDescription:
    'Baixe, imprima e use com seus filhos ou turma. Se sentir que o material não atendeu às suas expectativas, devolvemos 100% do valor sem burocracia.',
  offerTitle: 'Kit Completo — Os 10 Mandamentos em Flashcards',
  offerSubtitle:
    'Tudo organizado em PDF pronto para imprimir em casa ou na gráfica, quantas vezes precisar.',
  includedItems: [
    '10 flashcards ilustrados + capa temática (formatos A6 e A5)',
    'PDF A4 diagramado no formato A6 (4 cartões por folha)',
    'PDF A4 diagramado no formato A5 (2 cartões por folha)',
    'Guia rápido de impressão, papel recomendado e dinâmicas',
    'Acesso imediato e vitalício para reimprimir quando quiser',
  ],
  deliverables: [
    {
      id: 'pdf-a6',
      badge: 'Formato Portátil',
      title: 'PDF Pronto para Impressão A4 — Formato A6',
      format: '4 cartões por folha A4',
      description:
        'Tamanho compacto de bolso, perfeito para recortar, plastificar e prender com argola articulada para devocionais em família ou revisões rápidas.',
      highlights: ['Ideal para plastificar', 'Cabe na mochila ou bolsa', 'Ótimo para uso com argola'],
    },
    {
      id: 'pdf-a5',
      badge: 'Formato Sala de Aula',
      title: 'PDF Pronto para Impressão A4 — Formato A5',
      format: '2 cartões por folha A4',
      description:
        'Cartões maiores com excelente leitura à distância, pensados para segurar em rodas de conversa, expor no mural ou conduzir aulas no ministério infantil.',
      highlights: ['Leitura nítida em grupo', 'Perfeito para mural bíblico', 'Destaque visual nas aulas'],
    },
    {
      id: 'guia-impressao',
      badge: 'Bônus Prático',
      title: 'Guia Rápido de Impressão e Dinâmicas',
      format: 'Passo a passo em PDF',
      description:
        'Orientações simples para imprimir sem erro em impressora caseira ou gráfica, com sugestão de gramatura (180g), corte e ideias de atividades com crianças.',
      highlights: ['Dica de papel 180g e corte', 'Sugestões de memorização', 'Roteiro leve de conversa'],
    },
  ],
}
