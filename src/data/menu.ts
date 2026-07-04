export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  isVeg: true;
  isBestseller?: boolean;
};

export const menuCategories = [
  "Tiffins & Breakfast",
  "Starters & Appetizers",
  "Noodles & Maggi",
  "Biryani & Pulao",
  "Fried & Variety Rice",
  "Curries & Sides",
  "Rotis & Breads",
  "Traditional Thalis",
  "Tea & Coffee",
  "Cold Beverages",
  "Sweet Desserts",
  "Salads & Papad"
] as const;

export type MenuCategory = (typeof menuCategories)[number];

export const menuData: MenuItem[] = [
  // ═══════════════════════════════════════════
  // TIFFINS & BREAKFAST
  // ═══════════════════════════════════════════
  {
    id: "t1",
    name: "Idli (3 Pcs)",
    description: "Traditional soft and fluffy steamed rice cakes served with sambar and coconut chutney.",
    price: 70,
    category: "Tiffins & Breakfast",
    isVeg: true,
    isBestseller: true
  },
  {
    id: "t2",
    name: "Sambar Idli (2 Pcs)",
    description: "Soft steamed idlis fully immersed in hot, aromatic, and tangy lentil sambar.",
    price: 70,
    category: "Tiffins & Breakfast",
    isVeg: true
  },
  {
    id: "t3",
    name: "Idli (2 Pcs)",
    description: "Light and healthy steamed rice-lentil cakes served with sambar and coconut chutney.",
    price: 60,
    category: "Tiffins & Breakfast",
    isVeg: true
  },
  {
    id: "t4",
    name: "Ghee Karam Idli (2 Pcs)",
    description: "Steamed idlis coated with a spicy home-style gun powder (karam podi) and pure ghee.",
    price: 70,
    category: "Tiffins & Breakfast",
    isVeg: true
  },
  {
    id: "t5",
    name: "Idli Wada (3 Pcs)",
    description: "A classic South Indian combination of two soft idlis and one crispy medu vada.",
    price: 80,
    category: "Tiffins & Breakfast",
    isVeg: true
  },
  {
    id: "t6",
    name: "Single Idli Wada (2 Pcs)",
    description: "A combination of one soft idli and one crispy medu vada served with chutney and sambar.",
    price: 70,
    category: "Tiffins & Breakfast",
    isVeg: true
  },
  {
    id: "t7",
    name: "Single Wada (1 Pcs)",
    description: "One golden-brown, crispy fried black gram donut fritter.",
    price: 50,
    category: "Tiffins & Breakfast",
    isVeg: true
  },
  {
    id: "t8",
    name: "Wada (2 Pcs)",
    description: "Crispy black gram donut fritters with a soft interior, served with sambar and coconut chutney.",
    price: 80,
    category: "Tiffins & Breakfast",
    isVeg: true,
    isBestseller: true
  },
  {
    id: "t9",
    name: "Sambar Wada (2 Pcs)",
    description: "Crispy vadas fully soaked in hot lentil sambar, absorbing the rich flavors.",
    price: 90,
    category: "Tiffins & Breakfast",
    isVeg: true
  },
  {
    id: "t10",
    name: "Sambar Wada (1 Pcs)",
    description: "One crispy medu vada soaked in hot, aromatic lentil sambar.",
    price: 60,
    category: "Tiffins & Breakfast",
    isVeg: true
  },
  {
    id: "t11",
    name: "Poori",
    description: "Puffed, deep-fried whole wheat bread served with dry potato bhaji/masala and chutney.",
    price: 80,
    category: "Tiffins & Breakfast",
    isVeg: true
  },
  {
    id: "t12",
    name: "Madhurai Bonda (3 Pcs)",
    description: "Golden fried savory flour dumplings, crispy outside and spongy inside.",
    price: 80,
    category: "Tiffins & Breakfast",
    isVeg: true
  },
  {
    id: "t13",
    name: "Dahi Wada (1 Pcs)",
    description: "Soft lentil vada soaked in seasoned, creamy yogurt, garnished with coriander.",
    price: 70,
    category: "Tiffins & Breakfast",
    isVeg: true
  },
  {
    id: "t14",
    name: "Upma (Uppittu)",
    description: "Savory semolina porridge tempered with mustard seeds, curry leaves, and green chillies.",
    price: 70,
    category: "Tiffins & Breakfast",
    isVeg: true
  },
  {
    id: "t15",
    name: "Plain Dosa",
    description: "Thin, crispy golden-brown crepe made from fermented rice and lentil batter.",
    price: 70,
    category: "Tiffins & Breakfast",
    isVeg: true
  },
  {
    id: "t16",
    name: "Onion Dosa",
    description: "Crispy rice crepe loaded with finely chopped raw onions and green chillies.",
    price: 80,
    category: "Tiffins & Breakfast",
    isVeg: true
  },
  {
    id: "t17",
    name: "Masala Dosa",
    description: "Traditional crispy dosa stuffed with a savory, spiced potato onion mash.",
    price: 80,
    category: "Tiffins & Breakfast",
    isVeg: true,
    isBestseller: true
  },
  {
    id: "t18",
    name: "Ghee Karam Dosa",
    description: "Dosa smeared with aromatic ghee and a flavorful, spicy karam podi.",
    price: 80,
    category: "Tiffins & Breakfast",
    isVeg: true,
    isBestseller: true
  },
  {
    id: "t19",
    name: "Ghee Karam Masala Dosa",
    description: "Crispy dosa layered with ghee, spicy gunpowder, and potato mash.",
    price: 90,
    category: "Tiffins & Breakfast",
    isVeg: true
  },
  {
    id: "t20",
    name: "Set Dosa",
    description: "Set of three soft, spongy, pancake-style dosas served with chutney and sagu.",
    price: 100,
    category: "Tiffins & Breakfast",
    isVeg: true
  },
  {
    id: "t21",
    name: "Paneer Dosa",
    description: "Crispy crepe stuffed with a generous filling of spiced grated cottage cheese.",
    price: 100,
    category: "Tiffins & Breakfast",
    isVeg: true
  },
  {
    id: "t22",
    name: "Cheese Dosa",
    description: "Thin golden dosa topped with a delicious layer of melted processed cheese.",
    price: 100,
    category: "Tiffins & Breakfast",
    isVeg: true
  },
  {
    id: "t23",
    name: "Paneer Cheese Dosa",
    description: "Rich dosa loaded with a combination of grated paneer and melted cheese.",
    price: 130,
    category: "Tiffins & Breakfast",
    isVeg: true
  },
  {
    id: "t24",
    name: "Butter Paneer Cheese Dosa",
    description: "Indulgent dosa roasted in pure butter, filled with paneer and cheese.",
    price: 140,
    category: "Tiffins & Breakfast",
    isVeg: true
  },
  {
    id: "t25",
    name: "Onion Uttappam",
    description: "Thick South Indian rice pancake topped with chopped onions, tomatoes, and herbs.",
    price: 90,
    category: "Tiffins & Breakfast",
    isVeg: true
  },
  {
    id: "t26",
    name: "Pesarattu (Masala / Onion)",
    description: "Healthy and traditional green gram (moong dal) crepe topped with onions and ginger.",
    price: 100,
    category: "Tiffins & Breakfast",
    isVeg: true
  },
  {
    id: "t27",
    name: "Upma Pesarattu",
    description: "Moong dal green crepe stuffed with delicious hot semolina upma.",
    price: 100,
    category: "Tiffins & Breakfast",
    isVeg: true
  },
  {
    id: "t28",
    name: "Raagi Dosa (Masala / Onion)",
    description: "Crispy and nutritious finger millet crepe cooked with onions and spices.",
    price: 90,
    category: "Tiffins & Breakfast",
    isVeg: true
  },
  {
    id: "t29",
    name: "Rava Dosa (Onion)",
    description: "Crispy semolina and rice flour crepe laced with cumin, black pepper, and onions.",
    price: 90,
    category: "Tiffins & Breakfast",
    isVeg: true
  },
  {
    id: "t30",
    name: "70mm Dosa",
    description: "Extra-large, paper-thin, crispy dosa served across three plates with assortments.",
    price: 130,
    category: "Tiffins & Breakfast",
    isVeg: true
  },

  // ═══════════════════════════════════════════
  // STARTERS & APPETIZERS
  // ═══════════════════════════════════════════
  {
    id: "s1",
    name: "French Fries",
    description: "Crispy, golden-fried potato fingers served with tomato ketchup.",
    price: 130,
    category: "Starters & Appetizers",
    isVeg: true
  },
  {
    id: "s2",
    name: "Veg Manchurian",
    description: "Deep-fried vegetable balls tossed in a tangy and spicy Indo-Chinese sauce.",
    price: 170,
    category: "Starters & Appetizers",
    isVeg: true,
    isBestseller: true
  },
  {
    id: "s3",
    name: "Gobi Manchurian",
    description: "Crispy cauliflower florets coated in batter, deep-fried and tossed with soy sauce and garlic.",
    price: 170,
    category: "Starters & Appetizers",
    isVeg: true
  },
  {
    id: "s4",
    name: "Gobi 65",
    description: "Spicy, deep-fried cauliflower chunks marinated in red chili paste and southern spices.",
    price: 170,
    category: "Starters & Appetizers",
    isVeg: true
  },
  {
    id: "s5",
    name: "Chilli Gobi",
    description: "Crispy cauliflower florets stir-fried with green chillies, onions, and bell peppers.",
    price: 180,
    category: "Starters & Appetizers",
    isVeg: true
  },
  {
    id: "s6",
    name: "Mushroom Chilli",
    description: "Fresh button mushrooms tossed in a hot and spicy chili-garlic soy sauce.",
    price: 200,
    category: "Starters & Appetizers",
    isVeg: true
  },
  {
    id: "s7",
    name: "Mushroom 65",
    description: "Deep-fried mushrooms seasoned with curd, green chilies, and curry leaves.",
    price: 200,
    category: "Starters & Appetizers",
    isVeg: true
  },
  {
    id: "s8",
    name: "Mushroom Manchurian",
    description: "Stir-fried crispy mushrooms coated in a rich, sweet and sour ginger-garlic gravy.",
    price: 210,
    category: "Starters & Appetizers",
    isVeg: true
  },
  {
    id: "s9",
    name: "Paneer Chilli",
    description: "Cottage cheese cubes stir-fried with colored peppers, green chilies, and soy sauce.",
    price: 210,
    category: "Starters & Appetizers",
    isVeg: true
  },
  {
    id: "s10",
    name: "Paneer 65",
    description: "Golden fried paneer chunks marinated in yogurt and traditional spices.",
    price: 210,
    category: "Starters & Appetizers",
    isVeg: true
  },
  {
    id: "s11",
    name: "Paneer Manchurian",
    description: "Fried cottage cheese chunks tossed in a savory ginger, garlic, and scallion sauce.",
    price: 210,
    category: "Starters & Appetizers",
    isVeg: true
  },
  {
    id: "s12",
    name: "Paneer Majestic",
    description: "Strips of cottage cheese lightly coated, fried and tossed in a yogurt and mint sauce.",
    price: 250,
    category: "Starters & Appetizers",
    isVeg: true,
    isBestseller: true
  },
  {
    id: "s13",
    name: "Chilli Baby Corn",
    description: "Tender baby corn pieces tossed with green chillies, spring onions, and dark soy.",
    price: 230,
    category: "Starters & Appetizers",
    isVeg: true
  },
  {
    id: "s14",
    name: "Baby Corn Manchurian",
    description: "Crispy baby corn stir-fried in a savory Manchurian sauce with bell peppers.",
    price: 210,
    category: "Starters & Appetizers",
    isVeg: true
  },
  {
    id: "s15",
    name: "Crispy Corn",
    description: "Deep-fried sweet corn kernels tossed with black pepper, dry mango powder, and coriander.",
    price: 160,
    category: "Starters & Appetizers",
    isVeg: true
  },

  // ═══════════════════════════════════════════
  // NOODLES & MAGGI
  // ═══════════════════════════════════════════
  {
    id: "n1",
    name: "Veg Maggi",
    description: "Instant instant noodles cooked with fresh mixed vegetables and signature tastemaker spices.",
    price: 80,
    category: "Noodles & Maggi",
    isVeg: true
  },
  {
    id: "n2",
    name: "Paneer Maggi",
    description: "Maggi noodles loaded with soft paneer cubes and savory seasonings.",
    price: 90,
    category: "Noodles & Maggi",
    isVeg: true
  },
  {
    id: "n3",
    name: "Cheese Maggi",
    description: "Creamy Maggi noodles topped with a melting layer of rich processed cheese.",
    price: 90,
    category: "Noodles & Maggi",
    isVeg: true
  },
  {
    id: "n4",
    name: "Paneer Cheese Maggi",
    description: "Decadent Maggi noodles combining paneer chunks and melted cheese.",
    price: 100,
    category: "Noodles & Maggi",
    isVeg: true
  },
  {
    id: "n5",
    name: "Veg Soft Noodles",
    description: "Stir-fried Chinese noodles tossed with shredded cabbage, carrots, capsicum, and soy sauce.",
    price: 160,
    category: "Noodles & Maggi",
    isVeg: true
  },
  {
    id: "n6",
    name: "Sezwan Noodles",
    description: "Spicy stir-fried noodles seasoned with a hot, home-style Schezwan paste.",
    price: 190,
    category: "Noodles & Maggi",
    isVeg: true
  },
  {
    id: "n7",
    name: "Mushroom Noodles",
    description: "Soft noodles wok-tossed with fresh mushrooms, scallions, and light seasoning.",
    price: 190,
    category: "Noodles & Maggi",
    isVeg: true
  },
  {
    id: "n8",
    name: "Paneer Noodles",
    description: "Stir-fried noodles loaded with paneer pieces, fresh herbs, and soy sauce.",
    price: 200,
    category: "Noodles & Maggi",
    isVeg: true
  },

  // ═══════════════════════════════════════════
  // SALADS & PAPAD
  // ═══════════════════════════════════════════
  {
    id: "sl1",
    name: "Green Salad",
    description: "Sliced fresh cucumber, carrots, tomatoes, onions, and lemon wedges.",
    price: 80,
    category: "Salads & Papad",
    isVeg: true
  },
  {
    id: "sl2",
    name: "Cucumber Salad",
    description: "Freshly sliced, chilled cucumber served with salt and chat masala.",
    price: 70,
    category: "Salads & Papad",
    isVeg: true
  },
  {
    id: "sl3",
    name: "Onion Salad",
    description: "Freshly sliced raw onion rings served with lemon and green chillies.",
    price: 70,
    category: "Salads & Papad",
    isVeg: true
  },
  {
    id: "sl4",
    name: "Carrot / Tomato Salad",
    description: "Crisp sliced carrots and tomatoes dusted with chat powder.",
    price: 80,
    category: "Salads & Papad",
    isVeg: true
  },
  {
    id: "sl5",
    name: "Masala Papad",
    description: "Crispy roasted papadum topped with finely chopped onions, tomatoes, coriander, and chat masala.",
    price: 70,
    category: "Salads & Papad",
    isVeg: true
  },
  {
    id: "sl6",
    name: "Fried Papad",
    description: "Deep-fried traditional crispy papadum.",
    price: 15,
    category: "Salads & Papad",
    isVeg: true
  },

  // ═══════════════════════════════════════════
  // BIRYANI & PULAO
  // ═══════════════════════════════════════════
  {
    id: "b1",
    name: "Veg Pulao",
    description: "Fragrant basmati rice cooked with whole spices, ghee, and seasoned garden vegetables.",
    price: 160,
    category: "Biryani & Pulao",
    isVeg: true
  },
  {
    id: "b2",
    name: "Veg Biryani",
    description: "Aromatic layers of basmati rice, slow-cooked with mixed vegetables, herbs, and spices.",
    price: 160,
    category: "Biryani & Pulao",
    isVeg: true,
    isBestseller: true
  },
  {
    id: "b3",
    name: "Paneer Biryani",
    description: "Fragrant biryani layered with marinated paneer cubes, saffron, and fried onions.",
    price: 190,
    category: "Biryani & Pulao",
    isVeg: true,
    isBestseller: true
  },
  {
    id: "b4",
    name: "Kaju Biryani",
    description: "Premium basmati rice biryani cooked with roasted cashew nuts and whole spices.",
    price: 190,
    category: "Biryani & Pulao",
    isVeg: true
  },
  {
    id: "b5",
    name: "Kaju Paneer Biryani",
    description: "Rich, delicious biryani cooked with roasted cashew nuts and spiced paneer cubes.",
    price: 240,
    category: "Biryani & Pulao",
    isVeg: true
  },
  {
    id: "b6",
    name: "Mushroom Biryani",
    description: "Aromatic basmati rice cooked with spiced button mushrooms and fresh mint.",
    price: 210,
    category: "Biryani & Pulao",
    isVeg: true
  },
  {
    id: "b7",
    name: "Baby Corn Biryani",
    description: "Fragrant biryani cooked with crispy tender baby corn pieces.",
    price: 210,
    category: "Biryani & Pulao",
    isVeg: true
  },

  // ═══════════════════════════════════════════
  // FRIED & VARIETY RICE
  // ═══════════════════════════════════════════
  {
    id: "fr1",
    name: "Sambar Rice",
    description: "South Indian comfort food made of soft mashed rice, lentils, and mixed vegetables.",
    price: 140,
    category: "Fried & Variety Rice",
    isVeg: true,
    isBestseller: true
  },
  {
    id: "fr2",
    name: "Dal Khichdi",
    description: "Healthy and comforting dish of rice and yellow lentils cooked with ghee and cumin.",
    price: 150,
    category: "Fried & Variety Rice",
    isVeg: true
  },
  {
    id: "fr3",
    name: "Tomato Rice",
    description: "Tangy South Indian variety rice cooked with tomatoes, spices, and curry leaves.",
    price: 170,
    category: "Fried & Variety Rice",
    isVeg: true
  },
  {
    id: "fr4",
    name: "Curd Rice",
    description: "Cooling and soothing rice mixed with fresh yogurt and tempered with mustard, red chili, and ginger.",
    price: 150,
    category: "Fried & Variety Rice",
    isVeg: true,
    isBestseller: true
  },
  {
    id: "fr5",
    name: "Lemon Rice",
    description: "Tangy rice flavored with fresh lemon juice, turmeric, peanuts, and curry leaves.",
    price: 150,
    category: "Fried & Variety Rice",
    isVeg: true
  },
  {
    id: "fr6",
    name: "Pudina Rice",
    description: "Flavored rice cooked with a fresh, aromatic mint and coriander leaves paste.",
    price: 160,
    category: "Fried & Variety Rice",
    isVeg: true
  },
  {
    id: "fr7",
    name: "Masala Rice",
    description: "Spicy rice stir-fried with mixed vegetables and home-style ground spices.",
    price: 170,
    category: "Fried & Variety Rice",
    isVeg: true
  },
  {
    id: "fr8",
    name: "Ghee Rice",
    description: "Basmati rice cooked in pure ghee, flavored with cinnamon, cardamom, and bay leaves.",
    price: 150,
    category: "Fried & Variety Rice",
    isVeg: true
  },
  {
    id: "fr9",
    name: "Jeera Rice",
    description: "Fragrant basmati rice tempered with ghee and aromatic cumin seeds.",
    price: 160,
    category: "Fried & Variety Rice",
    isVeg: true
  },
  {
    id: "fr10",
    name: "Veg Fried Rice",
    description: "Wok-tossed basmati rice with finely chopped carrots, beans, and soy sauce.",
    price: 160,
    category: "Fried & Variety Rice",
    isVeg: true
  },
  {
    id: "fr11",
    name: "Veg Manchurian Fried Rice",
    description: "Delicious combination of fried rice topped with spicy veg Manchurian chunks.",
    price: 180,
    category: "Fried & Variety Rice",
    isVeg: true
  },
  {
    id: "fr12",
    name: "Veg Sezwan Fried Rice",
    description: "Spicy fried rice tossed in a hot and fiery Sezwan pepper sauce.",
    price: 180,
    category: "Fried & Variety Rice",
    isVeg: true
  },
  {
    id: "fr13",
    name: "Paneer Fried Rice",
    description: "Wok-tossed rice with stir-fried paneer cubes and spring onions.",
    price: 190,
    category: "Fried & Variety Rice",
    isVeg: true
  },
  {
    id: "fr14",
    name: "Paneer Sezwan Fried Rice",
    description: "Spicy wok-tossed rice with paneer cubes and Sezwan spices.",
    price: 200,
    category: "Fried & Variety Rice",
    isVeg: true
  },
  {
    id: "fr15",
    name: "Mushroom Fried Rice",
    description: "Fried rice tossed with button mushrooms and Chinese seasonings.",
    price: 190,
    category: "Fried & Variety Rice",
    isVeg: true
  },
  {
    id: "fr16",
    name: "Kaju Fried Rice",
    description: "Wok-tossed fried rice garnished with a generous amount of roasted cashews.",
    price: 190,
    category: "Fried & Variety Rice",
    isVeg: true
  },
  {
    id: "fr17",
    name: "Kaju Paneer Fried Rice",
    description: "Fried rice combining paneer cubes and crunchy roasted cashew nuts.",
    price: 210,
    category: "Fried & Variety Rice",
    isVeg: true
  },
  {
    id: "fr18",
    name: "Baby Corn Fried Rice",
    description: "Fried rice tossed with crisp tender baby corn bits and spring greens.",
    price: 200,
    category: "Fried & Variety Rice",
    isVeg: true
  },

  // ═══════════════════════════════════════════
  // CURRIES & SIDES
  // ═══════════════════════════════════════════
  {
    id: "c1",
    name: "Dal Fry",
    description: "Yellow lentils cooked with onions, tomatoes, and tempered with ghee and green chillies.",
    price: 170,
    category: "Curries & Sides",
    isVeg: true
  },
  {
    id: "c2",
    name: "Dal Tadka",
    description: "Yellow lentils cooked and tempered with mustard, cumin, dry red chilies, and garlic in hot ghee.",
    price: 190,
    category: "Curries & Sides",
    isVeg: true
  },
  {
    id: "c3",
    name: "Mix Veg Curry",
    description: "Seasonal garden vegetables cooked in an onion-tomato based gravy.",
    price: 190,
    category: "Curries & Sides",
    isVeg: true
  },
  {
    id: "c4",
    name: "Veg Kolhapuri",
    description: "Spicy, mixed vegetable curry cooked in a fiery, coconut-based Kolhapuri style gravy.",
    price: 200,
    category: "Curries & Sides",
    isVeg: true
  },
  {
    id: "c5",
    name: "Paneer Butter Masala",
    description: "Soft cottage cheese chunks cooked in a rich, creamy, and mildly sweet tomato butter gravy.",
    price: 250,
    category: "Curries & Sides",
    isVeg: true,
    isBestseller: true
  },
  {
    id: "c6",
    name: "Mushroom Masala",
    description: "Fresh button mushrooms cooked in a spicy onion-tomato gravy with Indian herbs.",
    price: 250,
    category: "Curries & Sides",
    isVeg: true
  },
  {
    id: "c7",
    name: "Kadai Paneer",
    description: "Cottage cheese cooked with bell peppers and freshly ground kadai spices in thick gravy.",
    price: 270,
    category: "Curries & Sides",
    isVeg: true
  },
  {
    id: "c8",
    name: "Tomato Curry",
    description: "Tangy tomato curry cooked with tempered southern spices and onions.",
    price: 190,
    category: "Curries & Sides",
    isVeg: true
  },
  {
    id: "c9",
    name: "Tomato Kaju Curry",
    description: "Tangy tomato curry cooked with roasted cashews and aromatic spices.",
    price: 240,
    category: "Curries & Sides",
    isVeg: true
  },
  {
    id: "c10",
    name: "Kaju Masala",
    description: "Rich and creamy cashew nut curry cooked in an onion, tomato, and cashew paste base.",
    price: 250,
    category: "Curries & Sides",
    isVeg: true
  },
  {
    id: "c11",
    name: "Kaju Kadai",
    description: "Roasted cashew nuts cooked with capsicum and fresh kadai spices.",
    price: 270,
    category: "Curries & Sides",
    isVeg: true
  },
  {
    id: "c12",
    name: "Paneer Kaju Masala",
    description: "A combination of soft paneer and whole cashew nuts in a rich, creamy Mughlai gravy.",
    price: 300,
    category: "Curries & Sides",
    isVeg: true
  },
  {
    id: "c13",
    name: "Palak Paneer",
    description: "Soft paneer cubes cooked in a smooth, flavorful spinach (palak) purée.",
    price: 250,
    category: "Curries & Sides",
    isVeg: true
  },
  {
    id: "c14",
    name: "Plain Palak",
    description: "Velvety spiced spinach purée without cheese.",
    price: 210,
    category: "Curries & Sides",
    isVeg: true
  },
  {
    id: "c15",
    name: "Paneer Chatpata",
    description: "Tangy and spicy cottage cheese curry made with pickles and lemon.",
    price: 270,
    category: "Curries & Sides",
    isVeg: true
  },
  {
    id: "c16",
    name: "Paneer Do Pyaza",
    description: "Paneer cooked in a rich gravy with double the amount of onions, added at two stages.",
    price: 270,
    category: "Curries & Sides",
    isVeg: true
  },

  // ═══════════════════════════════════════════
  // ROTIS & BREADS
  // ═══════════════════════════════════════════
  {
    id: "r1",
    name: "Tandoori Roti",
    description: "Whole wheat flatbread cooked in a traditional clay tandoor oven.",
    price: 35,
    category: "Rotis & Breads",
    isVeg: true
  },
  {
    id: "r2",
    name: "Butter Roti",
    description: "Tandoor baked whole wheat roti topped with pure butter.",
    price: 40,
    category: "Rotis & Breads",
    isVeg: true
  },
  {
    id: "r3",
    name: "Naan",
    description: "Tandoor baked refined flour leavened flatbread.",
    price: 45,
    category: "Rotis & Breads",
    isVeg: true
  },
  {
    id: "r4",
    name: "Butter Naan",
    description: "Fluffy leavened naan flatbread brushed with pure melted butter.",
    price: 65,
    category: "Rotis & Breads",
    isVeg: true,
    isBestseller: true
  },
  {
    id: "r5",
    name: "Kulcha",
    description: "Soft, round leavened tandoor flatbread.",
    price: 40,
    category: "Rotis & Breads",
    isVeg: true
  },
  {
    id: "r6",
    name: "Butter Kulcha",
    description: "Round tandoor kulcha topped with pure butter.",
    price: 45,
    category: "Rotis & Breads",
    isVeg: true
  },
  {
    id: "r7",
    name: "Garlic Naan",
    description: "Tandoor baked naan topped with chopped garlic and coriander.",
    price: 60,
    category: "Rotis & Breads",
    isVeg: true
  },
  {
    id: "r8",
    name: "Butter Garlic Naan",
    description: "Leavened naan topped with minced garlic and brushed with butter.",
    price: 70,
    category: "Rotis & Breads",
    isVeg: true
  },
  {
    id: "r9",
    name: "Chapati",
    description: "Tawa toasted flatbread made of whole wheat flour.",
    price: 30,
    category: "Rotis & Breads",
    isVeg: true
  },
  {
    id: "r10",
    name: "Pulka",
    description: "Soft, oil-free puff flatbread baked directly over an open flame.",
    price: 30,
    category: "Rotis & Breads",
    isVeg: true
  },
  {
    id: "r11",
    name: "Jawar Roti",
    description: "Traditional, gluten-free flatbread made of sorghum (jowar) flour, baked on tawa.",
    price: 35,
    category: "Rotis & Breads",
    isVeg: true
  },

  // ═══════════════════════════════════════════
  // TRADITIONAL THALIS
  // ═══════════════════════════════════════════
  {
    id: "th1",
    name: "South Indian Thali (Chapati)",
    description: "Traditional Southern platter featuring Chapati, Rice, Dal, Sambar, Rasam, Curry, Dry Veg, Papad, Sweet, Pickle, and Curd.",
    price: 190,
    category: "Traditional Thalis",
    isVeg: true
  },
  {
    id: "th2",
    name: "South Indian Thali (Tandoori Roti)",
    description: "Platter featuring Tandoori Roti, Rice, Dal, Sambar, Rasam, Curry, Dry Veg, Papad, Sweet, Pickle, and Curd.",
    price: 220,
    category: "Traditional Thalis",
    isVeg: true
  },
  {
    id: "th3",
    name: "Spl. North Indian Thali",
    description: "Premium North Indian platter featuring Roti, Jeera Rice, Paneer Curry, Mix Veg Curry, Dal, Dry Fry, Papad, Sweet, Pickle, and Curd.",
    price: 280,
    category: "Traditional Thalis",
    isVeg: true,
    isBestseller: true
  },

  // ═══════════════════════════════════════════
  // TEA & COFFEE
  // ═══════════════════════════════════════════
  {
    id: "tc1",
    name: "Tea",
    description: "Freshly brewed classic Indian milk tea.",
    price: 25,
    category: "Tea & Coffee",
    isVeg: true
  },
  {
    id: "tc2",
    name: "Black Tea",
    description: "Strong black tea brew without milk, flavored with lemon.",
    price: 25,
    category: "Tea & Coffee",
    isVeg: true
  },
  {
    id: "tc3",
    name: "Masala Tea",
    description: "Indian chai brewed with ginger, cardamom, cinnamon, and cloves.",
    price: 30,
    category: "Tea & Coffee",
    isVeg: true
  },
  {
    id: "tc4",
    name: "Advaitha Spl. Bellam Tea",
    description: "Signature hot tea sweetened with organic, healthy jaggery (bellam).",
    price: 30,
    category: "Tea & Coffee",
    isVeg: true,
    isBestseller: true
  },
  {
    id: "tc5",
    name: "Lemon Tea",
    description: "Hot, refreshing black tea flavored with fresh lemon juice.",
    price: 35,
    category: "Tea & Coffee",
    isVeg: true
  },
  {
    id: "tc6",
    name: "Hot Chocolate Tea",
    description: "Hot milk tea brewed with rich chocolate cocoa.",
    price: 40,
    category: "Tea & Coffee",
    isVeg: true
  },
  {
    id: "tc7",
    name: "Filter Coffee",
    description: "Authentic, hot South Indian decoction coffee frothed with milk.",
    price: 35,
    category: "Tea & Coffee",
    isVeg: true,
    isBestseller: true
  },
  {
    id: "tc8",
    name: "Advaitha Spl. Bellam Coffee",
    description: "South Indian filter coffee sweetened with organic jaggery (bellam).",
    price: 40,
    category: "Tea & Coffee",
    isVeg: true
  },
  {
    id: "tc9",
    name: "Black Coffee",
    description: "Strong hot decoction coffee served black without milk.",
    price: 30,
    category: "Tea & Coffee",
    isVeg: true
  },
  {
    id: "tc10",
    name: "Hot Chocolate Coffee",
    description: "Frothed hot coffee blended with rich cocoa chocolate.",
    price: 50,
    category: "Tea & Coffee",
    isVeg: true
  },
  {
    id: "tc11",
    name: "Milk",
    description: "Hot boiled milk, optionally sweetened.",
    price: 35,
    category: "Tea & Coffee",
    isVeg: true
  },
  {
    id: "tc12",
    name: "Boost / Bornvita / Horlicks",
    description: "Hot milk blended with Boost, Bournvita, or Horlicks.",
    price: 35,
    category: "Tea & Coffee",
    isVeg: true
  },

  // ═══════════════════════════════════════════
  // COLD BEVERAGES
  // ═══════════════════════════════════════════
  {
    id: "cv1",
    name: "Water Bottle",
    description: "Chilled packaged drinking water bottle.",
    price: 30,
    category: "Cold Beverages",
    isVeg: true
  },
  {
    id: "cv2",
    name: "Cool Drink (250Ml)",
    description: "Chilled carbonated soft drink pet bottle.",
    price: 25,
    category: "Cold Beverages",
    isVeg: true
  },
  {
    id: "cv3",
    name: "Cool Drink (600Ml)",
    description: "Chilled family size carbonated soft drink bottle.",
    price: 45,
    category: "Cold Beverages",
    isVeg: true
  },
  {
    id: "cv4",
    name: "Badam Milk",
    description: "Chilled almond milk flavored with saffron and cardamom, garnished with almond bits.",
    price: 60,
    category: "Cold Beverages",
    isVeg: true
  },
  {
    id: "cv5",
    name: "Maaza / Pulpy",
    description: "Chilled sweet mango beverage.",
    price: 30,
    category: "Cold Beverages",
    isVeg: true
  },
  {
    id: "cv6",
    name: "Spl. Butter Milk",
    description: "Chilled, thin spiced yogurt drink blended with green chillies, ginger, and curry leaves.",
    price: 45,
    category: "Cold Beverages",
    isVeg: true
  },
  {
    id: "cv7",
    name: "Spl. Sweet Lassi",
    description: "Thick, sweet frothed yogurt drink served chilled.",
    price: 70,
    category: "Cold Beverages",
    isVeg: true
  },
  {
    id: "cv8",
    name: "Plain Soda",
    description: "Chilled sparkling club soda.",
    price: 30,
    category: "Cold Beverages",
    isVeg: true
  },
  {
    id: "cv9",
    name: "Goli Soda (Flavours)",
    description: "Traditional Indian codd-neck bottle soda in various fruit flavors.",
    price: 40,
    category: "Cold Beverages",
    isVeg: true
  },
  {
    id: "cv10",
    name: "Jeera Soda",
    description: "Chilled carbonated beverage flavored with cumin (jeera) and black salt.",
    price: 25,
    category: "Cold Beverages",
    isVeg: true
  },
  {
    id: "cv11",
    name: "Hell",
    description: "Chilled Hell energy drink.",
    price: 80,
    category: "Cold Beverages",
    isVeg: true
  },
  {
    id: "cv12",
    name: "Redbull / Monster",
    description: "Chilled premium energy drink (Red Bull or Monster).",
    price: 150,
    category: "Cold Beverages",
    isVeg: true
  },

  // ═══════════════════════════════════════════
  // SWEET DESSERTS
  // ═══════════════════════════════════════════
  {
    id: "ds1",
    name: "Gulab Jamun",
    description: "Hot milk dumplings soaked in a sweet, rose-scented sugar syrup.",
    price: 70,
    category: "Sweet Desserts",
    isVeg: true,
    isBestseller: true
  },
  {
    id: "ds2",
    name: "Rasgulla",
    description: "Soft, spongy cottage cheese balls soaked in a light, sweet syrup.",
    price: 70,
    category: "Sweet Desserts",
    isVeg: true
  },
  {
    id: "ds3",
    name: "Ghee Rava Kesari",
    description: "Sweet orange semolina pudding cooked with pure ghee, sugar, raisins, and cashew nuts.",
    price: 70,
    category: "Sweet Desserts",
    isVeg: true
  }
];

export const getCategories = (): string[] => {
  return [...menuCategories];
};

export const getMenuByCategory = (category: string): MenuItem[] => {
  return menuData.filter((item) => item.category === category);
};

export const getBestsellers = (): MenuItem[] => {
  return menuData.filter((item) => item.isBestseller);
};
