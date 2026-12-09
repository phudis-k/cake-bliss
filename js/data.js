/* =========================================================
   CAKE BLISS — editable shop data
   Change prices, sizes, text and contact details here.
   ========================================================= */

window.SHOP = {
  // Your LINE Official Account ID (with the @). Placeholder — replace with yours.
  lineId: "@cakebliss",
  phone: "+66 00 000 0000",          // placeholder
  address: "Sukhumvit, Bangkok",      // placeholder
  hours: "Daily · 8:30 – 20:30",
  instagram: "cakebliss.bkk",         // placeholder

  // Sizes shared by every cake. Edit labels / servings here.
  sizes: [
    { id: "s", label: "Mini 3.5–4\"", detail: "≈ ½ lb · serves 1–2" },
    { id: "m", label: "M 5–6\"", detail: "≈ 1 lb · serves 4–6" },
    { id: "l", label: "L 8–9\"", detail: "≈ 2–2.5 lb · serves 10–14" }
  ],

  // Prices in Thai Baht, in the same order as `sizes`. PLACEHOLDER PRICES.
  cakes: [
    {
      id: "strawberry-shortcake",
      name: "Strawberry Shortcake",
      tagline: "Fluffy sponge, fresh cream & ripe strawberries",
      badge: "No.1 best seller",
      prices: [320, 670, 1170],
      image: "assets/strawberry-shortcake",
      alt: "Two-layer strawberry shortcake with whipped cream and fresh strawberries on a white cake stand",
      description:
        "Our signature cake. Light vanilla chiffon sponge layered with lightly sweetened fresh cream and juicy strawberries, finished with more berries and a sprig of mint.",
      details: [
        "Vanilla chiffon sponge, 2 layers",
        "Fresh whipped cream, lightly sweetened",
        "Fresh strawberries inside and on top",
        "Contains: egg, dairy, wheat"
      ],
      storage: [
        "Keep refrigerated at 2–4 °C as soon as it arrives.",
        "Best enjoyed within 2 days — fresh cream and fruit are at their best on day one.",
        "Take out 10–15 minutes before serving for the softest sponge.",
        "Do not freeze; the strawberries will weep when thawed."
      ]
    },
    {
      id: "chocolate-fudge",
      name: "Chocolate Fudge Cake",
      tagline: "Rich, dark & dripping with ganache",
      badge: "Chocolate lovers",
      prices: [320, 670, 1170],
      image: "assets/chocolate-fudge",
      alt: "Chocolate fudge layer cake with glossy ganache drips and chocolate curls",
      description:
        "Deep, moist chocolate layers sandwiched with silky fudge frosting and covered in a glossy dark-chocolate ganache, topped with chocolate curls and a dusting of cocoa.",
      details: [
        "Moist dark chocolate sponge, 2 layers",
        "Chocolate fudge filling & ganache drip",
        "Chocolate curls and cocoa dusting",
        "Contains: egg, dairy, wheat, soy"
      ],
      storage: [
        "Can sit at room temperature (in air-con) for up to 2 hours.",
        "Otherwise refrigerate and enjoy within 3 days.",
        "Leave out 20–30 minutes before serving so the ganache softens.",
        "Slices can be frozen, well wrapped, for up to 1 month."
      ]
    },
    {
      id: "matcha",
      name: "Matcha Cake",
      tagline: "Japanese matcha layers with soft cream",
      badge: "Not too sweet",
      prices: [320, 670, 1170],
      image: "assets/matcha",
      alt: "Tall matcha layer cake with a slice cut out showing green sponge and cream layers",
      description:
        "Five thin layers of fragrant matcha sponge with light matcha cream, finished with a generous dusting of ceremonial-grade matcha powder. Earthy, elegant and gently sweet.",
      details: [
        "Matcha sponge, 5 thin layers",
        "Light matcha cream filling",
        "Japanese matcha powder dusting",
        "Contains: egg, dairy, wheat"
      ],
      storage: [
        "Keep refrigerated at 2–4 °C, away from strong-smelling foods.",
        "Best within 2–3 days.",
        "Keep out of direct sunlight — matcha fades and loses its aroma in light.",
        "Re-dust with matcha before serving if you like it extra vivid."
      ]
    },
    {
      id: "mango-cream",
      name: "Mango Cream Cake",
      tagline: "Sweet Thai mango & fluffy vanilla cream",
      badge: "Thai favourite",
      prices: [320, 670, 1170],
      image: "assets/mango-cream",
      alt: "Mango cream layer cake topped with cubes of fresh mango and edible flowers",
      description:
        "Made with sweet, fragrant Thai mangoes. Soft vanilla sponge layered with mango cream and fresh mango, crowned with mango cubes and edible flowers.",
      details: [
        "Vanilla sponge, 3 layers",
        "Mango cream with fresh Thai mango",
        "Fresh mango cubes on top",
        "Contains: egg, dairy, wheat"
      ],
      storage: [
        "Keep refrigerated at 2–4 °C as soon as it arrives.",
        "Best enjoyed within 2 days while the mango is fresh.",
        "Take out 10 minutes before serving.",
        "Do not freeze."
      ]
    },
    {
      id: "blueberry-cheesecake",
      name: "Blueberry Cheesecake",
      tagline: "Creamy baked cheesecake, blueberry compote",
      badge: "Creamy & rich",
      prices: [320, 670, 1170],
      image: "assets/blueberry-cheesecake",
      alt: "Baked cheesecake topped with glossy blueberry compote dripping down the sides",
      description:
        "A creamy, gently tangy baked cheesecake on a buttery biscuit base, topped with a glossy homemade blueberry compote.",
      details: [
        "Baked cream-cheese filling",
        "Buttery biscuit base",
        "Homemade blueberry compote",
        "Contains: egg, dairy, wheat"
      ],
      storage: [
        "Keep refrigerated at 2–4 °C at all times.",
        "Enjoy within 3–4 days.",
        "Serve chilled — straight from the fridge is best.",
        "Can be frozen without the compote for up to 1 month."
      ]
    },
    {
      id: "red-velvet",
      name: "Red Velvet",
      tagline: "Velvety red layers & cream cheese frosting",
      badge: "Celebration pick",
      prices: [320, 670, 1170],
      image: "assets/red-velvet",
      alt: "Red velvet layer cake with cream cheese frosting and red velvet crumbs on top",
      description:
        "Soft, velvety red cocoa sponge layered with tangy cream cheese frosting, finished with piped rosettes and red velvet crumbs.",
      details: [
        "Red velvet cocoa sponge, 2 layers",
        "Cream cheese frosting",
        "Red velvet crumb topping",
        "Contains: egg, dairy, wheat"
      ],
      storage: [
        "Keep refrigerated at 2–4 °C.",
        "Best within 3 days.",
        "Take out 15–20 minutes before serving so the frosting is creamy.",
        "Slices can be frozen, well wrapped, for up to 1 month."
      ]
    }
  ],

  /* PLACEHOLDER REVIEWS — replace with real customer reviews before going live. */
  reviews: [
    { name: "Ploy S.", cake: "Strawberry Shortcake", text: "The sponge was so light and the strawberries were super fresh. Everyone at the party asked where I ordered it from!" },
    { name: "James W.", cake: "Chocolate Fudge Cake", text: "Rich but not too sweet — exactly how chocolate cake should be. Arrived perfectly packed even in the Bangkok heat." },
    { name: "Nong Fah", cake: "Matcha Cake", text: "Real matcha flavour, not artificial at all. The layers are beautiful when you cut it. Will order again for sure." },
    { name: "Mint K.", cake: "Mango Cream Cake", text: "Tastes like summer in Thailand. The mango was sweet and fragrant, and the cream was so soft." },
    { name: "Arisa T.", cake: "Blueberry Cheesecake", text: "Creamy, smooth and the blueberry topping is homemade you can tell. My new favourite cheesecake in Bangkok." },
    { name: "Daniel P.", cake: "Red Velvet", text: "Ordered for my wife's birthday. Beautiful cake, lovely cream cheese frosting, and ordering on LINE was really easy." }
  ],

  /* FAQ — edit questions and answers to match your real policies. */
  faq: [
    { q: "How far in advance should I order?", a: "We recommend ordering at least 1 day ahead. For L 8–9\" cakes or busy dates (weekends, holidays, Valentine's Day) please order 2–3 days in advance. Same-day orders may be possible — message us on LINE to check." },
    { q: "Do you deliver in Bangkok?", a: "Yes! We deliver across Bangkok through a courier such as Grab or LINE MAN, and the delivery fee depends on distance. You're also welcome to pick up your cake at our shop." },
    { q: "Which size should I choose?", a: "A Mini 3.5–4\" cake serves 1–2, M 5–6\" (about 1 lb) serves 4–6 and L 8–9\" (about 2–2.5 lb) serves 10–14. If you're unsure, tell us how many guests you have and we'll help you choose." },
    { q: "Can I add a message or candles?", a: "Of course. We can write a short message on a chocolate plaque for free, and candles are available on request. Just include the message when you order on LINE." },
    { q: "How do I keep my cake fresh?", a: "Most of our cakes contain fresh cream or fruit, so please refrigerate them at 2–4 °C as soon as possible — especially in Bangkok's heat. Each cake has its own storage tips in its details." },
    { q: "How do I pay?", a: "After confirming your order on LINE, you can pay by bank transfer or PromptPay. Your order is confirmed once we receive the payment." },
    { q: "Do your cakes contain allergens?", a: "Our cakes are made in a kitchen that handles egg, dairy, wheat, soy and nuts. Please let us know about any allergies before ordering and we'll advise you." },
    { q: "Can I change or cancel my order?", a: "Changes or cancellations can be made up to 24 hours before your pick-up or delivery time. Please contact us on LINE as soon as possible." }
  ]
};
