// Fonte única dos dados oficiais (PDF "VIVA FLONA Ipanema_insta.pdf").
// Para atualizar projetos, valores ou contato, edite somente este arquivo.

export const contact = {
  name: "Flavio Enninger",
  organization: "Instituto Cultural Quattro",
  whatsappDisplay: "+55 11 91313-6125",
  whatsappBase: "https://wa.me/5511913136125",
  email: "vivaflonaipanema@quattroprojetos.com.br",
  instagramHandle: "@vivaflonaipanema",
  instagramUrl: "https://www.instagram.com/vivaflonaipanema/",
  emailSubject: "Patrocínio — VIVA FLONA IPANEMA",
};

export const projects = [
  {
    id: "casa-da-guarda",
    name: "Casa da Guarda",
    vocation: "Território e patrimônio",
    description:
      "Exposição sobre o patrimônio da FLONA, apresentando sua história e seu território, com visitas mediadas e oficinas para escolas.",
    pronac: "269447",
    investment: 4143139.69,
    image: { name: "casa-da-guarda", widths: [640, 1195], width: 1195, height: 795 },
    alt: "Casa da Guarda: edifício histórico de pedra com dois pavimentos e janelas em arco, sob céu azul, na Floresta Nacional de Ipanema.",
    conceptual: false,
    tone: "forest",
    layout: "wall", // fotografia pendurada numa parede verde, ficha ao lado
  },
  {
    id: "casa-de-armas-brancas",
    name: "Casa de Armas Brancas",
    vocation: "Cultura, arte e novas experiências",
    description: "Espaço dedicado a exposições temporárias, cinema, música e encontros.",
    pronac: "2612475",
    investment: 3181008.27,
    image: { name: "casa-de-armas-brancas", widths: [640, 1206], width: 1206, height: 756 },
    alt: "Casa de Armas Brancas: edifício de pedra com frontão e aberturas em arco, cercado de gramado, com queda d'água ao fundo.",
    conceptual: false,
    tone: "earth",
    layout: "bleed", // fotografia de ponta a ponta, ficha numa faixa de papel
  },
  {
    id: "espaco-multiuso",
    name: "Espaço Multiuso",
    vocation: "Arte, meio ambiente e sustentabilidade",
    description:
      "Espaço dedicado a exposições e oficinas de arte e sustentabilidade, com áreas de leitura e estudos.",
    pronac: "2613804",
    investment: 5648854.22,
    image: { name: "espaco-multiuso-conceitual", widths: [746], width: 746, height: 457 },
    alt: "Imagem conceitual do Espaço Multiuso: passeio junto a edifícios históricos restaurados, com visitantes e passarela metálica ao fundo.",
    conceptual: true,
    tone: "olive",
    layout: "mat", // imagem conceitual em passe-partout, identificada na ficha
  },
];

export const totalInvestment = projects.reduce((sum, p) => sum + Math.round(p.investment * 100), 0) / 100;

const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: 2 });
export const formatBRL = (v) => brl.format(v).replace(/ /g, " ");

const BASE_MESSAGE =
  "Olá, gostaria de conhecer as oportunidades de patrocínio do programa VIVA FLONA IPANEMA e receber mais informações sobre as cotas e contrapartidas dos projetos.";

export function sponsorMessage(projectId) {
  const project = projects.find((p) => p.id === projectId);
  if (!project) return BASE_MESSAGE;
  return `Olá, gostaria de conhecer as oportunidades de patrocínio do programa VIVA FLONA IPANEMA, em especial o projeto ${project.name}, e receber mais informações sobre as cotas e contrapartidas.`;
}

export function whatsappUrl(projectId) {
  return `${contact.whatsappBase}?text=${encodeURIComponent(sponsorMessage(projectId))}`;
}

export function mailtoUrl(projectId) {
  const project = projects.find((p) => p.id === projectId);
  const subject = project ? `${contact.emailSubject} · ${project.name}` : contact.emailSubject;
  return `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(sponsorMessage(projectId))}`;
}

export const asset = (file) => `${import.meta.env.BASE_URL}images/${file}`;

export function srcSet({ name, widths }) {
  return widths.map((w) => `${asset(`${name}-${w}.webp`)} ${w}w`).join(", ");
}
