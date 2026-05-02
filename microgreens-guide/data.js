/**
 * Crop profiles: flavor, typical benefits themes, and family for filtering.
 * inStock: Set to false to mark the crop as out of stock.
 */
window.MICROGREENS_DATA = [
  {
    id: "broccoli",
    name: "Broccoli",
    family: "brassica",
    inStock: true,
    latin: "Brassica oleracea var. italica",
    flavor: "Mild, fresh, crunchy",
    harvest: "7–12 days",
    benefits: [
      "High sulforaphane—widely studied for antioxidant and cellular health.",
      "Vitamin C and K—supports immune function and bone density.",
      "Low oxalate—often preferred in kidney-friendly diets."
    ],
    tags: ["sulforaphane", "antioxidants", "low oxalate", "immune support"]
  },
  {
    id: "kohlrabi",
    name: "Kohlrabi",
    family: "brassica",
    inStock: true,
    latin: "Brassica oleracea var. gongylodes",
    flavor: "Mild, slightly sweet, stem-like",
    harvest: "8–12 days",
    benefits: [
      "Vitamin C and glucosinolates—common brassica antioxidants.",
      "Potassium—relevant for heart-healthy eating patterns.",
      "Low calorie density—supports glucose balance."
    ],
    tags: ["vitamin C", "potassium", "blood pressure (diet)"],
  },
  {
    id: "pink-radish",
    name: "Pink radish",
    family: "brassica",
    inStock: true,
    latin: "Raphanus sativus (pink varieties)",
    flavor: "Peppery, crisp, bright",
    harvest: "8–12 days",
    benefits: [
      "Anthocyanins and vitamin C—vascular health research themes.",
      "Dietary nitrates—studied for blood-vessel function.",
      "Fiber—adds crunch without big glucose spikes."
    ],
    tags: ["anthocyanins", "nitrates", "blood pressure"],
  },
  {
    id: "white-radish",
    name: "White radish",
    family: "brassica",
    inStock: true,
    latin: "Raphanus sativus (white varieties)",
    flavor: "Milder than red radish, clean pepper",
    harvest: "8–12 days",
    benefits: [
      "Nitrate and vitamin C themes—BP-friendly diet patterns.",
      "Glucosinolates—studied for cell-stress and inflammation.",
      "Light topping—helps flavor vegetables and lean protein."
    ],
    tags: ["nitrates", "glucosinolates", "inflammation"],
  },
  {
    id: "mustard",
    name: "Mustard",
    family: "brassica",
    inStock: true,
    latin: "Brassica juncea",
    flavor: "Sharp, horseradish to wasabi notes",
    harvest: "7–12 days",
    benefits: [
      "Isothiocyanates—area of cancer- and inflammation-related research.",
      "Salt swap—high flavor allows reduction of added sodium.",
      "Low carbohydrate—minimal impact on blood glucose."
    ],
    tags: ["isothiocyanates", "inflammation", "salt swap"],
  },
  {
    id: "pea-shoots",
    name: "Pea Shoots",
    family: "legume",
    inStock: true,
    latin: "Pisum sativum",
    flavor: "Sweet, like fresh peas",
    harvest: "10–14 days",
    benefits: [
      "High in Vitamin C, A, and fiber.",
      "Plant protein source—supports muscle health.",
      "Heart-healthy minerals—calcium and potassium."
    ],
    tags: ["vitamin A", "protein", "fiber", "muscle health"]
  },
  {
    id: "pak-choi",
    name: "Pak choi",
    family: "brassica",
    inStock: true,
    latin: "Brassica rapa subsp. chinensis",
    flavor: "Mild cabbage, juicy stem notes",
    harvest: "8–14 days",
    benefits: [
      "Carotenoids and vitamin K—leafy green nutrition patterns.",
      "High water and fiber—supports fullness with modest calories.",
      "Potassium—contributes to blood pressure goals."
    ],
    tags: ["carotenoids", "potassium", "blood pressure", "vitamin K"],
  },
  {
    id: "cauliflower",
    name: "Cauliflower",
    family: "brassica",
    inStock: true,
    latin: "Brassica oleracea var. botrytis",
    flavor: "Very mild, lightly nutty",
    harvest: "8–14 days",
    benefits: [
      "Glucosinolates—studied for inflammation signaling.",
      "Very low starch—easy to add without large glucose load.",
      "Kid-friendly—greens without a strong taste."
    ],
    tags: ["glucosinolates", "inflammation", "blood sugar"],
  },
  {
    id: "roselle",
    name: "Roselle",
    family: "other",
    inStock: false,
    latin: "Hibiscus sabdariffa",
    flavor: "Tart-sour leaf",
    harvest: "10–18 days",
    benefits: [
      "Anthocyanins and organic acids—metabolic health discussions.",
      "Tart flavor—can replace sugary dressings.",
      "Polyphenols—linked to metabolic research."
    ],
    tags: ["anthocyanins", "cholesterol (research)"],
  },
  {
    id: "clover",
    name: "Clover",
    family: "legume",
    inStock: true,
    latin: "Trifolium pratense",
    flavor: "Mild, slightly grassy",
    harvest: "8–14 days",
    benefits: [
      "Isoflavones—researched for vascular markers.",
      "Fiber—helps mixed meals feel steadier on glucose.",
      "Plant protein—fits heart-healthy patterns."
    ],
    tags: ["isoflavones", "fiber", "heart health"],
  },
  {
    id: "alfalfa",
    name: "Alfalfa",
    family: "legume",
    inStock: true,
    latin: "Medicago sativa",
    flavor: "Mild, fresh, slightly sweet",
    harvest: "7–12 days",
    benefits: [
      "Vitamin K—important for blood clotting.",
      "Fiber and minerals—supports nutrient density.",
      "Low fat crunch—fits Mediterranean-style patterns."
    ],
    tags: ["vitamin K", "fiber", "food safety"],
  },
  {
    id: "turnip",
    name: "Turnip",
    family: "brassica",
    inStock: true,
    latin: "Brassica rapa",
    flavor: "Mild radish-like",
    harvest: "7–11 days",
    benefits: [
      "Glucosinolates and nitrate content—antioxidant science.",
      "Low calorie lift—helps vegetables taste good.",
      "Potassium and folate—small contribution to daily targets."
    ],
    tags: ["glucosinolates", "nitrates", "potassium"],
  },
  {
    id: "peanuts",
    name: "Peanuts",
    family: "legume",
    inStock: true,
    latin: "Arachis hypogaea",
    flavor: "Sweet, nutty, legume",
    harvest: "10–21 days",
    benefits: [
      "Protein and magnesium—heart-risk discussions.",
      "Unsaturated fats—supports steady glucose swaps.",
      "Major allergen—label and segregate carefully."
    ],
    tags: ["protein", "magnesium", "cholesterol (fats)"],
  },
  {
    id: "cilantro",
    name: "Cilantro",
    family: "herb",
    inStock: true,
    latin: "Coriandrum sativum",
    flavor: "Bright, citrusy, herbaceous",
    harvest: "14–21 days",
    benefits: [
      "Detox support—studied for binding heavy metals (research context).",
      "Vitamin K and antioxidants—supports vascular health.",
      "Clean flavor—pairs with Japanese and Mexican cuisine."
    ],
    tags: ["detox", "vitamin K", "antioxidants"]
  },
  {
    id: "sunflower",
    name: "Sunflower",
    family: "other",
    inStock: true,
    latin: "Helianthus annuus",
    flavor: "Nutty, robust, crunchy",
    harvest: "10–14 days",
    benefits: [
      "Essential amino acids—excellent source of plant protein.",
      "Rich in B vitamins and minerals—supports energy metabolism.",
      "Vitamin E and Zinc—immune and skin health support."
    ],
    tags: ["protein", "vitamin E", "zinc", "muscle health"]
  }
];

window.COMBOS_DATA = [
  {
    id: "kidney-health",
    name: "Kidney Health Support",
    image: "https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=640&h=400&fit=crop",
    principles: "Low oxalate, hydration, detox support",
    crops: ["Broccoli", "Cilantro", "Pea Shoots"]
  },
  {
    id: "liver-health",
    name: "Liver Health / Detox Lunch Mix",
    image: "https://images.pexels.com/photos/1143754/pexels-photo-1143754.jpeg?auto=compress&cs=tinysrgb&w=640&h=400&fit=crop",
    principles: "Bitter greens + antioxidants",
    crops: ["Broccoli", "Mustard", "Red Cabbage"]
  },
  {
    id: "gut-health",
    name: "Gut Health & Digestion",
    image: "https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg?auto=compress&cs=tinysrgb&w=640&h=400&fit=crop",
    principles: "Mild spice + fiber + enzyme stimulation",
    crops: ["White radish", "Arugula", "Cilantro"]
  },
  {
    id: "muscle-health",
    name: "Muscle Health & Recovery",
    image: "https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=640&h=400&fit=crop",
    principles: "Plant protein + minerals + satiety",
    crops: ["Pea Shoots", "Sunflower", "Broccoli"]
  },
  {
    id: "skin-health",
    name: "Skin & Hair Health",
    image: "https://images.pexels.com/photos/376464/pexels-photo-376464.jpeg?auto=compress&cs=tinysrgb&w=640&h=400&fit=crop",
    principles: "Antioxidants + iron + vitamin C",
    crops: ["Amaranthus Red", "Red Cabbage", "Broccoli"]
  },
  {
    id: "bone-health",
    name: "Bone Health",
    image: "https://images.pexels.com/photos/70497/pexels-photo-70497.jpeg?auto=compress&cs=tinysrgb&w=640&h=400&fit=crop",
    principles: "Calcium, vitamin K, magnesium",
    crops: ["Broccoli", "Pak choi", "Sunflower"]
  },
  {
    id: "japanese-cuisine",
    name: "Japanese Cuisine",
    image: "https://images.pexels.com/photos/2323398/pexels-photo-2323398.jpeg?auto=compress&cs=tinysrgb&w=640&h=400&fit=crop",
    principles: "Clean, subtle, umami-friendly",
    crops: ["White radish", "Broccoli", "Pak choi"]
  },
  {
    id: "korean-cuisine",
    name: "Korean Cuisine",
    image: "https://images.pexels.com/photos/2323391/pexels-photo-2323391.jpeg?auto=compress&cs=tinysrgb&w=640&h=400&fit=crop",
    principles: "Spicy, fermented, bold",
    crops: ["Mustard", "Mustard Red", "Radish China Rose"]
  },
  {
    id: "chinese-cuisine",
    name: "Chinese Cuisine",
    image: "https://images.pexels.com/photos/2347311/pexels-photo-2347311.jpeg?auto=compress&cs=tinysrgb&w=640&h=400&fit=crop",
    principles: "Mild–bitter balance, stir-fry friendly",
    crops: ["Pak choi", "Broccoli", "Pea Shoots"]
  }
];
