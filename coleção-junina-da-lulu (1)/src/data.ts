import { Character, Benefit, Testimonial, FAQItem } from './types';

// Asset mappings with secure referrer setups
export const ASSETS = {
  heroMockup: 'https://i.imgur.com/YdNYZ1p.png',
  faqDecor: 'https://i.imgur.com/GuHPPqm.png',
  girlDecor: 'https://i.imgur.com/t8rwF0G.png',
  flowerDecor: 'https://i.imgur.com/ZXVz1uR.png',
  testimonials: [
    'https://i.imgur.com/6DnVJWN.png',
    'https://i.imgur.com/ImMb9YF.png',
    'https://i.imgur.com/pVS1QK7.png',
    'https://i.imgur.com/lHrrswu.png'
  ]
};

export const CHARACTERS: Character[] = [
  {
    id: 'casal-caipira',
    name: 'Casal Caipira',
    description: 'Um caipirinha charmoso de chapéu de palha e uma linda caipirinha de tranças, prontos para a quadrilha.',
    imageUrl: 'https://i.imgur.com/YdNYZ1p.png' // or individual focus if extractable, but we'll use beautiful visual representations
  },
  {
    id: 'galinha-pintadinha',
    name: 'Galinha Pintadinha',
    description: 'A queridinha do galinheiro junino, super fofa com pés amarelos e crista vermelha em crochê.',
    imageUrl: 'https://i.imgur.com/YdNYZ1p.png'
  },
  {
    id: 'fogueira',
    name: 'Fogueira',
    description: 'Uma fogueira de São João que não queima! Chamas vibrantes em tons de laranja, vermelho e toras de madeira fofas.',
    imageUrl: 'https://i.imgur.com/YdNYZ1p.png'
  },
  {
    id: 'milho-verde',
    name: 'Milho Verde',
    description: 'Um milinho sorridente saindo da palha verde, perfeito para simbolizar as delícias juninas.',
    imageUrl: 'https://i.imgur.com/YdNYZ1p.png'
  },
  {
    id: 'cerca-de-girassois',
    name: 'Cerca de Girassóis',
    description: 'Rústica cerquinha de madeira adornada com lindos girassóis amarelos tecidos à mão.',
    imageUrl: 'https://i.imgur.com/YdNYZ1p.png'
  }
];

export const BENEFITS: Benefit[] = [
  {
    id: 'b1',
    title: 'Receitas completas e detalhadas',
    description: 'Passo a passo com fotos de alta qualidade e explicações simples para acompanhar cada ponto e montagem sem complicação.',
    iconName: 'book'
  },
  {
    id: 'b2',
    title: 'Aulas em vídeo explicativas',
    description: 'Assista de onde quiser, quantas vezes precisar, para tirar todas as dúvidas das técnicas específicas mais avançada.',
    iconName: 'video'
  },
  {
    id: 'b3',
    title: 'Bônus exclusivos',
    description: 'Arquivos de apoio, checklists de materiais, etiquetas personalizadas para imprimir e valorizar suas peças para venda.',
    iconName: 'gift'
  },
  {
    id: 'b4',
    title: 'Perfeito para todos os níveis',
    description: 'Do iniciante ao expert! Se você está começando hoje, nosso guia foi estruturado para que você consiga terminar tudo.',
    iconName: 'star'
  },
  {
    id: 'b5',
    title: 'Acesso imediato',
    description: 'Baixe seus materiais e comece a criar suas peças hoje mesmo. O envio é feito automaticamente logo após a confirmação.',
    iconName: 'download'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Carla Martins',
    instagram: '@carlacroche',
    rating: 5,
    content: 'As receitas são incríveis! Muito bem explicadas e os resultados ficam lindos. Já fiz todos os personagens!',
    avatarUrl: 'https://i.imgur.com/6DnVJWN.png'
  },
  {
    id: 't2',
    name: 'Juliana Freitas',
    instagram: '@ju.artesanato',
    rating: 5,
    content: 'As videoaulas fazem toda a diferença! Aprendi várias técnicas e me apaixonei pelos amigurumis juninos.',
    avatarUrl: 'https://i.imgur.com/ImMb9YF.png'
  },
  {
    id: 't3',
    name: 'Renata Lima',
    instagram: '@renatalcroche',
    rating: 5,
    content: 'Coleção completa, com bônus maravilhosos. Vale cada centavo! Super recomendo!',
    avatarUrl: 'https://i.imgur.com/pVS1QK7.png'
  }
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq1',
    question: 'Como recebo meu acesso?',
    answer: 'Imediatamente após a confirmação do pagamento, você receberá um e-mail com as instruções e o link para acessar e fazer o download de todo o material digital (PDF).'
  },
  {
    id: 'faq2',
    question: 'Por quanto tempo terei acesso?',
    answer: 'O acesso à Coleção Junina da Lulu é vitalício! Você pode baixar o material em seu celular, computador ou tablet, e consultar ou imprimir sempre que desejar.'
  },
  {
    id: 'faq3',
    question: 'Preciso ter experiência com amigurumi?',
    answer: 'Não necessariamente! As receitas foram organizadas de forma didática com explicações claras e fotos passo a passo, além de contar com suporte a videoaulas direcionadas, ideal tanto para iniciantes quanto artesãs experientes.'
  },
  {
    id: 'faq4',
    question: 'Posso vender as peças que eu fizer?',
    answer: 'Com certeza! Você está totalmente autorizada e incentivada a comercializar as peças físicas tecidas através das nossas receitas. É uma excelente oportunidade para faturar alto no período de Festas Juninas.'
  },
  {
    id: 'faq5',
    question: 'Quais materiais preciso ter?',
    answer: 'Você vai precisar de fios de algodão nas cores juninas (marrom, laranja, amarelo, vermelho, pele, verde, etc.), agulha de crochê compatível (geralmente de 2mm a 3mm), enchimento de fibra siliconada, olhos com trava de segurança e agulha de tapeçaria para costura.'
  },
  {
    id: 'faq6',
    question: 'Em caso de dúvidas, como funciona o suporte?',
    answer: 'Você terá acesso a um canal direto de suporte para alunas, onde poderá enviar fotos das suas dúvidas ou dificuldades de execução. Estaremos sempre prontas para ajudar você a concluir sua coleção!'
  }
];
