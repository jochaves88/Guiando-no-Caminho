export interface CommandmentCard {
  number: number
  title: string
  kidSummary: string
  reference: string
  imagePath: string
  accent: 'sky' | 'amber'
}

export const COVER_IMAGE_PATH = '/images/capa.jpg'

export const COMMANDMENTS: CommandmentCard[] = [
  {
    number: 1,
    title: 'Deus em primeiro lugar',
    kidSummary: 'Amar a Deus acima de tudo e lembrar que Ele cuida do nosso coração todos os dias.',
    reference: 'Êxodo 20:3',
    imagePath: '/images/1.jpg',
    accent: 'sky',
  },
  {
    number: 2,
    title: 'Adorar somente a Deus',
    kidSummary: 'Não colocar coisas ou imagens no lugar de Deus; nossa adoração pertence apenas a Ele.',
    reference: 'Êxodo 20:4-6',
    imagePath: '/images/2.jpg',
    accent: 'amber',
  },
  {
    number: 3,
    title: 'Respeitar o nome de Deus',
    kidSummary: 'Falar o nome de Deus com carinho, reverência e alegria em nossas orações e palavras.',
    reference: 'Êxodo 20:7',
    imagePath: '/images/3.jpg',
    accent: 'sky',
  },
  {
    number: 4,
    title: 'Separar um dia para descansar',
    kidSummary: 'Ter um tempo especial na semana para descansar, agradecer e celebrar em família.',
    reference: 'Êxodo 20:8-11',
    imagePath: '/images/4.jpg',
    accent: 'amber',
  },
  {
    number: 5,
    title: 'Honrar pai e mãe',
    kidSummary: 'Ouvir, respeitar e cuidar com amor de quem Deus escolheu para nos ensinar e proteger.',
    reference: 'Êxodo 20:12',
    imagePath: '/images/5.jpg',
    accent: 'sky',
  },
  {
    number: 6,
    title: 'Valorizar e proteger a vida',
    kidSummary: 'Tratar as pessoas com bondade, sem machucar com as mãos ou com palavras duras.',
    reference: 'Êxodo 20:13',
    imagePath: '/images/6.jpg',
    accent: 'amber',
  },
  {
    number: 7,
    title: 'Cuidar da família com fidelidade',
    kidSummary: 'Guardar o amor, o respeito e a lealdade dentro da família como um presente de Deus.',
    reference: 'Êxodo 20:14',
    imagePath: '/images/7.jpg',
    accent: 'sky',
  },
  {
    number: 8,
    title: 'Não pegar o que não é seu',
    kidSummary: 'Respeitar as coisas dos outros e pedir emprestado com honestidade sempre que precisar.',
    reference: 'Êxodo 20:15',
    imagePath: '/images/8.jpg',
    accent: 'amber',
  },
  {
    number: 9,
    title: 'Falar sempre a verdade',
    kidSummary: 'Ser sincero mesmo quando for difícil e não inventar histórias que machucam os amigos.',
    reference: 'Êxodo 20:16',
    imagePath: '/images/9.jpg',
    accent: 'sky',
  },
  {
    number: 10,
    title: 'Ter um coração agradecido',
    kidSummary: 'Ficar feliz com o que temos e celebrar as conquistas dos colegas sem inveja.',
    reference: 'Êxodo 20:17',
    imagePath: '/images/10.jpg',
    accent: 'amber',
  },
]
