export type ProductCategory =
  | "classic"
  | "premium"
  | "waterResistant"
  | "herringbone"
  | "modern"
  | "woodEffect";

export interface Product {
  id: string;
  category: ProductCategory;
  name: { sq: string; en: string };
  thickness: string;
  wearClass: string;
  color: { sq: string; en: string };
  desc: { sq: string; en: string };
  tone: string; // tailwind gradient tone for placeholder
}

export const products: Product[] = [
  {
    id: "oak-natura",
    category: "classic",
    name: { sq: "Lis Natura", en: "Oak Natura" },
    thickness: "8mm",
    wearClass: "AC4",
    color: { sq: "Bezhë e ngrohtë", en: "Warm beige" },
    desc: {
      sq: "Motiv klasik lisi me venat natyrale, ideal për dhoma ndenje dhe korridore.",
      en: "Classic oak grain with natural veining, ideal for living rooms and hallways.",
    },
    tone: "from-oak-light to-oak",
  },
  {
    id: "walnut-reserve",
    category: "premium",
    name: { sq: "Arrë Reserve", en: "Walnut Reserve" },
    thickness: "12mm",
    wearClass: "AC5",
    color: { sq: "Kafe e thellë", en: "Deep brown" },
    desc: {
      sq: "Trashësi e lartë dhe teksturë e krisur për një ndjesi luksoze nën këmbë.",
      en: "Extra thickness and an embossed texture for a luxury feel underfoot.",
    },
    tone: "from-oak-dark to-charcoal",
  },
  {
    id: "aqua-shield-grey",
    category: "waterResistant",
    name: { sq: "AquaShield Gri", en: "AquaShield Grey" },
    thickness: "10mm",
    wearClass: "AC5",
    color: { sq: "Gri hi", en: "Ash grey" },
    desc: {
      sq: "Sipërfaqe rezistente ndaj lagështisë, e përshtatshme për kuzhina dhe banjo.",
      en: "Moisture-resistant surface, well suited for kitchens and bathrooms.",
    },
    tone: "from-beige-dark to-charcoal-light",
  },
  {
    id: "chevron-noir",
    category: "herringbone",
    name: { sq: "Chevron Noir", en: "Chevron Noir" },
    thickness: "10mm",
    wearClass: "AC4",
    color: { sq: "Kafe e errët", en: "Dark walnut" },
    desc: {
      sq: "Motiv herringbone elegant që sjell karakter arkitektonik në çdo hapësirë.",
      en: "An elegant herringbone pattern that brings architectural character to any room.",
    },
    tone: "from-charcoal to-ink",
  },
  {
    id: "concrete-line",
    category: "modern",
    name: { sq: "Concrete Line", en: "Concrete Line" },
    thickness: "8mm",
    wearClass: "AC4",
    color: { sq: "Gri urban", en: "Urban grey" },
    desc: {
      sq: "Pamje betoni minimaliste për hapësira moderne dhe zyra.",
      en: "A minimalist concrete look for modern spaces and offices.",
    },
    tone: "from-beige to-oak-light",
  },
  {
    id: "smoked-ash",
    category: "woodEffect",
    name: { sq: "Hi i Tymosur", en: "Smoked Ash" },
    thickness: "9mm",
    wearClass: "AC4",
    color: { sq: "Gri e ngrohtë", en: "Warm smoke grey" },
    desc: {
      sq: "Efekt druri autentik me finish mat, i qëndrueshëm ndaj gërvishtjeve.",
      en: "Authentic wood effect with a matte finish, resistant to scratching.",
    },
    tone: "from-oak to-charcoal-light",
  },
  {
    id: "golden-oak",
    category: "classic",
    name: { sq: "Lis i Artë", en: "Golden Oak" },
    thickness: "8mm",
    wearClass: "AC3",
    color: { sq: "Ari i ngrohtë", en: "Warm gold" },
    desc: {
      sq: "Ton i gjallë lisi për hapësira që kërkojnë dritë dhe ngrohtësi.",
      en: "A vivid oak tone for spaces that call for light and warmth.",
    },
    tone: "from-gold-light to-gold-dark",
  },
  {
    id: "herringbone-oak",
    category: "herringbone",
    name: { sq: "Herringbone Lis", en: "Herringbone Oak" },
    thickness: "10mm",
    wearClass: "AC4",
    color: { sq: "Lis i mesëm", en: "Mid oak" },
    desc: {
      sq: "Kombinim i motivit tradicional herringbone me tonet natyrale të lisit.",
      en: "The traditional herringbone pattern combined with natural oak tones.",
    },
    tone: "from-oak-light to-oak-dark",
  },
];

export interface Project {
  id: string;
  category: "living" | "bedroom" | "office" | "commercial";
  title: { sq: string; en: string };
  location: string;
  tone: string;
}

export const projects: Project[] = [
  { id: "p1", category: "living", title: { sq: "Apartament në Tetovë", en: "Apartment in Tetovo" }, location: "Tetovë", tone: "from-oak-light to-beige-dark" },
  { id: "p2", category: "bedroom", title: { sq: "Shtëpi familjare, Gostivar", en: "Family Home, Gostivar" }, location: "Gostivar", tone: "from-beige to-oak" },
  { id: "p3", category: "office", title: { sq: "Zyra korporative, Shkup", en: "Corporate Office, Skopje" }, location: "Shkup", tone: "from-charcoal-light to-ink" },
  { id: "p4", category: "commercial", title: { sq: "Restorant, Tetovë", en: "Restaurant, Tetovo" }, location: "Tetovë", tone: "from-oak-dark to-charcoal" },
  { id: "p5", category: "living", title: { sq: "Vilë private, Gostivar", en: "Private Villa, Gostivar" }, location: "Gostivar", tone: "from-gold-light to-oak" },
  { id: "p6", category: "bedroom", title: { sq: "Apartament studenti, Tetovë", en: "Studio Apartment, Tetovo" }, location: "Tetovë", tone: "from-beige-dark to-oak-light" },
  { id: "p7", category: "commercial", title: { sq: "Dyqan modë, Shkup", en: "Fashion Store, Skopje" }, location: "Shkup", tone: "from-charcoal to-oak-dark" },
  { id: "p8", category: "office", title: { sq: "Hapësirë co-working, Tetovë", en: "Co-working Space, Tetovo" }, location: "Tetovë", tone: "from-oak to-beige" },
];

export interface Testimonial {
  id: string;
  name: string;
  city: string;
  quote: { sq: string; en: string };
}

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Blerim H.",
    city: "Tetovë",
    quote: {
      sq: "Ekipi erdhi në kohë, punoi me kujdes dhe dyshemeja duket më mirë se sa e kisha imagjinuar.",
      en: "The crew arrived on time, worked carefully, and the floor looks better than I imagined.",
    },
  },
  {
    id: "t2",
    name: "Elena S.",
    city: "Gostivar",
    quote: {
      sq: "Çmimi ishte pikërisht siç u tha në ofertë, pa surpriza gjatë punës.",
      en: "The price matched the quote exactly, no surprises during the work.",
    },
  },
  {
    id: "t3",
    name: "Arben K.",
    city: "Shkup",
    quote: {
      sq: "Na udhëzuan për zgjedhjen e laminatit të duhur për zyrën tonë me shumë trafik.",
      en: "They guided us to the right laminate for our high-traffic office.",
    },
  },
  {
    id: "t4",
    name: "Miranda T.",
    city: "Strugë",
    quote: {
      sq: "Instalimi u krye brenda një dite, pastrimi ishte perfekt pas punës.",
      en: "Installation was finished within a day, cleanup afterward was spotless.",
    },
  },
];
