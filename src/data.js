import {
  MessageCircle,
  FileUp,
  MapPin,
  Clock3,
  Search,
  Truck,
  Tags,
  ShieldCheck,
  Store,
  Link2,
  Rocket,
} from "lucide-react";

export const benefits = [
  [
    MessageCircle,
    "Direct WhatsApp Orders",
    "Keep 100% of every sale. Customers order directly through WhatsApp.",
  ],
  [
    FileUp,
    "Easy Prescription Upload",
    "Customers can share a photo or PDF straight from their phone.",
  ],
  [
    MapPin,
    "Local Trust & Google Ranking",
    "Help nearby customers find your store on Google and get directions.",
  ],
  [
    Clock3,
    "24/7 Medicine Inquiry",
    "Receive availability requests after hours and reply when you open.",
  ],
];
export const features = [
  [
    FileUp,
    "Prescription uploads",
    "Receive photos and PDFs via WhatsApp or email.",
  ],
  [
    MessageCircle,
    "WhatsApp quick orders",
    "Open a chat with the selected items in one tap.",
  ],
  [
    Search,
    "Searchable catalog",
    "Let customers look up medicines and OTC products.",
  ],
  [
    Truck,
    "Home delivery & pickup",
    "Offer the collection and delivery options you support.",
  ],
  [
    MapPin,
    "Store details & Google Maps",
    "Display your address, timings and an embedded map.",
  ],
  [
    Tags,
    "Offers & discounts",
    "Highlight promotions like 15% off chronic care products.",
  ],
  [
    ShieldCheck,
    "Speed & security",
    "Fast, mobile-friendly pages with SSL included.",
  ],
];
export const stores = [
  {
    tab: "Neighborhood Pharmacy",
    name: "Sharma Pharmacy",
    domain: "sharmapharmacy.in",
    title: ["Your health,", "our priority."],
    items: [
      "Vitamin C",
      "Digital thermometer",
      "First aid kit",
      "Paracetamol",
      "Hand sanitiser",
    ],
    hours: "8 am – 10 pm",
    city: "Pune",
  },
  {
    tab: "24x7 Medical & Surgical Store",
    name: "Metro Medical",
    domain: "metromedical.in",
    title: ["Open 24/7,", "here for you."],
    items: [
      "Surgical gloves",
      "Sterile gauze",
      "First aid kit",
      "Digital thermometer",
    ],
    hours: "Open 24 hours",
    city: "Mumbai",
  },
  {
    tab: "Ayurvedic & Wellness Store",
    name: "Tulsi Wellness",
    domain: "tulsiwellness.in",
    title: ["Everyday", "natural care."],
    items: ["Amla juice", "Tulsi tea", "Herbal soap", "Aloe vera gel"],
    hours: "9 am – 8 pm",
    city: "Jaipur",
  },
];
export const plans = [
  {
    name: "Free Demo",
    tag: "Try Before You Decide",
    price: "0",
    items: [
      "Custom preview of your store’s website",
      "Sample catalog and WhatsApp button preview",
      "Demo link within 24 hours",
      "No credit card or advance required",
    ],
    cta: "Request Free Demo",
    option: "Book Free Demo",
  },
  {
    name: "All-in-One Website Plan",
    tag: "Everything Included",
    price: "499",
    items: [
      "Live website for your medical store",
      "Prescription uploads",
      "Direct WhatsApp ordering",
      "Searchable OTC and medicine list",
      "Google Maps and store timings",
      "Free hosting, SSL and regular maintenance",
      "Priority WhatsApp support",
    ],
    cta: "Start at ₹499/mo + GST",
    option: "Start ₹499 + GST Plan",
  },
];
export const steps = [
  [
    Store,
    "Share your store details",
    "Send your store name, address and photos. It takes about five minutes.",
  ],
  [
    Link2,
    "Get your free demo",
    "Within 24 hours, open your personal link and try the site on your phone.",
  ],
  [
    Rocket,
    "Approve and go live",
    "Once you’re happy with the preview, launch for ₹499/month + GST.",
  ],
];
export const reviews = [
  [
    "Ravi Mehta",
    "Ahmedabad",
    "People used to call just to ask where we are. Now I send one link with directions and our opening hours.",
  ],
  [
    "Neha Kulkarni",
    "Pune",
    "Customers send their prescriptions before leaving home. We can get their orders ready for pickup.",
  ],
  [
    "Arjun Nair",
    "Kochi",
    "I sent our new shop timings on WhatsApp and the team updated the site the same day.",
  ],
];
export const faq = [
  [
    "How does the free demo work?",
    "Share your contact details below. We’ll collect your address and photos, then send a custom preview within 24 hours. You only pay if you decide to go live.",
  ],
  [
    "Will I receive a GST invoice?",
    "Yes. We provide a monthly invoice showing the ₹499 plan fee and 18% GST. Share your GSTIN for business billing.",
  ],
  [
    "Do you take a commission on orders?",
    "No. Orders go straight to your WhatsApp. You handle payment and keep the full sale.",
  ],
  [
    "How do I update offers or opening hours?",
    "Message our support team on WhatsApp with the changes and we’ll update your website as part of your plan.",
  ],
  [
    "Are the domain and hosting included?",
    "Hosting and SSL are included. We can connect your existing domain. If you need a new domain, we’ll confirm its registration and renewal costs before you decide.",
  ],
];
const whatsapp = "https://wa.me/918445631880?text=";
export const demoLink =
  whatsapp +
  encodeURIComponent(
    "Hi ChemistWeb! I'd like to book a free demo of a website for my medical store. Could you show me how WhatsApp orders and prescription uploads work?",
  );
