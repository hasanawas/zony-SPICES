/* =====================================================================
   ZONY SPICES — PRODUCTS & SHOP SETTINGS
   ---------------------------------------------------------------------
   This is the ONLY file you need to edit to change products or prices.

   • Add a product: copy one block { ... }, paste it, change the values.
   • Remove a product: delete its block (including the trailing comma).
   • Prices are in LKR, numbers only (no commas): 1250 not "1,250".
   • image  = small card photo  (assets/img/products/...)
     poster = full poster shown when a customer taps the product
   • name / desc have en (English), si (Sinhala), ta (Tamil).
     If si or ta is left empty, English is shown instead.
   • badge (optional): a short label such as "Bestseller" or "New".
   ===================================================================== */

window.ZONY_SETTINGS = {
  whatsapp: "94779099824",          // international format, no + or spaces
  phoneDisplay: "077 909 9824",
  email: "zonyspice@gmail.com",
  facebook: "https://www.facebook.com/100063614493170/",
  instagram: "https://www.instagram.com/zony_spices/",
  openHour: 9,                      // 9 AM  (24h clock, Sri Lanka time)
  closeHour: 23,                    // 11 PM
  pricesArePlaceholders: true,      // set to false once real prices are in
  reviewsAreSamples: true           // set to false once real reviews are in
};

window.ZONY_CATEGORIES = [
  { id: "spices",    name: { en: "Spices & Salt",        si: "කුළුබඩු සහ ලුණු",          ta: "மசாலா & உப்பு" } },
  { id: "tea",       name: { en: "Tea",                  si: "තේ",                       ta: "தேநீர்" } },
  { id: "dryfruits", name: { en: "Dry Fruits & Nuts",    si: "වියළි පලතුරු සහ ඇට වර්ග",    ta: "உலர் பழங்கள் & கொட்டைகள்" } },
  { id: "pantry",    name: { en: "Coconut & Pantry",     si: "පොල් සහ කුස්සියට",          ta: "தேங்காய் & சமையலறை" } }
];

window.ZONY_PRODUCTS = [
  {
    id: "chilli-powder",
    category: "spices",
    badge: "Bestseller",
    image: "assets/img/products/chilli-powder.jpg",
    poster: "assets/img/posters/chilli-powder.jpg",
    name: { en: "Chilli Powder", si: "මිරිස් කුඩු", ta: "மிளகாய் தூள்" },
    desc: {
      en: "Pure heat, pure flavour. Deep red, finely ground and full of aroma.",
      si: "පිරිසිදු සැර, පිරිසිදු රසය. තද රතු පැහැති, සියුම්ව ඇඹරූ සුවඳවත් මිරිස් කුඩු.",
      ta: "தூய காரம், தூய சுவை. அடர் சிவப்பு, நன்றாக அரைத்த, நறுமணம் நிறைந்தது."
    },
    variants: [
      { size: "100g", price: 250 },
      { size: "250g", price: 580 },
      { size: "500g", price: 1100 }
    ]
  },
  {
    id: "himalayan-salt",
    category: "spices",
    image: "assets/img/products/himalayan-salt.jpg",
    poster: "assets/img/posters/himalayan-salt.jpg",
    name: { en: "Himalayan Salt", si: "හිමාලයන් ලුණු", ta: "இமயமலை உப்பு" },
    desc: {
      en: "The secret to better meat flavour. Pink, black and white salts for BBQ, curries and everyday cooking.",
      si: "රසවත් මස් වෑංජනයක රහස. BBQ, කරි සහ එදිනෙදා උයන්න රෝස, කළු සහ සුදු ලුණු.",
      ta: "சுவையான இறைச்சிக்கான ரகசியம். BBQ, கறி மற்றும் அன்றாட சமையலுக்கு இளஞ்சிவப்பு, கருப்பு, வெள்ளை உப்பு."
    },
    variants: [
      { size: "Pink · 500g",  price: 450 },
      { size: "Black · 250g", price: 400 },
      { size: "White · 500g", price: 380 }
    ]
  },
  {
    id: "tea-powder",
    category: "tea",
    image: "assets/img/products/tea-powder.jpg",
    poster: "assets/img/posters/tea-powder.jpg",
    name: { en: "Tea Powder", si: "තේ කුඩු", ta: "தேயிலைத் தூள்" },
    desc: {
      en: "Make every moment special. A strong, rich Ceylon brew for your daily cup.",
      si: "සෑම මොහොතක්ම විශේෂ කරන්න. ඔබේ දවසට ශක්තිමත්, රසවත් ලංකා තේ.",
      ta: "ஒவ்வொரு தருணத்தையும் சிறப்பாக்குங்கள். உங்கள் தினசரி கோப்பைக்கு வலுவான இலங்கைத் தேநீர்."
    },
    variants: [
      { size: "200g", price: 450 },
      { size: "400g", price: 880 }
    ]
  },
  {
    id: "green-tea",
    category: "tea",
    image: "assets/img/products/green-tea.jpg",
    poster: "assets/img/posters/green-tea.jpg",
    name: { en: "Green Tea", si: "ග්‍රීන් ටී", ta: "கிரீன் டீ" },
    desc: {
      en: "Pure. Calm. Refreshing. A natural detox rich in antioxidants.",
      si: "පිරිසිදුයි. සන්සුන්යි. ප්‍රබෝධමත්. ප්‍රතිඔක්සිකාරක බහුල ස්වභාවික පානයක්.",
      ta: "தூய்மை. அமைதி. புத்துணர்ச்சி. ஆக்ஸிஜனேற்றிகள் நிறைந்த இயற்கை பானம்."
    },
    variants: [
      { size: "100g", price: 650 },
      { size: "200g", price: 1200 }
    ]
  },
  {
    id: "dry-fruits",
    category: "dryfruits",
    badge: "Gift pick",
    image: "assets/img/products/dry-fruits.jpg",
    poster: "assets/img/posters/dry-fruits.jpg",
    name: { en: "Premium Dry Fruits Collection", si: "වියළි පලතුරු එකතුව", ta: "உலர் பழங்கள் தொகுப்பு" },
    desc: {
      en: "Healthy bites, natural goodness. A colourful mix that is perfect for gifting.",
      si: "සෞඛ්‍ය සම්පන්න කෑම, ස්වභාවික ගුණය. තෑගි දීමට ඉතා සුදුසු වර්ණවත් මිශ්‍රණයක්.",
      ta: "ஆரோக்கியமான சிற்றுண்டி, இயற்கையான நன்மை. பரிசளிக்க ஏற்ற வண்ணமயமான கலவை."
    },
    variants: [
      { size: "250g", price: 1500 },
      { size: "500g", price: 2900 }
    ]
  },
  {
    id: "dried-mango",
    category: "dryfruits",
    image: "assets/img/products/dried-mango.jpg",
    poster: "assets/img/posters/dried-mango.jpg",
    name: { en: "Dried Mango", si: "වියළි අඹ", ta: "உலர்ந்த மாம்பழம்" },
    desc: {
      en: "Mango, made to last. Sweet, chewy and packed with tropical flavour.",
      si: "කල් තබාගත හැකි අඹ රසය. පැණිරස, හපන්න රසයි, නිවර්තන රසයෙන් පිරුණු.",
      ta: "நீடிக்கும் மாம்பழச் சுவை. இனிப்பான, மென்று சுவைக்கும் வெப்பமண்டலச் சுவை."
    },
    variants: [
      { size: "100g", price: 650 },
      { size: "250g", price: 1500 }
    ]
  },
  {
    id: "dried-kiwi",
    category: "dryfruits",
    image: "assets/img/products/dried-kiwi.jpg",
    poster: "assets/img/posters/dried-kiwi.jpg",
    name: { en: "Dried Kiwi", si: "වියළි කිවි", ta: "உலர்ந்த கிவி" },
    desc: {
      en: "Taste the kiwi difference. Tangy, bright and rich in vitamin C.",
      si: "කිවි රසයේ වෙනස අත්විඳින්න. ඇඹුල් මිහිරි, විටමින් C බහුල.",
      ta: "கிவியின் வித்தியாசத்தைச் சுவையுங்கள். புளிப்பு இனிப்பு, வைட்டமின் C நிறைந்தது."
    },
    variants: [
      { size: "100g", price: 700 },
      { size: "250g", price: 1650 }
    ]
  },
  {
    id: "dried-strawberry",
    category: "dryfruits",
    image: "assets/img/products/dried-strawberry.jpg",
    poster: "assets/img/posters/dried-strawberry.jpg",
    name: { en: "Dried Strawberries", si: "වියළි ස්ට්‍රෝබෙරි", ta: "உலர்ந்த ஸ்ட்ராபெர்ரி" },
    desc: {
      en: "A bite of berry bliss. Premium dried strawberries you'll love.",
      si: "බෙරි රසයේ සතුට. ඔබ ප්‍රිය කරන උසස් වියළි ස්ට්‍රෝබෙරි.",
      ta: "பெர்ரி சுவையின் மகிழ்ச்சி. நீங்கள் விரும்பும் உயர்தர உலர் ஸ்ட்ராபெர்ரி."
    },
    variants: [
      { size: "100g", price: 750 },
      { size: "250g", price: 1800 }
    ]
  },
  {
    id: "cashews",
    category: "dryfruits",
    image: "assets/img/products/cashews.jpg",
    poster: "assets/img/posters/cashews.jpg",
    name: { en: "Roasted In-Shell Cashews", si: "පොත්ත සහිත බැදපු කජු", ta: "ஓட்டுடன் வறுத்த முந்திரி" },
    desc: {
      en: "Slow-roasted in the shell for a deep, smoky crunch.",
      si: "පොත්ත සමඟම සෙමින් බැද්ද, දුම් රසැති හැපෙන කජු.",
      ta: "ஓட்டுடன் மெதுவாக வறுத்த, புகைச் சுவையுடன் மொறுமொறுப்பான முந்திரி."
    },
    variants: [
      { size: "250g", price: 1400 },
      { size: "500g", price: 2700 }
    ]
  },
  {
    id: "coconut-oil",
    category: "pantry",
    badge: "Bestseller",
    image: "assets/img/products/coconut-oil.jpg",
    poster: "assets/img/posters/coconut-oil.jpg",
    name: { en: "Pure White Coconut Oil", si: "සුදු පොල්තෙල්", ta: "வெள்ளை தேங்காய் எண்ணெய்" },
    desc: {
      en: "Pure coconut goodness for your everyday needs.",
      si: "ඔබේ එදිනෙදා අවශ්‍යතාවලට පිරිසිදු පොල් ගුණය.",
      ta: "உங்கள் அன்றாடத் தேவைகளுக்கு தூய தேங்காய் நன்மை."
    },
    variants: [
      { size: "375ml",  price: 450 },
      { size: "750ml",  price: 850 },
      { size: "1000ml", price: 1100 }
    ]
  },
  {
    id: "desiccated-coconut",
    category: "pantry",
    image: "assets/img/products/desiccated-coconut.jpg",
    poster: "assets/img/posters/desiccated-coconut.jpg",
    name: { en: "Desiccated Coconut", si: "වියළි පොල් කුඩු", ta: "உலர்ந்த தேங்காய்த் துருவல்" },
    desc: {
      en: "Pure and natural flavour. A little sprinkle makes every bite better.",
      si: "පිරිසිදු, ස්වභාවික රසය. ටිකක් ඉසුවොත් හැම කටක්ම රසවත්.",
      ta: "தூய இயற்கைச் சுவை. சிறிது தூவினால் ஒவ்வொரு கடியும் சுவையாகும்."
    },
    variants: [
      { size: "250g", price: 400 },
      { size: "500g", price: 780 }
    ]
  },
  {
    id: "sambal",
    category: "pantry",
    badge: "New",
    image: "assets/img/products/sambal.jpg",
    poster: "assets/img/posters/sambal.jpg",
    name: { en: "Sambal Varieties", si: "සම්බෝල වර්ග", ta: "சம்பல் வகைகள்" },
    desc: {
      en: "Feel the flavour. A little spice, a lot of satisfaction.",
      si: "රසය දැනෙන්න. ටිකක් සැර, ගොඩක් තෘප්තිය.",
      ta: "சுவையை உணருங்கள். கொஞ்சம் காரம், நிறைய திருப்தி."
    },
    variants: [
      { size: "Maldive Fish · 250g", price: 950 },
      { size: "Beef · 250g",         price: 1100 },
      { size: "Shrimp · 250g",       price: 1050 }
    ]
  },
  {
    id: "palmyra-sprout",
    category: "pantry",
    image: "assets/img/products/palmyra-sprout.jpg",
    poster: "assets/img/posters/palmyra-sprout.jpg",
    name: { en: "Palmyra Sprout", si: "තල් අල", ta: "பனங்கிழங்கு" },
    desc: {
      en: "Nature's traditional superfood. Naturally nutritious and delicious.",
      si: "සොබාදහමේ සාම්ප්‍රදායික සුපිරි ආහාරය. ස්වභාවිකවම පෝෂ්‍යදායී සහ රසවත්.",
      ta: "இயற்கையின் பாரம்பரிய சூப்பர்ஃபுட். இயல்பாகவே சத்தானது, சுவையானது."
    },
    variants: [
      { size: "Pack of 10", price: 600 }
    ]
  }
];
