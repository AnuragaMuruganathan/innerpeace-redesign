export const WA_NUMBER = "6281228792627";
export const wa = (text = "Hi Inner Peace") =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

export const NAV = [
  { href: "#approach", label: "Approach" },
  { href: "#direct", label: "Direct path" },
  { href: "#explorative", label: "Explorative path" },
  { href: "#training", label: "Training" },
  { href: "#about", label: "About" },
  { href: "#reviews", label: "Reviews" },
  { href: "#contact", label: "Contact" },
] as const;

export const CONTACT = {
  email: "pasolympia@gmail.com",
  phone: "+62 812 2879 2627",
  phoneHref: "tel:+6281228792627",
  address: "Denpasar Selatan",
};

export const SOCIAL = [
  { href: "https://www.instagram.com/innerpeaceid/", label: "Instagram" },
  { href: "https://www.linkedin.com/in/pasolympia/", label: "LinkedIn" },
  { href: "https://www.udemy.com/user/andreas-pasolympia/", label: "Udemy" },
];

export const REVIEW_LINKS = {
  google: "https://search.google.com/local/reviews?placeid=ChIJDXv_yZ5B0i0Ra89Fk_EUnVw",
  tripadvisor:
    "https://www.tripadvisor.co.uk/Attraction_Review-g297694-d23827836-Reviews-Inner_Peace_Meditation_Teacher_Bali-Denpasar_Bali.html",
};

export const QUOTES = [
  "Every human being possesses an innate goodness, and the journey of life is ultimately about rediscovering and embracing that goodness within.",
  "At the heart of all healing lies the opening of a sacred space, where what needs to unfold can be allowed to emerge naturally, transform, and be held with compassion.",
  "Life is a journey of recognizing openness and flowing with it, aligning ourselves with the natural rhythm of existence.",
  "I believe in the delicate balance of being aware yet relaxed, and relaxing while staying aware, a harmonious dance between presence and ease.",
  "The key to life is balance, a dance between wisdom and compassion. True growth arises when insight is guided by love, and love is rooted in understanding.",
  "Life is about rediscovering the art of being, not just doing. When we connect with the stillness of being, our actions naturally flow.",
  "How can we love if we do not understand? How can we understand if we do not listen? And how can we truly listen if we are not fully present and aware?",
  "Let go, but don’t give up. Drop everything, but do not lose yourself. Surrender, yet remain fully aware.",
  "Everything is a manifestation of sacred reality, a reflection of the divine essence within and around us.",
  "Each moment is irreplaceable, and through mindfulness, we can allow it to reveal the natural love inherent in all phenomena.",
];

export const REVIEWS = [
  { q: "I feel lighter and more clear headed now, and I can see the positive ripple effects of the practice are ongoing.", n: "Sara Caputo", s: "Google" },
  { q: "They have a gift for breaking down complex concepts and making them easy to understand.", n: "Rena Ramires", s: "Tripadvisor" },
  { q: "Two rare and wonderful souls; kind, caring, connected, sensitive and encouraging.", n: "Alicia T", s: "Tripadvisor" },
  { q: "The honesty, integrity, and authenticity I experienced are incredibly rare.", n: "Kholoud Shedid", s: "Google" },
  { q: "Their approach is flexible and really focuses on my needs.", n: "Helena F-Plat", s: "Google" },
  { q: "Each session has been truly eye-opening and transformative for both my heart and mind.", n: "Adeline Winardi", s: "Google" },
];

/** Shown full-screen at the end of the hero dive; left out of the contact rotation so it isn't repeated. */
export const DIVE_QUOTE = QUOTES[7];
export const ROTATING_QUOTES = QUOTES.filter((q) => q !== DIVE_QUOTE);
