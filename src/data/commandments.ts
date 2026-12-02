export interface CommandmentCard {
  number: number
  title: string
  kidSummary: string
  reference: string
  imagePath: string
  accent: 'sky' | 'amber'
}

export const COVER_IMAGE_PATH = '/images/Capa.jpeg'

export const COMMANDMENTS: CommandmentCard[] = [
  {
    number: 1,
    title: 'Ame somente ao Senhor',
    kidSummary:
      '“Não terás outros deuses diante de mim.” — Amar a Deus acima de tudo e lembrar que Ele cuida do nosso coração.',
    reference: 'Êxodo 20:3',
    imagePath: '/images/1.jpeg',
    accent: 'sky',
  },
  {
    number: 2,
    title: 'Adore somente ao Senhor',
    kidSummary:
      '“Não farás para ti imagem de escultura...” — Nossa adoração e devoção pertencem unicamente a Deus.',
    reference: 'Êxodo 20:4',
    imagePath: '/images/2.jpeg',
    accent: 'amber',
  },
  {
    number: 3,
    title: 'Respeite o nome do Senhor',
    kidSummary:
      '“Não tomarás o nome do Senhor, teu Deus, em vão...” — Falar o nome de Deus com carinho, verdade e reverência.',
    reference: 'Êxodo 20:7',
    imagePath: '/images/3.jpeg',
    accent: 'sky',
  },
  {
    number: 4,
    title: 'Desfrute do presente que o Senhor te deu',
    kidSummary:
      '“Lembra-te do dia de sábado, para o santificar.” — Separar um tempo especial para descansar, agradecer e celebrar em família.',
    reference: 'Êxodo 20:8',
    imagePath: '/images/4.jpeg',
    accent: 'amber',
  },
  {
    number: 5,
    title: 'Respeite seus pais',
    kidSummary:
      '“Honra teu pai e tua mãe...” — Ouvir, respeitar e cuidar com amor de quem Deus escolheu para nos guiar.',
    reference: 'Êxodo 20:12',
    imagePath: '/images/5.jpeg',
    accent: 'sky',
  },
  {
    number: 6,
    title: 'Não mate',
    kidSummary:
      '“Não matarás.” — Valorizar a vida criada por Deus e tratar todas as pessoas com bondade e cuidado.',
    reference: 'Êxodo 20:13',
    imagePath: '/images/6.jpeg',
    accent: 'amber',
  },
  {
    number: 7,
    title: 'Honre seu casamento',
    kidSummary:
      '“Não adulterarás.” — Guardar o amor, a fidelidade e o respeito dentro da família como um presente de Deus.',
    reference: 'Êxodo 20:14',
    imagePath: '/images/7.jpeg',
    accent: 'sky',
  },
  {
    number: 8,
    title: 'Não roube',
    kidSummary:
      '“Não furtarás.” — Respeitar o que pertence ao próximo e agir com honestidade em todas as situações.',
    reference: 'Êxodo 20:15',
    imagePath: '/images/8.jpeg',
    accent: 'amber',
  },
  {
    number: 9,
    title: 'Não minta',
    kidSummary:
      '“Não darás falso testemunho contra o seu próximo.” — Escolher sempre a verdade e falar palavras que edificam.',
    reference: 'Êxodo 20:16',
    imagePath: '/images/9.jpeg',
    accent: 'sky',
  },
  {
    number: 10,
    title: 'Não cobice',
    kidSummary:
      '“Não cobiçarás a casa do teu próximo...” — Ter um coração grato pelo que temos e se alegrar com os amigos.',
    reference: 'Êxodo 20:17',
    imagePath: '/images/10.jpeg',
    accent: 'amber',
  },
]
