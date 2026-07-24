import type { Product } from "@/types/product";

/**
 * NAYA product catalogue (fictional).
 * Image paths reference real files in /public/images — verified by hand.
 */
export const products: Product[] = [
  // ------------------------------------------------------------- Skincare
  {
    id: "naya-001",
    name: "Gentle Daily Cleanser",
    slug: "gentle-daily-cleanser",
    category: "Skincare",
    price: 8500,
    image: "/images/Daily-cleanser.jfif",
    shortDescription:
      "A soft, low-foam cleanser that lifts away dirt and oil without stripping your skin.",
    description:
      "Start and end the day with a cleanser designed for real life in a warm climate. The gentle, low-foam formula removes sweat, sunscreen, and everyday buildup while helping skin keep its natural moisture. Suitable for daily use, morning and night.",
    benefits: [
      "Cleanses without a tight, stripped feeling",
      "Helps maintain the skin's moisture balance",
      "Rinses clean with no filmy residue",
      "Gentle enough for daily use",
    ],
    suitableFor: ["All skin types", "Sensitive skin", "Daily morning and evening use"],
    howToUse:
      "Massage a small amount onto damp skin for about 30 seconds, then rinse with lukewarm water. Use morning and evening.",
    ingredients: ["Aqua", "Coco-Glucoside", "Glycerin", "Aloe Barbadensis Leaf Juice", "Panthenol", "Chamomile Extract"],
    featured: true,
    isNew: false,
    inStock: true,
  },
  {
    id: "naya-002",
    name: "Vitamin C Brightening Serum",
    slug: "vitamin-c-brightening-serum",
    category: "Skincare",
    price: 15500,
    image: "/images/vitaminc-brightening-serum.avif",
    shortDescription:
      "A lightweight vitamin C serum designed to support a brighter, more even-looking complexion.",
    description:
      "A daily serum built around a stabilised form of vitamin C. Used consistently, it helps support a brighter, more even-looking skin tone and leaves skin feeling smooth and refreshed. Layers easily under moisturizer and sunscreen.",
    benefits: [
      "Helps support a brighter-looking complexion",
      "Designed to improve the look of uneven tone over time",
      "Lightweight texture that absorbs quickly",
      "Pairs well with daily sunscreen",
    ],
    suitableFor: ["Dull-looking skin", "Uneven-looking tone", "Morning routines"],
    howToUse:
      "Apply 3–4 drops to clean, dry skin in the morning before moisturizer. Follow with SPF during the day.",
    ingredients: ["Aqua", "Sodium Ascorbyl Phosphate", "Glycerin", "Hyaluronic Acid", "Ferulic Acid", "Vitamin E"],
    featured: true,
    isNew: true,
    inStock: true,
  },
  {
    id: "naya-003",
    name: "Hydrating Face Moisturizer",
    slug: "hydrating-face-moisturizer",
    category: "Skincare",
    price: 12000,
    image: "/images/hydrating-facial-moisturizer.avif",
    shortDescription:
      "A daily moisturizer that leaves skin feeling soft, comfortable, and hydrated — never greasy.",
    description:
      "A breathable daily moisturizer that delivers lasting hydration without heaviness. Designed to leave skin feeling soft and comfortable through hot days and air-conditioned rooms alike. Works for all genders as a simple everyday step.",
    benefits: [
      "Leaves skin feeling hydrated and comfortable",
      "Lightweight, non-greasy finish",
      "Helps support the skin barrier",
      "Sits well under sunscreen",
    ],
    suitableFor: ["All skin types", "Daily use", "Anyone building a simple routine"],
    howToUse:
      "Smooth a pea-sized amount over face and neck after cleansing, morning and night.",
    ingredients: ["Aqua", "Glycerin", "Squalane", "Niacinamide", "Ceramide NP", "Shea Butter"],
    featured: false,
    isNew: false,
    inStock: true,
  },
  {
    id: "naya-004",
    name: "SPF 50 Daily Sunscreen",
    slug: "spf-50-daily-sunscreen",
    category: "Skincare",
    price: 13500,
    image: "/images/spf-50-sunscreen.jfif",
    shortDescription:
      "Broad-spectrum SPF 50 protection with no heavy white cast, made for daily wear.",
    description:
      "Sunscreen is the one step everyone needs. This broad-spectrum SPF 50 is designed for daily wear on deeper and lighter skin tones alike, with a comfortable finish and no chalky white cast. Ideal as the last step of a morning routine.",
    benefits: [
      "Broad-spectrum SPF 50 protection",
      "Designed to leave no white cast",
      "Comfortable, non-sticky daily finish",
      "Helps protect skin during daily sun exposure",
    ],
    suitableFor: ["All skin tones and types", "Daily outdoor exposure", "Final morning-routine step"],
    howToUse:
      "Apply generously to face and neck as the last step of your morning routine, at least 15 minutes before sun exposure. Reapply every 2–3 hours in direct sun.",
    ingredients: ["Aqua", "Homosalate", "Ethylhexyl Salicylate", "Butyl Methoxydibenzoylmethane", "Glycerin", "Vitamin E"],
    featured: true,
    isNew: false,
    inStock: true,
  },

  // ------------------------------------------------------------ Hair Care
  {
    id: "naya-005",
    name: "Nourishing Hair Growth Oil",
    slug: "nourishing-hair-growth-oil",
    category: "Hair Care",
    price: 9500,
    image: "/images/hair-growth-oil.webp",
    shortDescription:
      "A blend of natural oils designed to nourish the scalp and support healthy-looking hair.",
    description:
      "A concentrated blend of castor, coconut, and rosemary-infused oils designed to nourish the scalp and support the look of fuller, healthier hair. Works on natural hair, locs, braids, and beards.",
    benefits: [
      "Nourishes the scalp and hair strands",
      "Helps support healthy-looking hair over time",
      "Adds softness and natural shine",
      "Also suitable for beard care",
    ],
    suitableFor: ["Natural hair", "Braids and protective styles", "Beards", "Dry scalp"],
    howToUse:
      "Apply a few drops to the scalp and massage gently 2–3 times a week, or use as a daily sheen for lengths and beards.",
    ingredients: ["Ricinus Communis (Castor) Seed Oil", "Cocos Nucifera (Coconut) Oil", "Rosmarinus Officinalis Extract", "Simmondsia Chinensis (Jojoba) Seed Oil", "Vitamin E"],
    featured: true,
    isNew: false,
    inStock: true,
  },
  {
    id: "naya-006",
    name: "Moisture Repair Shampoo",
    slug: "moisture-repair-shampoo",
    category: "Hair Care",
    price: 10500,
    image: "/images/moisture-repair-shampoo.jpg",
    shortDescription:
      "A sulphate-free shampoo that cleanses thoroughly while keeping hair soft and moisturised.",
    description:
      "A gentle, sulphate-free shampoo that removes buildup from products, sweat, and city dust without leaving hair dry or brittle. Designed for textured and chemically-treated hair that needs its moisture protected.",
    benefits: [
      "Cleanses without stripping moisture",
      "Leaves hair feeling soft and manageable",
      "Helps reduce the feeling of dryness after washing",
      "Suitable for weekly wash days",
    ],
    suitableFor: ["Textured hair", "Chemically-treated hair", "Dry or brittle hair"],
    howToUse:
      "Massage into wet hair and scalp, lather gently, and rinse thoroughly. Repeat if needed, then follow with the Deep Conditioning Hair Mask.",
    ingredients: ["Aqua", "Cocamidopropyl Betaine", "Glycerin", "Shea Butter", "Aloe Barbadensis Leaf Juice", "Panthenol"],
    featured: false,
    isNew: false,
    inStock: true,
  },
  {
    id: "naya-007",
    name: "Deep Conditioning Hair Mask",
    slug: "deep-conditioning-hair-mask",
    category: "Hair Care",
    price: 11000,
    image: "/images/hair-mask.jfif",
    shortDescription:
      "A rich weekly treatment that deeply conditions dry, thirsty hair from root to tip.",
    description:
      "A rich, creamy mask for wash-day deep conditioning. Designed to soften dry, thirsty hair, improve manageability, and leave strands feeling stronger and easier to detangle.",
    benefits: [
      "Deeply conditions and softens hair",
      "Makes detangling easier",
      "Helps reduce the look of dryness and frizz",
      "Leaves hair with a healthy-looking shine",
    ],
    suitableFor: ["Dry hair", "Textured hair", "Weekly deep-conditioning routines"],
    howToUse:
      "After shampooing, apply generously from root to tip. Leave in for 15–20 minutes (with a shower cap for best results), then rinse thoroughly.",
    ingredients: ["Aqua", "Cetearyl Alcohol", "Shea Butter", "Honey Extract", "Argan Oil", "Hydrolyzed Wheat Protein"],
    featured: false,
    isNew: false,
    inStock: true,
  },
  {
    id: "naya-008",
    name: "Leave-In Conditioner",
    slug: "leave-in-conditioner",
    category: "Hair Care",
    price: 8000,
    image: "/images/leave-in-conditioner.webp",
    shortDescription:
      "A lightweight daily leave-in that keeps hair moisturised, soft, and easy to style.",
    description:
      "A lightweight cream that delivers daily moisture between wash days. Designed to soften strands, smooth frizz, and make styling easier without weighing hair down or leaving residue.",
    benefits: [
      "Daily moisture without heaviness",
      "Helps smooth the look of frizz",
      "Makes combing and styling easier",
      "Refreshes braids and protective styles",
    ],
    suitableFor: ["Daily styling", "Between wash days", "Braids and protective styles"],
    howToUse:
      "Apply a small amount to damp or dry hair, focusing on mid-lengths and ends. Style as usual. Use daily or as needed.",
    ingredients: ["Aqua", "Glycerin", "Behentrimonium Methosulfate", "Aloe Barbadensis Leaf Juice", "Coconut Oil", "Panthenol"],
    featured: false,
    isNew: true,
    inStock: true,
  },

  // ------------------------------------------------------------ Body Care
  {
    id: "naya-009",
    name: "Shea Body Butter",
    slug: "shea-body-butter",
    category: "Body Care",
    price: 7500,
    image: "/images/shea-body-butter.jpg",
    shortDescription:
      "Rich, whipped shea butter that melts in and leaves skin deeply moisturised all day.",
    description:
      "Made with unrefined West African shea butter, this rich whipped body butter melts into skin and leaves it feeling deeply moisturised, smooth, and cared for — even through harmattan season.",
    benefits: [
      "Deep, long-lasting moisture",
      "Leaves skin feeling soft and smooth",
      "Helps relieve the feeling of dry, tight skin",
      "Rich texture that absorbs without a heavy film",
    ],
    suitableFor: ["Dry skin", "Harmattan season", "Elbows, knees, and rough patches", "All genders"],
    howToUse:
      "Warm a small amount between your palms and massage into damp skin after bathing, paying attention to dry areas.",
    ingredients: ["Butyrospermum Parkii (Shea) Butter", "Cocos Nucifera (Coconut) Oil", "Glycerin", "Vitamin E", "Vanilla Extract"],
    featured: true,
    isNew: false,
    inStock: true,
  },
  {
    id: "naya-010",
    name: "Exfoliating Body Scrub",
    slug: "exfoliating-body-scrub",
    category: "Body Care",
    price: 9000,
    image: "/images/exfoliating-body-scrub.jpg",
    shortDescription:
      "A sugar-based scrub that buffs away rough, dull skin and leaves the body soft and polished.",
    description:
      "A sugar-based body scrub that gently buffs away rough, dull-feeling skin. Designed to smooth areas prone to bumps and dryness, leaving the whole body feeling polished and refreshed.",
    benefits: [
      "Gently exfoliates rough, dull-feeling skin",
      "Leaves skin feeling smooth and refreshed",
      "Helps prep skin for body butter or lotion",
      "Rinses off cleanly",
    ],
    suitableFor: ["Rough or bumpy-feeling skin", "Pre-moisturising prep", "1–3 uses per week"],
    howToUse:
      "In the shower, massage onto damp skin in circular motions, then rinse. Use 1–3 times a week, followed by a moisturizer.",
    ingredients: ["Sucrose (Sugar)", "Cocos Nucifera (Coconut) Oil", "Sweet Almond Oil", "Glycerin", "Orange Peel Oil"],
    featured: false,
    isNew: false,
    inStock: true,
  },

  // ------------------------------------------------------------ Fragrance
  {
    id: "naya-011",
    name: "Everyday Eau de Parfum",
    slug: "everyday-eau-de-parfum",
    category: "Fragrance",
    price: 28000,
    image: "/images/everyday-eau-de-parfum.jpg",
    shortDescription:
      "A warm, easy-to-wear everyday fragrance with notes of citrus, amber, and soft musk.",
    description:
      "An easy, confident scent designed for daily wear — bright citrus up top, a warm amber heart, and a soft musk base that stays close to the skin. Polished enough for work, relaxed enough for the weekend.",
    benefits: [
      "Balanced scent designed for everyday wear",
      "Long-wearing eau de parfum concentration",
      "Stays pleasant and close to the skin",
    ],
    suitableFor: ["Daily wear", "Work and casual settings", "All genders"],
    howToUse:
      "Spray onto pulse points — wrists, neck, behind the ears. Do not rub. Reapply as desired.",
    ingredients: ["Alcohol Denat.", "Parfum", "Aqua", "Citrus Aurantium Peel Oil", "Amber Accord", "Musk Accord"],
    featured: false,
    isNew: false,
    inStock: true,
  },
  {
    id: "naya-012",
    name: "Fresh Body Spray",
    slug: "fresh-body-spray",
    category: "Fragrance",
    price: 6500,
    image: "/images/body-spray.jpg",
    shortDescription:
      "A light, clean body spray for an instant refresh at any point in the day.",
    description:
      "A light, clean-smelling body mist made for hot afternoons, post-gym refreshes, and quick top-ups between meetings. Subtle enough to layer with your main fragrance.",
    benefits: [
      "Instant, light refresh",
      "Subtle scent that layers well",
      "Convenient for bags and desks",
    ],
    suitableFor: ["Post-workout refresh", "Layering with perfume", "Everyday top-ups"],
    howToUse:
      "Hold about 15cm from the body and spray lightly over skin or clothing whenever you need a refresh.",
    ingredients: ["Aqua", "Alcohol Denat.", "Parfum", "Glycerin", "Green Tea Extract"],
    featured: false,
    isNew: true,
    inStock: true,
  },
  {
    id: "naya-013",
    name: "Unisex Signature Fragrance",
    slug: "unisex-signature-fragrance",
    category: "Fragrance",
    price: 32000,
    image: "/images/unisex-signature-perfume.webp",
    shortDescription:
      "NAYA's signature unisex scent — woody, warm, and quietly memorable on anyone.",
    description:
      "Our signature scent, designed to sit beautifully on any skin. Woody notes of cedar and vetiver are warmed by spiced cardamom and a smooth vanilla base — a fragrance that feels personal rather than loud.",
    benefits: [
      "Genuinely unisex, designed for all skin chemistries",
      "Distinctive woody-warm character",
      "Long-wearing signature scent",
    ],
    suitableFor: ["Anyone who wants one signature scent", "Evenings and special occasions", "Gifting"],
    howToUse:
      "Apply to pulse points after moisturising for the longest wear. A little goes a long way.",
    ingredients: ["Alcohol Denat.", "Parfum", "Cedarwood Oil", "Vetiver Oil", "Cardamom Seed Oil", "Vanilla Extract"],
    featured: true,
    isNew: true,
    inStock: true,
  },

  // -------------------------------------------------- Hygiene & Grooming
  {
    id: "naya-014",
    name: "Daily Fresh Shower Gel",
    slug: "daily-fresh-shower-gel",
    category: "Hygiene & Grooming",
    price: 5500,
    image: "/images/daily-fresh-shower-gel.png",
    shortDescription:
      "An energising daily body wash that cleans thoroughly and rinses off fresh, never dry.",
    description:
      "A daily shower gel with a crisp, energising scent. Cleans away sweat and the day's buildup while helping skin keep its moisture, so you step out feeling fresh — not tight or dry.",
    benefits: [
      "Thorough, refreshing daily cleanse",
      "Helps maintain skin moisture while washing",
      "Crisp scent that doesn't linger too long",
      "Suitable for morning and evening showers",
    ],
    suitableFor: ["Daily use", "All skin types", "The whole household"],
    howToUse:
      "Work a small amount into a lather on a sponge or palms, wash, and rinse thoroughly.",
    ingredients: ["Aqua", "Cocamidopropyl Betaine", "Sodium Lauroyl Sarcosinate", "Glycerin", "Mentha Piperita (Peppermint) Oil", "Aloe Barbadensis Leaf Juice"],
    featured: false,
    isNew: false,
    inStock: true,
  },
  {
    id: "naya-015",
    name: "Gentle Deodorant",
    slug: "gentle-deodorant",
    category: "Hygiene & Grooming",
    price: 4500,
    image: "/images/gentle-deodorant.avif",
    shortDescription:
      "An aluminium-free deodorant that keeps you fresh all day and stays kind to sensitive skin.",
    description:
      "An aluminium-free deodorant designed to keep underarms feeling fresh through long, warm days. The gentle, baking-soda-free formula is kind to sensitive and freshly-shaved skin, with a soft, neutral scent.",
    benefits: [
      "Helps keep you feeling fresh all day",
      "Gentle on sensitive and freshly-shaved skin",
      "Aluminium-free, baking-soda-free formula",
      "Soft neutral scent for all genders",
    ],
    suitableFor: ["Sensitive skin", "Daily use", "All genders"],
    howToUse:
      "Apply 2–3 swipes to clean, dry underarms each morning. Reapply after workouts if needed.",
    ingredients: ["Caprylic/Capric Triglyceride", "Arrowroot Powder", "Magnesium Hydroxide", "Shea Butter", "Coconut Oil", "Vitamin E"],
    featured: false,
    isNew: false,
    inStock: true,
  },
];

/** Products flagged for the home-page featured section. */
export const featuredProducts = products.filter((p) => p.featured);

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
