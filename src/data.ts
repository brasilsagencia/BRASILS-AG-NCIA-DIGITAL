import { GMBBenefit, GMBPlan, GMBReview, FAQItem, NeighborhoodStats } from './types';

export const BENEFITS_DATA: GMBBenefit[] = [
  {
    id: 'gmaps',
    title: 'Apareça no Google Maps',
    description: 'Sua empresa com pin em destaque na sua região para quem pesquisa por sua categoria de serviço no mapa.',
    iconName: 'MapPin'
  },
  {
    id: 'calls',
    title: 'Receba ligações diariamente',
    description: 'Botão de chamada direto no celular do cliente potencialize as conexões diretas em apenas um clique.',
    iconName: 'PhoneCall'
  },
  {
    id: 'reviews',
    title: 'Ganhe avaliações positivas',
    description: 'Fórmula para capturar avaliações 5 estrelas que geram credibilidade e fazem o algoritmo te posicionar no topo.',
    iconName: 'Star'
  },
  {
    id: 'whatsapp',
    title: 'Mais visitas no WhatsApp',
    description: 'Direcione clientes quentes direto para o seu chat de vendas sem intermediários ou taxas adicionais.',
    iconName: 'MessageSquare'
  },
  {
    id: 'authority',
    title: 'Mais autoridade local',
    description: 'Apresente fotos elegantes, produtos organizados e informações precisas para inspirar total confiança.',
    iconName: 'ShieldCheck'
  },
  {
    id: 'competition',
    title: 'Destaque-se da concorrência',
    description: 'Fique acima da concorrência que continua invisível nas buscas e capture até 80% do tráfego local.',
    iconName: 'TrendingUp'
  }
];

export const INCLUDED_FEATURES_LIST = [
  { name: 'Nome da Empresa Otimizado', category: 'SEO' },
  { name: 'Endereço e Geolocalização', category: 'Cadastro' },
  { name: 'Telefones e WhatsApp de Vendas', category: 'Conversão' },
  { name: 'Categorias Principal e Secundárias', category: 'SEO' },
  { name: 'Menu Completo de Serviços', category: 'Conversão' },
  { name: 'Horários de Funcionamento Precisos', category: 'Cadastro' },
  { name: 'Integração com Site Existente', category: 'Links' },
  { name: 'Configuração de Redes Sociais', category: 'Links' },
  { name: 'Definição de Área特 de Atendimento', category: 'Cadastro' },
  { name: 'SEO Local de Alta Performance', category: 'SEO' },
  { name: 'Pesquisa e Inclusão de Palavras-Chave', category: 'SEO' },
  { name: 'Mídia e Fotos do Local Otimizadas', category: 'Design' },
  { name: 'Descrição Comercial Altamente Persuasiva', category: 'SEO' },
  { name: 'Aba de Produtos Personalizada', category: 'Design' },
  { name: 'Configuração de Postagens Iniciais', category: 'Conteúdo' },
  { name: 'Configuração de Mensagens Diretas', category: 'Conversão' }
];

export const PLANS_DATA: GMBPlan[] = [
  {
    id: 'basic',
    name: 'Criação Básica',
    price: 97,
    paymentType: 'one-time',
    description: 'Ideal para novas empresas que buscam garantir apenas a presença essencial no mapa.',
    features: [
      'Garantia do cadastro do perfil',
      'Configuração básica de Nome do Negócio',
      'Inserção do Telefone Comercial',
      'Endereço físico verificado',
      'Definição da categoria principal',
      'Configuração inicial em até 5 dias úteis'
    ],
    ctaText: 'QUERO COMEÇAR',
    tag: 'Presença Rápida'
  },
  {
    id: 'complete',
    name: 'Criação Completa',
    price: 297,
    paymentType: 'one-time',
    tag: 'MAIS CONTRATADO',
    tagType: 'popular',
    description: 'Nossa melhor recomendação para blindar e otimizar seu cadastro para o topo.',
    features: [
      'Todo o cadastro completo otimizado',
      'Upload de até 50 fotos recomendadas',
      'Criação de 8 postagens estratégicas',
      'Estudo de categorias secundárias corretas',
      'SEO Local avançado ativado',
      'Descrição comercial rica em palavras-chave',
      'Inclusão personalizada de todo o menu de serviços',
      'Configurações avançadas de chat, rotas e horário especial',
      'Atendimento prioritário via WhatsApp'
    ],
    ctaText: 'QUERO TER MAIS CLIENTES'
  },
  {
    id: 'premium',
    name: 'Gerenciamento Mensal',
    price: 600,
    paymentType: 'monthly',
    tag: 'PREMIUM',
    tagType: 'premium',
    description: 'Para empresas ambiciosas que desejam dominar o Google na região inteira a longo prazo.',
    features: [
      'Gestão ativa semanal (Parceria de 12 meses)',
      'Criação e agendamento de 8 postagens no perfil mensais',
      'SEO Local contínuo (Ajustes de ranqueamento)',
      'Relatório analítico mensal de acessos, ligações e cliques',
      'Inclusão e atualização contínua de novas palavras-chave',
      'Atualizações constantes de produtos e ofertas',
      'Suporte prioritário rápido em até 24 horas',
      'Gestão profissional de novas avaliações (Respostas rápidas)',
      'Linkagem de site institucional e mídias sociais',
      'Estratégia local ofensiva contra concorrentes diretos',
      'Acompanhamento e monitoramento contra exclusão'
    ],
    ctaText: 'QUERO DOMINAR MINHA REGIÃO'
  }
];

export const REVIEWS_SIMULATION: GMBReview[] = [
  {
    id: 'rev1',
    author: 'Claudio Medeiros',
    role: 'Proprietário da Pizzaria Di Napoli',
    businessType: 'Alimentação / Delivery',
    rating: 5,
    text: 'A otimização superou todas as expectativas. Antes da Brasils Agência Digital, nossa pizzaria só aparecia se digitassem o nome exato. Hoje, quem pesquisa \"pizzaria perto de mim\" na Tijuca encontra a gente no Top 1. Os pedidos no WhatsApp subiram em 45%!',
    verified: true,
    date: 'Há 2 semanas'
  },
  {
    id: 'rev2',
    author: 'Dra. Mariana Costa',
    role: 'Diretora Clínica da Cliniodonto',
    businessType: 'Consultório Odontológico',
    rating: 5,
    text: 'Estávamos com o perfil suspenso por uma tentativa errada de endereço. A equipe reativou em tempo recorde e otimizou nossos serviços. Recebemos chamadas diárias de novos pacientes querendo agendar consulta. Excelente investimento!',
    verified: true,
    date: 'Há 1 mês'
  },
  {
    id: 'rev3',
    author: 'Roberto Alencar',
    role: 'Sócio-Fundador da Construtora Alencar',
    businessType: 'Construção & Reformas',
    rating: 5,
    text: 'Fechamos o gerenciamento mensal de 12 meses e foi disparado o melhor canal de atração de clientes que já tivemos de marketing digital. O relatório é limpo e mostra exatamente o crescimento de cliques em rotas e telefonemas. Recomendo muito!',
    verified: true,
    date: 'Há 3 dias'
  }
];

export const FAQ_DATA: FAQItem[] = [
  {
    question: 'Quanto tempo demora para minha empresa aparecer no Google?',
    answer: 'Para cadastros simples construídos do zero, a liberação e indexação ocorrem nas primeiras 24 horas após a confirmação do código de verificação do Google. Para otimizações de perfis existentes, os mecanismos de SEO já impactam as buscas corporativas em média dentro de 3 a 7 dias.'
  },
  {
    question: 'Eu preciso ter um site para ter um perfil comercial no Google?',
    answer: 'Não é obrigatório! O próprio perfil funciona como uma micro-landing page robusta que traz dezenas de clientes. Mas nós também configuramos links estratégicos direcionando direto para o seu WhatsApp ou redes sociais de vendas, gerando a mesma conversão.'
  },
  {
    question: 'Vocês dão suporte se o perfil for suspenso pelo Google?',
    answer: 'Sim! Na nossa Criação Completa e no Gerenciamento Mensal, prestamos assessoria especializada caso o algoritmo suspenda sua conta por instabilidades ou novas diretrizes. Conhecemos as regras exatas do Google Meu Negócio para resolver conflitos de cadastro de forma legal e segura.'
  },
  {
    question: 'Como funciona o pagamento do plano de Gerenciamento?',
    answer: 'O Gerenciamento Mensal de R$ 600,00 funciona com um contrato com renovação mensal ou preferencial de 12 meses, garantindo suporte tático, relatórios e postagens frequentes. O pagamento é faturado via Pix ou Cartão com emissão de nota fiscal.'
  },
  {
    question: 'A agência presta serviço em todo o Brasil?',
    answer: 'Com certeza! Nosso atendimento é 100% digital e possuímos processos remotos altamente eficazes. Atendemos empresas de todas as regiões brasileiras, com foco especial no Rio de Janeiro e demais capitais, mapeando concorrentes geográficos locais com precisão cirúrgica.'
  }
];

export const NEIGHBORHOOD_STATS: NeighborhoodStats[] = [
  { name: 'Vila Isabel', searches: 14500, growth: 22 },
  { name: 'Tijuca', searches: 28400, growth: 31 },
  { name: 'Grajaú', searches: 9800, growth: 18 },
  { name: 'Maracanã', searches: 13200, growth: 24 },
  { name: 'Centro RJ', searches: 45000, growth: 37 }
];
