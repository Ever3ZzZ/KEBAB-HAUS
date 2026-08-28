export const CATEGORIES = [
  "Drehspie\u00df",
  "Boxen & Snacks",
  "Vegetarisch",
  "Pizza",
  "Salate",
  "Getr\u00e4nke",
] as const

export type Category = (typeof CATEGORIES)[number]

export type MenuItem = {
  /** Nummer auf der Karte (Getr\u00e4nke haben keine). */
  no?: string
  name: string
  desc?: string
  price?: string
  category: Category
  img?: string
  alt?: string
}

/**
 * Komplette digitalisierte Speisekarte.
 * Preise/Beschreibungen hier zentral pflegen \u2014 die Website liest nur diese Liste.
 */
export const menuItems: MenuItem[] = [
  // ---------- Drehspie\u00df (Kalb- & Putenfleisch) ----------
  { no: "01", name: "Drehspie\u00df im Fladenbrot", desc: "Mit Salat, Zwiebeln, Tomaten, Rotkohl und Kr\u00e4uterso\u00dfe", price: "8,00\u00a0\u20ac", category: "Drehspie\u00df", img: "/img/doner-close.jpg", alt: "D\u00f6ner im Fladenbrot, frisch belegt" },
  { no: "02", name: "Drehspie\u00df im Fladenbrot mit Weichk\u00e4se", desc: "Mit Weichk\u00e4se, Salat, Zwiebeln, Tomaten, Rotkohl und Kr\u00e4uterso\u00dfe", price: "9,50\u00a0\u20ac", category: "Drehspie\u00df", img: "/img/doner-cabbage.jpg", alt: "D\u00f6ner mit Rotkohl und Weichk\u00e4se" },
  { no: "03", name: "XL Drehspie\u00df im Fladenbrot", desc: "Mit extra viel Drehspie\u00dffleisch, Salat, Zwiebeln, Tomaten, Rotkohl und Kr\u00e4uterso\u00dfe", price: "9,50\u00a0\u20ac", category: "Drehspie\u00df", img: "/img/doner-orange.jpg", alt: "XL D\u00f6ner mit scharfer So\u00dfe" },
  { no: "04", name: "Drehspie\u00df Rolle", desc: "Mit Drehspie\u00dffleisch, Salat, Rotkohl, Zwiebeln, Tomaten und Kr\u00e4uterso\u00dfe", price: "8,50\u00a0\u20ac", category: "Drehspie\u00df", img: "/img/promo-durum.jpg", alt: "D\u00fcr\u00fcm Rolle mit Drehspie\u00dffleisch" },
  { no: "05", name: "Drehspie\u00df Rolle mit Weichk\u00e4se", desc: "Mit Salat, Rotkohl, Zwiebeln, Tomaten und Kr\u00e4uterso\u00dfe", price: "9,50\u00a0\u20ac", category: "Drehspie\u00df" },
  { no: "06", name: "Lahmacun mit Drehspie\u00dffleisch", desc: "Mit Hackfleischso\u00dfe, Salat, Rotkohl, Zwiebeln, Tomaten und Kr\u00e4uterso\u00dfe", price: "13,50\u00a0\u20ac", category: "Drehspie\u00df" },
  { no: "07", name: "Drehspie\u00df Teller", desc: "Mit Pommes, gemischtem Salat, Rotkohl und Tzatziki", price: "14,50\u00a0\u20ac", category: "Drehspie\u00df", img: "/img/teller-wuerzburger.jpg", alt: "Drehspie\u00df Teller mit Pommes und Salat" },
  { no: "08", name: "Drehspie\u00df Spezialteller", desc: "Mit Pommes, gemischtem Salat, Rotkohl, Tzatziki und Weichk\u00e4se", price: "14,50\u00a0\u20ac", category: "Drehspie\u00df", img: "/img/teller-curry.jpg", alt: "Drehspie\u00df Spezialteller" },
  { no: "09", name: "Drehspie\u00df Reisteller", desc: "Mit Reis, gemischtem Salat, Rotkohl, Tzatziki und Weichk\u00e4se", price: "14,50\u00a0\u20ac", category: "Drehspie\u00df", img: "/img/teller-rice.jpg", alt: "Drehspie\u00df Teller mit Reis" },
  { no: "10", name: "Drehspie\u00df Portion", desc: "Drehspie\u00dffleisch mit Salat, Rotkohl und Tzatziki", price: "12,50\u00a0\u20ac", category: "Drehspie\u00df", img: "/img/teller-beer.jpg", alt: "Drehspie\u00df Portion mit Salat" },

  // ---------- Boxen & Snacks ----------
  { no: "11", name: "Drehspie\u00df Box", desc: "Mit Pommes oder Salat und So\u00dfe", price: "8,50\u00a0\u20ac", category: "Boxen & Snacks", img: "/img/box-fries.jpg", alt: "Drehspie\u00df Box mit Pommes, Ketchup und Mayo" },
  { no: "12", name: "Drehspie\u00df Box XL", desc: "Nur mit Drehspie\u00dffleisch", price: "13,00\u00a0\u20ac", category: "Boxen & Snacks", img: "/img/box-xl.jpg", alt: "Drehspie\u00df Box XL mit extra viel Fleisch und Kr\u00e4uterso\u00dfe" },
  { no: "13", name: "Lahmacun", desc: "Mit Hackfleischso\u00dfe, Salat, Rotkohl, Zwiebeln und Kr\u00e4uterso\u00dfe", price: "8,00\u00a0\u20ac", category: "Boxen & Snacks" },
  { no: "14", name: "Chicken Nuggets", desc: "6 St\u00fcck, mit Ketchup oder Mayo", price: "4,50\u00a0\u20ac", category: "Boxen & Snacks", img: "/img/nuggets.jpg", alt: "Chicken Nuggets mit Ketchup-Dip" },
  { no: "15", name: "Chicken Nuggets Teller", desc: "7 St\u00fcck Chicken Nuggets mit Pommes und Salat, Ketchup und Mayo", price: "10,00\u00a0\u20ac", category: "Boxen & Snacks", img: "/img/nuggets-teller.jpg", alt: "Chicken Nuggets Teller mit Pommes, Salat und Dips" },

  // ---------- Vegetarisch ----------
  { no: "20", name: "Pommes", desc: "Mit Ketchup oder Mayo", price: "5,00\u00a0\u20ac", category: "Vegetarisch", img: "/img/pommes.jpg", alt: "Knusprige Pommes frites" },
  { no: "21", name: "Rolle Vegetarisch mit Weichk\u00e4se", desc: "Mit Salat, Rotkohl, Zwiebeln, Tomaten und Kr\u00e4uterso\u00dfe", price: "6,50\u00a0\u20ac", category: "Vegetarisch", img: "/img/rolle-veggie.jpg", alt: "Vegetarische Rolle mit Weichk\u00e4se, Tomaten und Salat" },
  { no: "22", name: "Brot Vegetarisch", desc: "Mit Salat, Rotkohl, Zwiebeln, Tomaten, Kr\u00e4uterso\u00dfe und Weichk\u00e4se", price: "6,50\u00a0\u20ac", category: "Vegetarisch" },
  { no: "23", name: "Falafel im Fladenbrot", desc: "Mit Salat, Rotkohl, Zwiebeln, Tomaten und Kr\u00e4uterso\u00dfe", price: "7,50\u00a0\u20ac", category: "Vegetarisch", img: "/img/promo-falafel.jpg", alt: "Falafel Rolle mit frischem Gem\u00fcse" },
  { no: "24", name: "Falafel Rolle", desc: "Mit Salat, Rotkohl, Zwiebeln, Tomaten und Kr\u00e4uterso\u00dfe", price: "8,00\u00a0\u20ac", category: "Vegetarisch", img: "/img/falafel-rolle.jpg", alt: "Falafel Rolle mit Tomaten, Salat und Kr\u00e4uterso\u00dfe" },
  { no: "25", name: "Falafel Teller", desc: "6 St\u00fcck Falafel mit gemischtem Salat, Rotkohl und Pommes", price: "12,50\u00a0\u20ac", category: "Vegetarisch", img: "/img/falafel-teller.jpg", alt: "Falafel Teller mit Pommes, Salat und Dip" },

  // ---------- Pizza (28 cm) ----------
  { no: "30", name: "Margherita", desc: "Mit Tomatenso\u00dfe und K\u00e4se", price: "9,50\u00a0\u20ac", category: "Pizza", img: "/img/margherita.jpg", alt: "Pizza Margherita mit Basilikum" },
  { no: "31", name: "Funghi", desc: "Mit Pilzen", price: "10,50\u00a0\u20ac", category: "Pizza", img: "/img/funghi.jpg", alt: "Pizza Funghi mit Champignons" },
  { no: "32", name: "Salami", desc: "Mit w\u00fcrziger Rindersalami", price: "11,00\u00a0\u20ac", category: "Pizza", img: "/img/salami.jpg", alt: "Pizza Salami" },
  { no: "33", name: "Peperoniwurst", desc: "Mit Peperoniwurst", price: "11,00\u00a0\u20ac", category: "Pizza", img: "/img/peperoniwurst.jpg", alt: "Pizza Peperoniwurst" },
  { no: "34", name: "Schinken", desc: "Mit Schinken", price: "10,50\u00a0\u20ac", category: "Pizza", img: "/img/schinken.jpg", alt: "Pizza Schinken" },
  { no: "35", name: "Salami \u2013 Pilze", desc: "Mit Salami und Pilzen", price: "11,50\u00a0\u20ac", category: "Pizza", img: "/img/salami-pilze.jpg", alt: "Pizza Salami und Pilze" },
  { no: "36", name: "Schinken \u2013 Pilze", desc: "Mit Schinken und Pilzen", price: "11,50\u00a0\u20ac", category: "Pizza", img: "/img/schinken-pilze.jpg", alt: "Pizza Schinken und Pilze" },
  { no: "37", name: "Hawaii", desc: "Mit Schinken und Ananas", price: "11,00\u00a0\u20ac", category: "Pizza", img: "/img/hawaii.jpg", alt: "Pizza Hawaii mit Ananas und Schinken" },
  { no: "38", name: "Salami \u2013 Schinken", desc: "Mit Salami und Schinken", price: "11,50\u00a0\u20ac", category: "Pizza", img: "/img/salami-schinken.jpg", alt: "Pizza Salami und Schinken" },
  { no: "39", name: "Salami \u2013 Schinken \u2013 Pilze", desc: "Mit Salami, Schinken und Pilzen", price: "11,50\u00a0\u20ac", category: "Pizza", img: "/img/salami-schinken-pilze.jpg", alt: "Pizza Salami, Schinken und Pilze" },
  { no: "40", name: "Salami \u2013 Peperoni", desc: "Mit Salami, Peperoni und Pilzen", price: "11,00\u00a0\u20ac", category: "Pizza", img: "/img/salami-peperoni.jpg", alt: "Pizza Salami und Peperoni" },
  { no: "41", name: "Kebap Haus Pizza", desc: "Mit Drehspie\u00dffleisch", price: "11,00\u00a0\u20ac", category: "Pizza", img: "/img/kebap-haus-pizza.jpg", alt: "Kebap Haus Pizza mit Drehspie\u00dffleisch und Knoblauchso\u00dfe" },
  { no: "42", name: "Prechtl Pizza", desc: "Mit Peperoni und Pilzen, scharf", price: "11,00\u00a0\u20ac", category: "Pizza", img: "/img/prechtl-pizza.jpg", alt: "Prechtl Pizza mit Peperoni und Pilzen" },
  { no: "43", name: "Drehspie\u00df Pizza", desc: "Mit Drehspie\u00dffleisch, Peperoniwurst, Weichk\u00e4se, Peperoni und Knoblauch-\u00d6l", price: "12,00\u00a0\u20ac", category: "Pizza", img: "/img/drehspiess-pizza.jpg", alt: "Drehspie\u00df Pizza mit Kr\u00e4uterso\u00dfe" },
  { no: "44", name: "Spezial", desc: "Mit Schinken, Salami, Peperoni, Pilzen und Paprika", price: "11,50\u00a0\u20ac", category: "Pizza", img: "/img/pizza-sauce.jpg", alt: "Pizza Spezial mit Gem\u00fcse und So\u00dfe" },
  { no: "45", name: "La Maggiore", desc: "Mit Salami und Peperoniwurst", price: "11,50\u00a0\u20ac", category: "Pizza" },
  { no: "46", name: "Mafia", desc: "Mit Schinken, Zwiebeln, Knoblauch-\u00d6l und scharfen Peperoni", price: "11,50\u00a0\u20ac", category: "Pizza" },
  { no: "47", name: "Thunfisch", desc: "Mit Thunfisch und Zwiebeln", price: "10,50\u00a0\u20ac", category: "Pizza" },
  { no: "48", name: "Milano", desc: "Mit Salami, Paprika und Peperoni", price: "11,50\u00a0\u20ac", category: "Pizza" },
  { no: "49", name: "Diavolo", desc: "Mit Weichk\u00e4se, frischen Champignons, Paprika und Peperoni", price: "11,50\u00a0\u20ac", category: "Pizza" },
  { no: "50", name: "Perino", desc: "Mit Peperoniwurst, Peperoni, Zwiebeln und Knoblauch-\u00d6l", price: "11,50\u00a0\u20ac", category: "Pizza" },

  // ---------- Salate ----------
  { no: "55", name: "Gemischter Salat", desc: "Mit Weichk\u00e4se, Tomaten, Eisbergsalat, Gurken, Rotkohl und Zwiebeln", price: "8,00\u00a0\u20ac", category: "Salate" },
  { no: "56", name: "Thunfisch Salat", desc: "Mit Salat, Rotkohl, Thunfisch und K\u00e4se", price: "8,50\u00a0\u20ac", category: "Salate" },

  // ---------- Getr\u00e4nke ----------
  { name: "Weizenhefe", desc: "0,5 l", price: "3,50\u00a0\u20ac", category: "Getr\u00e4nke" },
  { name: "Pils", desc: "0,5 l", price: "3,50\u00a0\u20ac", category: "Getr\u00e4nke" },
  { name: "Radler", desc: "0,5 l", price: "3,50\u00a0\u20ac", category: "Getr\u00e4nke" },
  { name: "Alkoholfreies Bier", desc: "0,5 l", price: "3,50\u00a0\u20ac", category: "Getr\u00e4nke" },
  { name: "Coca-Cola", desc: "0,33 l \u00b7 auch als Cola Light", price: "2,50\u00a0\u20ac", category: "Getr\u00e4nke" },
  { name: "Fanta", desc: "0,33 l", price: "2,50\u00a0\u20ac", category: "Getr\u00e4nke" },
  { name: "Sprite", desc: "0,33 l", price: "2,50\u00a0\u20ac", category: "Getr\u00e4nke" },
  { name: "Uluda\u011f", desc: "0,33 l", price: "2,50\u00a0\u20ac", category: "Getr\u00e4nke" },
  { name: "Apfelschorle", desc: "0,33 l", price: "2,50\u00a0\u20ac", category: "Getr\u00e4nke" },
  { name: "Wasser", desc: "0,5 l", price: "2,00\u00a0\u20ac", category: "Getr\u00e4nke" },
  { name: "Ayran", desc: "0,25 l", price: "2,00\u00a0\u20ac", category: "Getr\u00e4nke" },
]

/** Die 5 Bestseller f\u00fcr die \u201eKlassiker\u201c-Sektion. */
export const signatureCards = [
  { img: "/img/promo-pita.jpg", alt: "D\u00f6ner im Fladenbrot", tag: "Der Klassiker", name: "Drehspie\u00df im Fladenbrot", price: "8,00\u00a0\u20ac", delay: 0 },
  { img: "/img/promo-durum.jpg", alt: "D\u00fcr\u00fcm Rolle mit Drehspie\u00dffleisch", tag: "Der Handliche", name: "Drehspie\u00df Rolle", price: "8,50\u00a0\u20ac", delay: 0.1 },
  { img: "/img/teller-rice.jpg", alt: "Drehspie\u00df Teller mit Reis", tag: "Der Sattmacher", name: "Drehspie\u00df Teller", price: "14,50\u00a0\u20ac", delay: 0.2 },
  { img: "/img/pizza-sliced.jpg", alt: "Drehspie\u00df Pizza", tag: "Haus-Spezialit\u00e4t", name: "Drehspie\u00df Pizza", price: "12,00\u00a0\u20ac", delay: 0.3 },
  { img: "/img/promo-falafel.jpg", alt: "Falafel im Fladenbrot", tag: "Vegetarisch", name: "Falafel im Fladenbrot", price: "7,50\u00a0\u20ac", delay: 0.4 },
]

export type GalleryItem = {
  img: string
  alt: string
  caption: string
}

/** Slides f\u00fcr den Galerie-Slider. */
export const galleryItems: GalleryItem[] = [
  { img: "/img/doner-close.jpg", alt: "D\u00f6ner im Fladenbrot, frisch belegt", caption: "Frisch belegt" },
  { img: "/img/pizza-garlic.jpg", alt: "Pizza mit Knoblauchso\u00dfe", caption: "Aus dem Steinofen" },
  { img: "/img/teller-wuerzburger.jpg", alt: "Drehspie\u00df Teller mit Bier", caption: "Feierabend-Teller" },
  { img: "/img/kitchen.jpg", alt: "Frische Zutaten an der Theke", caption: "T\u00e4glich frisches Gem\u00fcse" },
  { img: "/img/doner-cabbage.jpg", alt: "D\u00f6ner mit Rotkohl und Weichk\u00e4se", caption: "Der Klassiker" },
  { img: "/img/pizza-sauce.jpg", alt: "Pizza mit Tzatziki und Gem\u00fcse", caption: "Hausgemachte So\u00dfen" },
  { img: "/img/teller-curry.jpg", alt: "Drehspie\u00df Teller mit Curry-Pommes", caption: "Curry-Pommes" },
  { img: "/img/doner-orange.jpg", alt: "D\u00f6ner mit scharfer So\u00dfe", caption: "Mit scharfer So\u00dfe" },
  { img: "/img/teller-beer.jpg", alt: "Drehspie\u00df Teller mit Salat", caption: "Immer frisch" },
  { img: "/img/promo-fries.jpg", alt: "Pommes mit Drehspie\u00dffleisch und So\u00dfe", caption: "Loaded Fries" },
]
