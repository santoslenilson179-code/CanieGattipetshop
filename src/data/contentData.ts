import { ServiceItem, ReviewItem, BenefitItem, GalleryItem } from '../types';

import heroDogImg from '../assets/images/hero_happy_dog_1785520383862.jpg';
import groomingBathImg from '../assets/images/grooming_bath_care_1785520398025.jpg';
import boutiqueShopImg from '../assets/images/pet_boutique_shop_1785520412631.jpg';

export const COMPANY_INFO = {
  name: 'Pet Shop Cani & Gatti',
  tagline: 'Pet Shop 🐶💚🐱',
  address: 'Rua 2000, nº 841',
  neighborhood: 'Balneário Camboriú',
  city: 'Balneário Camboriú/SC',
  cep: '88330-466',
  fullAddress: 'Rua 2000, nº 841, Balneário Camboriú - SC, CEP 88330-466',
  landlinePhone: '(47) 3366-0556',
  mobilePhone: '(47) 97122-293',
  phone: '(47) 3366-0556 | (47) 97122-293',
  whatsappNumber: '554797122293',
  whatsappFormatted: '+55 (47) 97122-293',
  googleRating: 4.6,
  googleReviewCount: 65,
  openingHours: 'Seg a sex: 8h30 às 18h30 | Sáb: 8h30 às 14h30',
  statusText: 'Seg a Sex: 8h30-18h30 | Sáb: 8h30-14h30',
  servicesList: [
    'Banho',
    'Tosa',
    'Produtos Pet',
    'Roupinhas',
    'Acessórios',
    'Atendimento especializado'
  ],
  perks: ['Retirada na loja', 'Compras presenciais', 'Serviço de Entrega/Leva e Traz']
};

export const IMAGES = {
  heroDog: heroDogImg,
  groomingBath: groomingBathImg,
  boutiqueShop: boutiqueShopImg,
  happyPoodle: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=800',
  cutePuppy: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=800',
  petClothes: 'https://images.unsplash.com/photo-1535930891776-0c2dfb7fda1a?auto=format&fit=crop&q=80&w=800',
  catCare: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=800',
  groomingScissors: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&q=80&w=800'
};

export const BENEFITS: BenefitItem[] = [
  {
    id: 'b1',
    title: 'Atendimento Humanizado',
    description: 'Tratamos cada pet como se fosse nosso, respeitando o tempo e limites de cada animalzinho.',
    iconName: 'Heart'
  },
  {
    id: 'b2',
    title: 'Equipe Experiente',
    description: 'Profissionais altamente capacitados e apaixonados por cães e gatos de todas as raças e portes.',
    iconName: 'Award'
  },
  {
    id: 'b3',
    title: 'Produtos de Qualidade',
    description: 'Utilizamos apenas shampoos dermocalmantes e cosméticos pet selecionados de primeira linha.',
    iconName: 'Sparkles'
  },
  {
    id: 'b4',
    title: 'Banho Seguro',
    description: 'Ambiente climatizado, monitorado e equipado para prevenir ansiedade e garantir máxima proteção.',
    iconName: 'ShieldCheck'
  },
  {
    id: 'b5',
    title: 'Tosa Profissional',
    description: 'Tosas higiênicas, tesoura, máquina e específicas por raça executadas com precisão e elegância.',
    iconName: 'Scissors'
  },
  {
    id: 'b6',
    title: 'Muito Carinho com seu Pet',
    description: 'Pausa para carinho, petiscos e muita dedicação para transformar o banho num momento feliz.',
    iconName: 'Smile'
  }
];

export const SERVICES: ServiceItem[] = [
  {
    id: 's1',
    title: 'Banho e Hidratação',
    description: 'Banho completo com água em temperatura controlada, shampoo específico para o tipo de pelo, secagem delicada e hidratação profunda.',
    category: 'grooming',
    iconName: 'Bath',
    image: groomingBathImg,
    highlights: ['Corte de unhas incluso', 'Limpeza auricular cuidadosa', 'Perfume suave e seguro', 'Hidratação de pelos'],
    popular: true
  },
  {
    id: 's2',
    title: 'Tosa Profissional',
    description: 'Tosa higiênica, tosas com tesoura ou máquina adaptadas ao padrão de cada raça e estilo desejado pelo tutor.',
    category: 'grooming',
    iconName: 'Scissors',
    image: IMAGES.groomingScissors,
    highlights: ['Tosa da raça', 'Tosa higiênica', 'Tosa de verão', 'Acabamento minucioso na tesoura'],
    popular: true
  },
  {
    id: 's3',
    title: 'Higiene Especializada',
    description: 'Cuidados essenciais para a saúde preventiva do seu pet, realizados por especialistas com paciência e delicadeza.',
    category: 'hygiene',
    iconName: 'Sparkles',
    image: IMAGES.happyPoodle,
    highlights: ['Higienização de ouvidos', 'Corte e lixamento de unhas', 'Escovação de dentes', 'Desembaraço de pelos']
  },
  {
    id: 's4',
    title: 'Roupinhas & Moda Pet',
    description: 'Coleções exclusivas de roupinhas confortáveis e cheias de estilo para proteger seu pet no frio ou deixá-lo ainda mais lindo.',
    category: 'products',
    iconName: 'Shirt',
    image: IMAGES.petClothes,
    highlights: ['Tecidos antialérgicos', 'Modelos exclusivos', 'Diversos tamanhos (PP ao GG)', 'Roupas térmicas e impermeáveis']
  },
  {
    id: 's5',
    title: 'Acessórios Premium',
    description: 'Coleiras, guias peitorais, caminhas ortopédicas, laços e gravatinhas de alta durabilidade e conforto.',
    category: 'products',
    iconName: 'ShoppingBag',
    image: boutiqueShopImg,
    highlights: ['Coleiras reforçadas', 'Guias retráteis', 'Caminhas laváveis', 'Laços e bandanas exclusivas']
  },
  {
    id: 's6',
    title: 'Produtos & Nutrição Pet',
    description: 'Rações super premium, petiscos naturais, brinquedos educativos e itens de higiene selecionados para o bem-estar do seu amigo.',
    category: 'products',
    iconName: 'Bone',
    image: IMAGES.cutePuppy,
    highlights: ['Rações selecionadas', 'Petiscos 100% naturais', 'Brinquedos interativos', 'Produtos para higiene bucal']
  }
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'r1',
    author: 'Mariana Silveira',
    petName: 'Balthazar',
    petType: 'Golden Retriever',
    rating: 5,
    date: 'Há 1 semana',
    comment: 'Profissionais extremamente carinhosas com nossos pets. O Balthazar é gigante e volta do banho cheiroso, soltinho e super tranquilo! Nota 1000!',
    avatarBg: 'bg-amber-500'
  },
  {
    id: 'r2',
    author: 'Roberto Mendonça',
    petName: 'Thor',
    petType: 'Poodle',
    rating: 5,
    date: 'Há 2 semanas',
    comment: 'Excelente atendimento e muito cuidado durante o banho e tosa. Meu Poodle é super arisco com estranhos, mas com a equipe da Cani & Gatti ele ficou calminho e adorou!',
    avatarBg: 'bg-blue-500'
  },
  {
    id: 'r3',
    author: 'Camila Vieira',
    petName: 'Luna & Mel',
    petType: 'Shih Tzu',
    rating: 5,
    date: 'Há 3 semanas',
    comment: 'Preço justo e ótimo serviço! O ambiente é extremamente limpo e cheiroso. Sempre compro as roupinhas e roupinhas de frio das minhas cachorrinhas aqui. Recomendo de olhos fechados!',
    avatarBg: 'bg-emerald-500'
  },
  {
    id: 'r4',
    author: 'Juliana Rocha',
    petName: 'Simba',
    petType: 'Spitz Alemão',
    rating: 5,
    date: 'Há 1 mês',
    comment: 'Atendimento sensacional em Balneário Camboriú! A pontualidade e o carinho com o Simba me impressionaram. A busca e entrega facilitam demais a nossa rotina!',
    avatarBg: 'bg-purple-500'
  }
];

export const DIFFERENTIALS = [
  { title: 'Atendimento Personalizado', desc: 'Conhecemos o nome, temperamento e preferências do seu pet.' },
  { title: 'Amor Incondicional pelos Animais', desc: 'Dedicação genuína e paciência durante todo o processo de higiene.' },
  { title: 'Ambiente Seguro e Climatizado', desc: 'Espaço esterilizado, limpo e temperatura agradável em qualquer estação.' },
  { title: 'Equipe Especializada', desc: 'Profissionais treinados nos mais altos padrões de estética animal.' },
  { title: 'Produtos Selecionados', desc: 'Shampoos e condicionadores hipoalergênicos que não irritam a pele.' },
  { title: 'Localização Central em BC', desc: 'Fácil acesso no Centro de Balneário Camboriú (Rua 951, nº 241).' }
];

export const GALLERY: GalleryItem[] = [
  { id: 'g1', title: 'Banho relaxante com espuminha', category: 'Banho', imageUrl: groomingBathImg },
  { id: 'g2', title: 'Cãozinho feliz pós-tosa', category: 'Resultado', imageUrl: heroDogImg },
  { id: 'g3', title: 'Nossa boutique e acessórios pet', category: 'Loja', imageUrl: boutiqueShopImg },
  { id: 'g4', title: 'Tosa delicada e acabamento perfeito', category: 'Tosa', imageUrl: IMAGES.groomingScissors },
  { id: 'g5', title: 'Coleção de roupinhas exclusivas', category: 'Boutique', imageUrl: IMAGES.petClothes },
  { id: 'g6', title: 'Atendimento carinhoso para gatinhos', category: 'Felinos', imageUrl: IMAGES.catCare }
];

export const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Entre em contato',
    description: 'Fale conosco pelo WhatsApp ou telefone em apenas alguns cliques.',
    icon: 'MessageCircle'
  },
  {
    step: '02',
    title: 'Agende o horário',
    description: 'Escolha o melhor dia e horário para o serviço desejado do seu pet.',
    icon: 'Calendar'
  },
  {
    step: '03',
    title: 'Seu pet recebe todo o cuidado',
    description: 'Nossa equipe atende seu amigo com máximo carinho, segurança e dedicação.',
    icon: 'Sparkles'
  },
  {
    step: '04',
    title: 'Leve seu amigo feliz para casa',
    description: 'Receba seu pet limpinho, cheiroso, estiloso e super feliz!',
    icon: 'HeartHandshake'
  }
];

export const FAQS = [
  {
    question: 'Qual é o horário de funcionamento do Pet Shop Cani & Gatti?',
    answer: 'Atendemos de Segunda a Sábado, das 08:00 às 19:00, no Centro de Balneário Camboriú.'
  },
  {
    question: 'Preciso agendar o banho e tosa com antecedência?',
    answer: 'Recomendamos agendar previamente pelo WhatsApp para garantir o melhor horário para você e seu pet sem filas de espera.'
  },
  {
    question: 'O pet shop oferece serviço de entrega ou busca do pet?',
    answer: 'Sim! Possuímos serviço de retirada na loja e entrega do seu pet para a sua maior comodidade em Balneário Camboriú.'
  },
  {
    question: 'Quais produtos são utilizados no banho do meu pet?',
    answer: 'Utilizamos apenas produtos profissionais hipoalergênicos e cosméticos pet de alta linha, seguros para peles sensíveis.'
  }
];
