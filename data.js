"use strict";

const brand = {
  // Set the client's verified email before launch. An empty address keeps enquiries in draft-only mode.
  contactEmail: "",
};

const products = [
  {
    id: "golden-hour", name: "Golden Hour", family: "Woody", number: "01",
    tagline: "The warmth you wish would stay.", mood: "Warm. Radiant. A little nostalgic.",
    notes: ["Bergamot", "Amber", "Sandalwood"], top: "Bergamot & sweet orange", heart: "Amber & soft jasmine", base: "Sandalwood & vanilla",
    description: "The last light of the day, resting on your skin. Bright bergamot gives way to a gentle amber glow, settling into the comforting warmth of sandalwood. A quiet kind of radiance that stays close.",
    moment: "Slow evenings, open windows, and nowhere else to be.",
    color: "amber", badge: "THE SIGNATURE", sizes: ["30 ml", "50 ml", "100 ml"],
  },
  {
    id: "quiet-woods", name: "Quiet Woods", family: "Woody", number: "02",
    tagline: "Find your softer side of wild.", mood: "Earthy. Intimate. Perfectly grounded.",
    notes: ["Cedarwood", "Vetiver", "Moss"], top: "Juniper & black pepper", heart: "Cedarwood & vetiver", base: "Oakmoss & soft musk",
    description: "A path through the trees, still damp from the rain. Crisp juniper opens onto textured cedarwood and earthy vetiver, while soft moss brings everything gently back to the ground.",
    moment: "Long walks, a favourite sweater, a moment to yourself.",
    color: "green", badge: "THE QUIET ESCAPE", sizes: ["30 ml", "50 ml"],
  },
  {
    id: "fleur-de-peau", name: "Fleur de Peau", family: "Floral", number: "03",
    tagline: "A whisper, not a statement.", mood: "Soft. Airy. Effortlessly close.",
    notes: ["Rose", "Iris", "White musk"], top: "Pink pepper & pear", heart: "Rose petals & iris", base: "White musk & ambrette",
    description: "Fresh petals against bare skin. Delicate rose and powdery iris unfold slowly, softened by a veil of white musk. Familiar from the first moment, yet entirely your own.",
    moment: "Fresh linen, handwritten notes, and unhurried mornings.",
    color: "rose", badge: "SOFTLY YOURS", sizes: ["30 ml", "50 ml", "100 ml"],
  },
  {
    id: "saltwater", name: "Saltwater", family: "Fresh", number: "04",
    tagline: "A little closer to the coast.", mood: "Bright. Open. Beautifully free.",
    notes: ["Sea salt", "Neroli", "Driftwood"], top: "Sea salt & lemon zest", heart: "Neroli & sage", base: "Driftwood & mineral musk",
    description: "Sea air through an open window. A bright, mineral opening meets luminous neroli, then softens into sun-warmed driftwood. The feeling of taking a deeper breath.",
    moment: "Bare feet, a coastal breeze, and a horizon without an end.",
    color: "blue", badge: "A FRESH PERSPECTIVE", sizes: ["30 ml", "50 ml"],
  },
  {
    id: "after-rain", name: "After Rain", family: "Fresh", number: "05",
    tagline: "The world, beginning again.", mood: "Green. Dewy. Quietly uplifting.",
    notes: ["Green tea", "Fig leaf", "Petrichor"], top: "Green tea & lemon", heart: "Fig leaf & violet", base: "Petrichor accord & cedar",
    description: "The hush after a passing shower. Green tea and fig leaf bring a tender freshness, touched with the earthy scent of rain on warm ground. A small reset for the senses.",
    moment: "A new day, a clear mind, a garden waking up.",
    color: "sage", badge: "A MOMENT OF CLARITY", sizes: ["30 ml", "50 ml"],
  },
  {
    id: "velvet-dusk", name: "Velvet Dusk", family: "Floral", number: "06",
    tagline: "Let the evening unfold.", mood: "Velvety. Magnetic. A little mysterious.",
    notes: ["Jasmine", "Plum", "Tonka"], top: "Plum & pink pepper", heart: "Jasmine & violet", base: "Tonka bean & warm musk",
    description: "The day softens, the conversation deepens. Lush jasmine meets dark plum, wrapped in the velvety warmth of tonka. A floral with a little more mystery.",
    moment: "Dinner for two, low light, and one more song.",
    color: "plum", badge: "AFTER THE SUN", sizes: ["30 ml", "50 ml"],
  },
];
