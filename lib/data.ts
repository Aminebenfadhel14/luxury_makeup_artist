// ============================================================
// FICHIER DE DONNÉES - Modifiez ce fichier pour mettre à jour le contenu
// ============================================================

export const siteConfig = {
  name: "SARRA CHORFANE",
  tagline: "Make Up Artist & Hair Stylist",
  description: "Maquillage Mariée • Glam • Editorial",
  phone: "+33 6 00 00 00 00",
  email: "contact@sarrachorfane.com",
  instagram: "https://instagram.com/sarrachorfane",
  whatsapp: "https://wa.me/33600000000",
  address: "Paris, France",
}

export const services = [
  {
    id: "mariee",
    name: "Maquillage Mariée",
    description:
      "Un maquillage sophistiqué et longue tenue pour le plus beau jour de votre vie. Inclut l'essai et le jour J.",
    price: "Sur devis",
    duration: "2h30",
    includes: ["Consultation personnalisée", "Essai maquillage", "Maquillage jour J", "Retouches incluses"],
  },
  {
    id: "essai-mariee",
    name: "Essai Mariée",
    description: "Séance dédiée pour définir ensemble le maquillage parfait pour votre mariage.",
    price: "Sur devis",
    duration: "1h30",
    includes: ["Test de teintes", "Essai complet", "Conseils personnalisés"],
  },
  {
    id: "soiree",
    name: "Maquillage Soirée",
    description: "Look glamour et sophistiqué pour toutes vos occasions spéciales.",
    price: "Sur devis",
    duration: "1h",
    includes: ["Consultation", "Maquillage complet", "Conseils d'entretien"],
  },
  {
    id: "shooting",
    name: "Maquillage Shooting",
    description: "Maquillage professionnel adapté aux exigences de la photographie et vidéo.",
    price: "Sur devis",
    duration: "1h30",
    includes: ["Adaptation lumière", "Retouches pendant le shooting", "Look personnalisé"],
  },
  {
    id: "evenement",
    name: "Maquillage Événement",
    description: "Pour vos galas, cérémonies et occasions importantes.",
    price: "Sur devis",
    duration: "1h",
    includes: ["Maquillage adapté à l'événement", "Conseils produits"],
  },
]

export const robes = [
  {
    id: "robe-1",
    name: "Robe Riviera Dorée",
    description: "Une silhouette sirène champagne rebrodée de cristaux, pensée pour briller face à la mer.",
    price: "Sur devis",
    salePrice: "Sur devis",
    sizes: ["36", "38", "40"],
    color: "Champagne doré",
    available: true,
    images: ["/gallery/bride-gold-riviera-front.jpg", "/gallery/bride-gold-riviera-back.jpg"],
  },
  {
    id: "robe-2",
    name: "Robe Lumière de Mer",
    description: "Bustier incrusté de cristaux et manches tombantes pour une allure lumineuse et moderne.",
    price: "Sur devis",
    salePrice: "Sur devis",
    sizes: ["36", "38", "40", "42"],
    color: "Ivoire éclat",
    available: true,
    images: ["/gallery/bride-tiara-crystal.jpg", "/gallery/bride-lace-window.jpg"],
  },
  {
    id: "robe-3",
    name: "Robe Majesté Safir",
    description: "Kaftan haute couture brodé de perles turquoise et cuivre, coupe princesse structurée.",
    price: "Sur devis",
    salePrice: "Sur devis",
    sizes: ["38", "40", "42"],
    color: "Bleu glacier & cuivre",
    available: true,
    images: ["/gallery/bride-blue-royal.jpg"],
  },
  {
    id: "robe-4",
    name: "Robe Opéra Impérial",
    description: "Broderies main, col bijou et traîne majestueuse pour une entrée royale.",
    price: "Sur devis",
    salePrice: "Sur devis",
    sizes: ["38", "40"],
    color: "Or rosé",
    available: false,
    images: ["/gallery/bride-gold-hijab-chandelier.jpg"],
  },
]

export const soins = [
  {
    id: "soin-1",
    name: "Soin Éclat Visage",
    description: "Soin complet du visage pour une peau lumineuse et hydratée avant le grand jour.",
    price: "Sur devis",
    duration: "1h",
    benefits: ["Nettoyage en profondeur", "Gommage doux", "Masque hydratant", "Massage relaxant"],
    recommended: "À faire 1 semaine avant l'événement",
  },
  {
    id: "soin-2",
    name: "Soin Regard",
    description: "Teinture et restructuration des sourcils pour un regard parfait.",
    price: "Sur devis",
    duration: "45min",
    benefits: ["Teinture sourcils", "Épilation précise", "Nutrition des cils"],
    recommended: "À faire 3 jours avant",
  },
  {
    id: "soin-3",
    name: "Rehaussement de Cils",
    description: "Technique naturelle pour des cils courbés et sublimés sans extensions.",
    price: "Sur devis",
    duration: "1h",
    benefits: ["Cils naturellement courbés", "Effet longue durée (6-8 semaines)", "Regard agrandi"],
    recommended: "À faire 2-3 jours avant",
  },
  {
    id: "soin-4",
    name: "Pack Mariée Complet",
    description: "Combinaison de soins pour être parfaite le jour J.",
    price: "Sur devis",
    duration: "2h30",
    benefits: ["Soin visage éclat", "Soin regard complet", "Rehaussement de cils", "Conseils personnalisés"],
    recommended: "À planifier 1 semaine avant le mariage",
  },
]

export const portfolio = [
  { id: 1, category: "Mariée", image: "/gallery/bride-tiara-crystal.jpg", title: "Éclat Cristal" },
  { id: 2, category: "Mariée", image: "/gallery/bride-lace-window.jpg", title: "Dentelle Lumière" },
  { id: 3, category: "Glam", image: "/gallery/bride-gold-riviera-front.jpg", title: "Glam Riviera" },
  { id: 4, category: "Glam", image: "/gallery/nails-ysl-rouge.jpg", title: "Rouge Couture" },
  { id: 5, category: "Editorial", image: "/gallery/bride-gold-hijab-chandelier.jpg", title: "Haute Couture Royale" },
  { id: 6, category: "Editorial", image: "/gallery/bride-blue-royal.jpg", title: "Azuré Opulent" },
  { id: 7, category: "Naturel", image: "/gallery/nails-roses-soft.jpg", title: "Ongles Nuage" },
  { id: 8, category: "Mariée", image: "/gallery/bride-gold-riviera-back.jpg", title: "Silhouette Balcon" },
  { id: 9, category: "Naturel", image: "/gallery/nails-roses-pearl.jpg", title: "Roses & Perles" },
]

export const about = {
  bio: "Passionnée par l'art du maquillage depuis plus de 10 ans, je mets mon expertise au service de votre beauté. Formée aux techniques les plus pointues et constamment à l'affût des dernières tendances, je m'engage à sublimer chaque visage avec élégance et raffinement.",
  values: [
    "Écoute attentive de vos envies",
    "Utilisation de produits haut de gamme",
    "Respect de votre personnalité",
    "Résultat naturel et sophistiqué",
  ],
  certifications: [
    "Diplômée Make Up For Ever Academy",
    "Certification Maquillage Mariée",
    "Formation continue chez MAC Cosmetics",
  ],
}

export const policies = {
  deposit: "Un acompte de 30% est demandé à la réservation pour confirmer votre date.",
  cancellation: "Annulation gratuite jusqu'à 7 jours avant la prestation. Au-delà, l'acompte est conservé.",
  travel: "Déplacement inclus dans un rayon de 20km. Au-delà, 0.50€/km supplémentaire.",
}

export const testimonials = [
  {
    name: "Inès B.",
    role: "Mariée - Marrakech",
    message:
      "Sarra a su comprendre exactement ce que je voulais. Ma mise en beauté a tenu toute la journée malgré la chaleur et les photos sont sublimes.",
  },
  {
    name: "Leïla K.",
    role: "Shooting éditorial",
    message:
      "Rigueur, créativité et sens du détail. Chaque look était parfaitement adapté aux lumières du plateau. Une vraie directrice artistique.",
  },
  {
    name: "Camille R.",
    role: "Invitée de gala",
    message:
      "Un teint lumineux, des yeux sculptés, et surtout une écoute incroyable. J'ai reçu des compliments toute la soirée.",
  },
]

