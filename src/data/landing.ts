export interface AudienceCard {
  id: string
  role: string
  tag: string
  description: string
  highlights: string[]
  accent: 'amber' | 'sky'
}

export interface FaqItem {
  question: string
  answer: string
}

export const AUDIENCE_CARDS: AudienceCard[] = [
  {
    id: 'pais',
    role: 'Pais e Famílias',
    tag: 'Em casa',
    description:
      'Transforme o devocional em casa e a rotina noturna em momentos de conexão, com conversas leves e sem sermão cansativo.',
    highlights: ['Rotina antes de dormir', 'Conversas naturais no dia a dia', 'Conexão entre pais e filhos'],
    accent: 'amber',
  },
  {
    id: 'ministerio',
    role: 'Professores de Ministério Infantil',
    tag: 'Na igreja',
    description:
      'Dinâmicas de sala prontas para usar no culto infantil, facilitando a memorização em grupo e prendendo a atenção da turma.',
    highlights: ['Aulas prontas e visuais', 'Memorização em grupo', 'Dinâmicas participativas'],
    accent: 'sky',
  },
  {
    id: 'educadores',
    role: 'Educadores e Catequistas',
    tag: 'Em sala e grupos',
    description:
      'Apoio visual didático para rodas de conversa, ensino cristão e atividades práticas que ajudam as crianças a lembrar e aplicar.',
    highlights: ['Apoio visual didático', 'Rodas de conversa guiadas', 'Atividades práticas simples'],
    accent: 'amber',
  },
]

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Posso imprimir em casa em uma impressora comum?',
    answer:
      'Sim. Os arquivos vêm diagramados em folha A4 padrão, prontos para qualquer impressora doméstica (jato de tinta ou laser) ou para envio rápido a uma gráfica.',
  },
  {
    question: 'Qual papel é recomendado para os flashcards?',
    answer:
      'Para um acabamento firme e durável, recomendamos papel offset, couchê fosco ou fotográfico matte a partir de 180g. Se quiser ainda mais resistência para uso contínuo na igreja ou com crianças menores, vale plastificar os cartões.',
  },
  {
    question: 'Para qual faixa etária o material é indicado?',
    answer:
      'O conteúdo foi pensado principalmente para crianças de 4 a 11 anos. Com crianças menores (3 a 5 anos), o adulto conduz a leitura e aponta as ilustrações; a partir dos 6 anos, elas já conseguem ler, repetir e participar das dinâmicas.',
  },
  {
    question: 'Como recebo o material após a compra?',
    answer:
      'O envio é 100% automático e imediato. Assim que o pagamento for confirmado na Kiwify, você recebe no seu e-mail o link para baixar os PDFs e o guia de impressão.',
  },
  {
    question: 'Posso imprimir para usar na minha igreja ou sala de aula?',
    answer:
      'Sim! Sua compra inclui licença de uso pessoal, familiar e ministerial/educativo para imprimir quantas cópias precisar para seus filhos, sua turminha do ministério infantil ou suas aulas.',
  },
]
