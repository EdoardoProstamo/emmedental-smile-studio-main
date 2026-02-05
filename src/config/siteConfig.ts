/**
 * SITE THEME CONFIGURATION
 * Studio Dentistico Emmedental
 * 
 * Anti-Clone System Selections:
 * A) Palette: Premium Teal (bianco + turchese scuro + antracite)
 * B) Hero: Split layout (testo sinistra / immagine destra)
 * C) Servizi: Cards verticali con immagini
 * D) Elementi: Ombre soft e stile "card"
 * E) Gradienti: Solo su CTA
 * F) Ordine: Hero → Servizi → Punti di forza → Recensioni → FAQ → Contatti
 */

export const SITE_THEME = {
  palette: "premium-teal",
  heroStyle: "split-layout",
  servicesPresentation: "vertical-cards-with-images",
  graphicElements: "soft-shadows-card-style",
  gradients: "cta-only",
  sectionOrder: ["hero", "services", "strengths", "reviews", "faq", "contact"],
} as const;

export const SITE_CONFIG = {
  name: "Studio Dentistico Emmedental",
  shortName: "Emmedental",
  category: "Studio Dentistico",
  address: {
    street: "Via Carlo Rota, 64",
    postalCode: "20900",
    city: "Monza",
    province: "MB",
    country: "Italia",
    full: "Via Carlo Rota, 64 – 20900 Monza (MB), Italia",
  },
  phone: "+39 348 690 6177",
  phoneFormatted: "348 690 6177",
  vatNumber: "DA INSERIRE",
  googleMapsUrl: "https://maps.google.com/?q=Via+Carlo+Rota+64+Monza+MB+Italia",
  googleReviewsUrl: "DA INSERIRE",
  hours: [
    { day: "Lunedì", hours: "DA INSERIRE" },
    { day: "Martedì", hours: "DA INSERIRE" },
    { day: "Mercoledì", hours: "DA INSERIRE" },
    { day: "Giovedì", hours: "DA INSERIRE" },
    { day: "Venerdì", hours: "DA INSERIRE" },
    { day: "Sabato", hours: "Chiuso" },
    { day: "Domenica", hours: "Chiuso" },
  ],
  seo: {
    title: "Studio Dentistico Emmedental | Dentista a Monza",
    description: "Studio dentistico professionale a Monza. Implantologia, ortodonzia, sbiancamento e cure dentali. Prenota una visita al 348 690 6177.",
    keywords: ["dentista Monza", "studio dentistico Monza", "clinica dentale Monza", "implantologia Monza", "ortodonzia Monza"],
  },
} as const;

export const SERVICES = [
  {
    id: "igiene",
    title: "Igiene e Prevenzione",
    description: "Pulizia dentale professionale, controlli periodici e programmi di prevenzione per mantenere la salute del tuo sorriso.",
    image: "IgienePrevenzione.png",
  },
  {
    id: "implantologia",
    title: "Implantologia",
    description: "Soluzioni implantari moderne per sostituire i denti mancanti con risultati naturali e duraturi.",
    image: "Implantologia.png",
  },
  {
    id: "sbiancamento",
    title: "Sbiancamento Dentale",
    description: "Trattamenti professionali per un sorriso più luminoso e bianco in totale sicurezza.",
    image: "SbiancamentoDentale.png",
  },
  {
    id: "ortodonzia",
    title: "Ortodonzia",
    description: "Apparecchi tradizionali e invisibili per correggere l'allineamento dei denti a ogni età.",
    image: "service-orthodontics",
  },
  {
    id: "conservativa",
    title: "Odontoiatria Conservativa",
    description: "Trattamenti per carie, otturazioni estetiche e restauri dentali minimamente invasivi.",
    image: "OdontoiatriaConservativa.png",
  },
  {
    id: "endodonzia",
    title: "Endodonzia",
    description: "Cure canalari e devitalizzazioni con tecnologie moderne per salvare i denti danneggiati.",
    image: "service-implants",
  },
] as const;

export const STRENGTHS = [
  {
    icon: "shield",
    title: "Esperienza e Professionalità",
    description: "Team di professionisti qualificati con anni di esperienza nel settore odontoiatrico.",
  },
  {
    icon: "heart",
    title: "Approccio Personalizzato",
    description: "Ogni paziente riceve un piano di trattamento su misura per le proprie esigenze.",
  },
  {
    icon: "sparkles",
    title: "Tecnologie Moderne",
    description: "Attrezzature all'avanguardia per diagnosi precise e trattamenti efficaci.",
  },
  {
    icon: "clock",
    title: "Flessibilità Orari",
    description: "Appuntamenti flessibili per adattarci ai tuoi impegni quotidiani.",
  },
] as const;

export const REVIEWS = [
  {
    author: "Utente Google",
    rating: 5,
    text: "DA INSERIRE - Recensione reale dalla pagina Google",
    date: "DA INSERIRE",
  },
  {
    author: "Utente Google",
    rating: 5,
    text: "DA INSERIRE - Recensione reale dalla pagina Google",
    date: "DA INSERIRE",
  },
  {
    author: "Utente Google",
    rating: 5,
    text: "DA INSERIRE - Recensione reale dalla pagina Google",
    date: "DA INSERIRE",
  },
] as const;

export const FAQ = [
  {
    question: "Come posso prenotare un appuntamento?",
    answer: "Puoi prenotare un appuntamento chiamando il nostro studio al numero 348 690 6177. Saremo lieti di trovare l'orario più adatto alle tue esigenze.",
  },
  {
    question: "Quali forme di pagamento accettate?",
    answer: "Accettiamo pagamenti in contanti, bancomat, carte di credito e offriamo possibilità di rateizzazione per i trattamenti più importanti.",
  },
  {
    question: "È necessario prendere appuntamento per una prima visita?",
    answer: "Sì, consigliamo sempre di fissare un appuntamento per la prima visita in modo da poterti dedicare tutto il tempo necessario.",
  },
  {
    question: "Trattate anche le urgenze dentali?",
    answer: "Sì, cerchiamo sempre di gestire le urgenze nel più breve tempo possibile. Contattaci telefonicamente per comunicare la tua situazione.",
  },
] as const;
