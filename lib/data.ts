// ============================================================
// FICHIER DE DONNÉES - Modifiez ce fichier pour mettre à jour le contenu
// ============================================================

export const siteConfig = {
  name: "SARRA CHORFANE",
  tagline: "Make Up Artist & Hair Stylist",
  description: "Maquillage Mariée • Glam • Editorial",
  phone: "97160885",
  email: "Sarrabeauty@gmail.com",
  instagram: "https://instagram.com/sarrachorfane",
  whatsapp: "https://wa.me/21697160885",
  address: "Tunis, Menzel Temime",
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
  { id: 1,  category: "Mariée",   image: "/gallery/bride-tiara-crystal.jpg",    title: "Éclat Cristal" },
  { id: 2,  category: "Mariée",   image: "/gallery/bride-lace-window.jpg",       title: "Dentelle Lumière" },
  { id: 3,  category: "Glam",     image: "/gallery/bride-gold-riviera-front.jpg",title: "Glam Riviera" },
  { id: 4,  category: "Glam",     image: "/gallery/nails-ysl-rouge.jpg",         title: "Rouge Couture" },
  { id: 5,  category: "Editorial",image: "/gallery/bride-gold-hijab-chandelier.jpg", title: "Haute Couture Royale" },
  { id: 6,  category: "Editorial",image: "/gallery/bride-blue-royal.jpg",        title: "Azuré Opulent" },
  { id: 7,  category: "Naturel",  image: "/gallery/nails-roses-soft.jpg",        title: "Ongles Nuage" },
  { id: 8,  category: "Mariée",   image: "/gallery/bride-gold-riviera-back.jpg", title: "Silhouette Balcon" },
  { id: 9,  category: "Naturel",  image: "/gallery/nails-roses-pearl.jpg",       title: "Roses & Perles" },
  { id: 10, category: "Glam",     image: "/gallery/IMG_3513.jpeg",               title: "Look Glam" },
  { id: 11, category: "Glam",     image: "/gallery/IMG_3514.jpeg",               title: "Éclat Doré" },
  { id: 12, category: "Mariée",   image: "/gallery/IMG_3515.jpeg",               title: "Grâce Nuptiale" },
  { id: 13, category: "Mariée",   image: "/gallery/IMG_3516.jpeg",               title: "Lumière de Mariée" },
  { id: 14, category: "Glam",     image: "/gallery/IMG_3517.jpeg",               title: "Sophistication" },
  { id: 15, category: "Editorial",image: "/gallery/IMG_3518.jpeg",               title: "Vision Artistique" },
  { id: 16, category: "Naturel",  image: "/gallery/IMG_3520.jpeg",               title: "Beauté Naturelle" },
  { id: 17, category: "Glam",     image: "/gallery/IMG_3521.jpeg",               title: "Élégance Pure" },
  { id: 18, category: "Mariée",   image: "/gallery/IMG_3523.jpeg",               title: "Douceur Nuptiale" },
  { id: 19, category: "Editorial",image: "/gallery/IMG_3524.jpeg",               title: "Art du Visage" },
  { id: 20, category: "Mariée",   image: "/gallery/IMG_3525.jpeg",               title: "Splendeur" },
  { id: 21, category: "Mariée",   image: "/gallery/WhatsApp%20Image%202026-02-19%20at%2012.21.21%20PM.jpeg",    title: "Portrait Nuptial" },
  { id: 22, category: "Glam",     image: "/gallery/WhatsApp%20Image%202026-02-19%20at%2012.21.21%20PM%20(1).jpeg", title: "Glam Soirée" },
  { id: 23, category: "Mariée",   image: "/gallery/WhatsApp%20Image%202026-02-19%20at%2012.21.21%20PM%20(2).jpeg", title: "Voile Précieux" },
  { id: 24, category: "Glam",     image: "/gallery/WhatsApp%20Image%202026-02-19%20at%2012.21.21%20PM%20(3).jpeg", title: "Look Intense" },
  { id: 25, category: "Naturel",  image: "/gallery/WhatsApp%20Image%202026-02-19%20at%2012.21.21%20PM%20(4).jpeg", title: "Fraîcheur" },
  { id: 26, category: "Editorial",image: "/gallery/WhatsApp%20Image%202026-02-19%20at%2012.21.21%20PM%20(5).jpeg", title: "Fusion Artistique" },
  { id: 27, category: "Mariée",   image: "/gallery/WhatsApp%20Image%202026-02-19%20at%2012.21.21%20PM%20(6).jpeg", title: "Harmonie" },
]

export const achievements = [
  {
    id: 1,
    type: "Certification",
    title: "PhiBrows Artist",
    organization: "PhiBrows Academy",
    date: "20 mars 2024",
    image: "/certifications/phibrows-artist-certificate.jpeg",
    thumbnail: "/certifications/cropped/phibrows-artist-certificate-crop.jpeg",
  },
  {
    id: 2,
    type: "Certification",
    title: "BB Glow & Microneedling",
    organization: "Fabulous Paris",
    date: "25 février 2020",
    image: "/certifications/fabulous-bbglow-microneedling-certificate.jpeg",
    thumbnail: "/certifications/cropped/fabulous-bbglow-microneedling-certificate-crop.jpeg",
  },
  {
    id: 3,
    type: "Diplôme",
    title: "Master Coupe - Couleur",
    organization: "Académie Keune Tunisie",
    date: "27-28 novembre 2017",
    image: "/certifications/keune-master-coupe-couleur-diploma.jpeg",
    thumbnail: "/certifications/cropped/keune-master-coupe-couleur-diploma-crop.jpeg",
  },
  {
    id: 4,
    type: "Certification",
    title: "USA Hair Show",
    organization: "AFOH / Moe Hair",
    date: "22 novembre 2014",
    image: "/certifications/usa-hair-show-participation-certificate.jpeg",
    thumbnail: "/certifications/cropped/usa-hair-show-participation-certificate-crop.jpeg",
  },
  {
    id: 5,
    type: "Certification",
    title: "Candy Lips",
    organization: "Fabulous Paris",
    date: "24 février 2023",
    image: "/certifications/fabulous-candy-lips-certificate.jpeg",
    thumbnail: "/certifications/cropped/fabulous-candy-lips-certificate-crop.jpeg",
  },
  {
    id: 6,
    type: "Récompense",
    title: "Hollywood Best Hairstylist",
    organization: "Trophée professionnel",
    date: "Distinction",
    image: "/certifications/hollywood-best-hairstylist-award.jpeg",
    thumbnail: "/certifications/cropped/hollywood-best-hairstylist-award-crop.jpeg",
  },
]

export const nails = [
  { id: "nails-soft",  image: "/gallery/nails-roses-soft.jpg",  title: "Soft Rose Ombre" },
  { id: "nails-pearl", image: "/gallery/nails-roses-pearl.jpg", title: "Pearl Script" },
  { id: "nails-rouge", image: "/gallery/nails-ysl-rouge.jpg",   title: "Rouge Couture" },
]

export const about = {
  bio: "Sarra Chorfane est visagiste, maquilleuse et hairstyliste, active dans l'univers beauté depuis 1997 et basée à Tunis. Elle met son expertise au service de ses clientes avec une mise en beauté technique, raffinée et personnalisée.",
  biography:
    "Elle construit son expertise entre création artistique et perfectionnement continu: formations avancées à Beyrouth (2006, 2008, 2010), participation à des événements internationaux à Los Angeles (novembre 2015) et Bruxelles (novembre 2016), ainsi que des certifications professionnelles reconnues.",
  values: [
    "Écoute attentive de vos envies",
    "Utilisation de produits haut de gamme",
    "Respect de votre personnalité",
    "Résultat naturel et sophistiqué",
  ],
  milestones: [
    "Début de carrière professionnelle en 1997",
    "Mondial Coiffure Beauté - Paris: 2002, 2004, 2005",
    "Formations spécialisées - Beyrouth: 2006, 2008, 2010",
    "Événement international - Los Angeles: novembre 2015",
    "Événement international - Bruxelles: novembre 2016",
  ],
  certifications: [
    "PhiBrows Artist - 2024",
    "Fabulous Paris Candy Lips - 2023",
    "Fabulous Paris BB Glow & Microneedling - 2020",
    "Keune Master Coupe - Couleur - 2017",
    "USA Hair Show Participation - 2014",
    "Hollywood Best Hairstylist - Distinction",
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

