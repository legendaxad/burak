import {
  ProductCollection,
  ProductSize,
  ProductStatus,
  ProductVolume,
} from "../../libs/enums/product.enum";

/**
 * Demo menu for the BURAK restaurant (Turkish / Mediterranean grill).
 *
 * - Prices are in KRW, matching the existing catalogue.
 * - Food uses `size` and drinks use `volume` (litres), matching the admin panel and the React client.
 * - `imageUrl` is downloaded once into `uploads/products/seed-<key>.jpg`. The product stores the
 *   relative path, the same format multer produces, because clients render `${serverApi}/${path}`.
 * - `key` is the stable seed identifier. Never rename a key once seeded: it is hashed into the
 *   document `_id`.
 */
export interface SeedProduct {
  key: string;
  productName: string;
  productCollection: ProductCollection;
  productStatus: ProductStatus;
  productPrice: number;
  productLeftCount: number;
  productSize?: ProductSize;
  productVolume?: ProductVolume;
  productDesc: string;
  imageUrl: string;
}

const MEAL = (file: string) =>
  `https://www.themealdb.com/images/media/meals/${file}`;
const DRINK = (file: string) =>
  `https://www.thecocktaildb.com/images/media/drink/${file}`;

const { DISH, SALAD, DESSERT, DRINK: DRINKS, OTHER } = ProductCollection;
const { PROCESS, PAUSE } = ProductStatus;
const { NORMAL, LARGE, SET } = ProductSize;

export const seedProducts: SeedProduct[] = [
  /* ───────────── DISH: grill & mains ───────────── */
  {
    key: "adana-kebab",
    productName: "Adana Kebab",
    productCollection: DISH,
    productStatus: PROCESS,
    productPrice: 16500,
    productLeftCount: 40,
    productSize: NORMAL,
    productDesc:
      "Hand-minced lamb with red pepper flakes, grilled on a wide skewer over charcoal. Served with lavash, sumac onions, grilled tomato and pepper.",
    imageUrl: MEAL("04axct1763793018.jpg"),
  },
  {
    key: "adana-kebab-large",
    productName: "Adana Kebab",
    productCollection: DISH,
    productStatus: PROCESS,
    productPrice: 22500,
    productLeftCount: 25,
    productSize: LARGE,
    productDesc:
      "Double skewer of our charcoal-grilled Adana kebab, served with bulgur pilaf, lavash, sumac onions and grilled vegetables. Ideal for big appetites.",
    imageUrl: MEAL("04axct1763793018.jpg"),
  },
  {
    key: "lamb-souvlaki-skewers",
    productName: "Lamb & Lemon Souvlaki",
    productCollection: DISH,
    productStatus: PROCESS,
    productPrice: 17500,
    productLeftCount: 30,
    productSize: NORMAL,
    productDesc:
      "Tender lamb leg cubes marinated in lemon, garlic and oregano, chargrilled and served with warm pita and house tzatziki.",
    imageUrl: MEAL("rjhf741585564676.jpg"),
  },
  {
    key: "smoky-chicken-shish",
    productName: "Smoky Chicken Shish",
    productCollection: DISH,
    productStatus: PROCESS,
    productPrice: 13500,
    productLeftCount: 45,
    productSize: NORMAL,
    productDesc:
      "Chicken thigh skewers marinated in smoked paprika, yoghurt and garlic. Served with vermicelli rice and a crisp shepherd salad.",
    imageUrl: MEAL("3um6il1763794322.jpg"),
  },
  {
    key: "chicken-shawarma-plate",
    productName: "Chicken Shawarma Plate",
    productCollection: DISH,
    productStatus: PROCESS,
    productPrice: 12500,
    productLeftCount: 50,
    productSize: NORMAL,
    productDesc:
      "Slow-roasted spiced chicken shaved thin, with garlic-herb yoghurt sauce, pickles, fries and warm flatbread.",
    imageUrl: MEAL("hcg6l91763596970.jpg"),
  },
  {
    key: "turkish-lahmacun",
    productName: "Turkish Lahmacun",
    productCollection: DISH,
    productStatus: PROCESS,
    productPrice: 8500,
    productLeftCount: 60,
    productSize: NORMAL,
    productDesc:
      "Paper-thin stone-baked flatbread topped with spiced minced lamb, tomato and parsley. Squeeze lemon, add herbs, roll and enjoy.",
    imageUrl: MEAL("tqd3ac1763786065.jpg"),
  },
  {
    key: "turkish-lahmacun-set",
    productName: "Turkish Lahmacun",
    productCollection: DISH,
    productStatus: PROCESS,
    productPrice: 15000,
    productLeftCount: 30,
    productSize: SET,
    productDesc:
      "Lunch set: two stone-baked lahmacun with a side of ezme salad and a glass of ayran.",
    imageUrl: MEAL("tqd3ac1763786065.jpg"),
  },
  {
    key: "kofta-burger",
    productName: "Kofta Burger",
    productCollection: DISH,
    productStatus: PROCESS,
    productPrice: 12000,
    productLeftCount: 35,
    productSize: NORMAL,
    productDesc:
      "Chargrilled beef and lamb kofta patty in a toasted brioche bun with tomato, red onion, rocket and smoked pepper mayo.",
    imageUrl: MEAL("lgmnff1763789847.jpg"),
  },
  {
    key: "lamb-tzatziki-burger",
    productName: "Lamb Tzatziki Burger",
    productCollection: DISH,
    productStatus: PROCESS,
    productPrice: 13500,
    productLeftCount: 30,
    productSize: NORMAL,
    productDesc:
      "Herbed lamb patty, crumbled feta, cucumber and a generous spoon of tzatziki in a soft sesame bun.",
    imageUrl: MEAL("k420tj1585565244.jpg"),
  },
  {
    key: "turkish-lamb-pilaf",
    productName: "Turkish Lamb Pilaf",
    productCollection: DISH,
    productStatus: PROCESS,
    productPrice: 15000,
    productLeftCount: 25,
    productSize: NORMAL,
    productDesc:
      "Fragrant rice cooked in lamb stock with braised lamb shoulder, chickpeas, currants and toasted almonds.",
    imageUrl: MEAL("cr2kyr1763793839.jpg"),
  },
  {
    key: "slow-roast-lamb-shoulder",
    productName: "Slow-Roast Lamb Shoulder",
    productCollection: DISH,
    productStatus: PAUSE,
    productPrice: 48000,
    productLeftCount: 0,
    productSize: LARGE,
    productDesc:
      "Weekend sharing platter for 2–3: lamb shoulder roasted for six hours with cinnamon, fennel and citrus, served with pilaf and flatbreads. Available Saturday and Sunday only.",
    imageUrl: MEAL("gr4lo51763791826.jpg"),
  },
  {
    key: "chilli-ginger-lamb-chops",
    productName: "Chilli Ginger Lamb Chops",
    productCollection: DISH,
    productStatus: PROCESS,
    productPrice: 26000,
    productLeftCount: 18,
    productSize: NORMAL,
    productDesc:
      "Four French-trimmed lamb chops glazed with chilli, ginger and pomegranate molasses, grilled to medium and served with roasted potatoes.",
    imageUrl: MEAL("8xuvhj1763794991.jpg"),
  },
  {
    key: "imam-bayildi-bbq-lamb",
    productName: "Imam Bayildi with BBQ Lamb",
    productCollection: DISH,
    productStatus: PROCESS,
    productPrice: 18000,
    productLeftCount: 20,
    productSize: NORMAL,
    productDesc:
      "Olive-oil braised aubergine stuffed with onion, tomato and garlic, topped with barbecued lamb and cool tzatziki.",
    imageUrl: MEAL("ampz9v1763787134.jpg"),
  },
  {
    key: "moussaka",
    productName: "Moussaka",
    productCollection: DISH,
    productStatus: PROCESS,
    productPrice: 15500,
    productLeftCount: 22,
    productSize: NORMAL,
    productDesc:
      "Layers of roasted aubergine, potato and spiced beef ragù, finished with a golden béchamel crust. Baked fresh every morning.",
    imageUrl: MEAL("ctg8jd1585563097.jpg"),
  },
  {
    key: "circassian-walnut-chicken",
    productName: "Roast Chicken with Walnut Sauce",
    productCollection: DISH,
    productStatus: PROCESS,
    productPrice: 16000,
    productLeftCount: 24,
    productSize: NORMAL,
    productDesc:
      "Half a roast chicken served over a creamy Circassian-style walnut and garlic sauce with paprika butter.",
    imageUrl: MEAL("ro8mzj1763800655.jpg"),
  },
  {
    key: "lamb-apricot-meatballs",
    productName: "Lamb & Apricot Meatballs",
    productCollection: DISH,
    productStatus: PROCESS,
    productPrice: 14500,
    productLeftCount: 28,
    productSize: NORMAL,
    productDesc:
      "Juicy lamb meatballs simmered with dried apricots in a warm-spiced tomato sauce, served with buttered bulgur.",
    imageUrl: MEAL("72fgzj1764109947.jpg"),
  },
  {
    key: "garides-saganaki",
    productName: "Prawn Saganaki",
    productCollection: DISH,
    productStatus: PROCESS,
    productPrice: 19500,
    productLeftCount: 16,
    productSize: NORMAL,
    productDesc:
      "King prawns baked in a rich tomato, garlic and chilli sauce under melting feta. Served with crusty bread for dipping.",
    imageUrl: MEAL("wuvryu1468232995.jpg"),
  },
  {
    key: "sea-bass-ginger",
    productName: "Pan-Seared Sea Bass",
    productCollection: DISH,
    productStatus: PROCESS,
    productPrice: 24000,
    productLeftCount: 14,
    productSize: NORMAL,
    productDesc:
      "Crispy-skinned sea bass fillet with sizzled ginger, chilli and spring onions, served on seasonal greens.",
    imageUrl: MEAL("tqd7s21763780609.jpg"),
  },
  {
    key: "baked-salmon-fennel",
    productName: "Baked Salmon with Fennel",
    productCollection: DISH,
    productStatus: PROCESS,
    productPrice: 23000,
    productLeftCount: 15,
    productSize: NORMAL,
    productDesc:
      "Norwegian salmon fillet roasted with fennel, cherry tomatoes, olives and lemon. A lighter choice from our oven.",
    imageUrl: MEAL("1548772327.jpg"),
  },
  {
    key: "kumpir",
    productName: "Kumpir Loaded Potato",
    productCollection: DISH,
    productStatus: PROCESS,
    productPrice: 9500,
    productLeftCount: 35,
    productSize: NORMAL,
    productDesc:
      "Istanbul street classic: a giant baked potato whipped with butter and kaşar cheese, loaded with corn, olives, pickles and sausage.",
    imageUrl: MEAL("mlchx21564916997.jpg"),
  },
  {
    key: "cumin-lamb-wrap",
    productName: "Spicy Cumin Lamb Wrap",
    productCollection: DISH,
    productStatus: PROCESS,
    productPrice: 11500,
    productLeftCount: 40,
    productSize: NORMAL,
    productDesc:
      "Cumin-spiced grilled lamb wrapped in lavash with crunchy slaw and spicy mayo. Served with a side of fries.",
    imageUrl: MEAL("jyylmo1763790808.jpg"),
  },
  {
    key: "falafel-pita-wrap",
    productName: "Falafel Pita Wrap",
    productCollection: DISH,
    productStatus: PROCESS,
    productPrice: 9000,
    productLeftCount: 40,
    productSize: NORMAL,
    productDesc:
      "Crispy chickpea falafel in warm pita with tahini sauce, tomato, cucumber, pickled turnip and parsley. Vegan.",
    imageUrl: MEAL("ae6clc1760524712.jpg"),
  },
  {
    key: "shakshuka",
    productName: "Shakshuka",
    productCollection: DISH,
    productStatus: PROCESS,
    productPrice: 10500,
    productLeftCount: 30,
    productSize: NORMAL,
    productDesc:
      "Eggs gently poached in a spiced tomato and pepper sauce, finished with feta and herbs. Served in the pan with fresh bread. All-day brunch.",
    imageUrl: MEAL("g373701551450225.jpg"),
  },

  /* ───────────── SALAD ───────────── */
  {
    key: "ezme-salad",
    productName: "Ezme Salad",
    productCollection: SALAD,
    productStatus: PROCESS,
    productPrice: 6500,
    productLeftCount: 40,
    productSize: NORMAL,
    productDesc:
      "Finely chopped tomato, pepper, onion and parsley with pomegranate molasses and chilli. A spicy kebab-house favourite.",
    imageUrl: MEAL("pb6mj11763788331.jpg"),
  },
  {
    key: "shepherds-salad",
    productName: "Shepherd's Salad",
    productCollection: SALAD,
    productStatus: PROCESS,
    productPrice: 8000,
    productLeftCount: 35,
    productSize: NORMAL,
    productDesc:
      "Tomato, cucumber, roasted pepper and red onion with grated white cheese and a red wine vinaigrette.",
    imageUrl: MEAL("bqx8mc1782684286.jpg"),
  },
  {
    key: "chicken-quinoa-greek-salad",
    productName: "Chicken Quinoa Greek Salad",
    productCollection: SALAD,
    productStatus: PROCESS,
    productPrice: 12000,
    productLeftCount: 25,
    productSize: NORMAL,
    productDesc:
      "Grilled chicken breast on quinoa with tomato, cucumber, Kalamata olives, red onion and feta, dressed with lemon and oregano.",
    imageUrl: MEAL("k29viq1585565980.jpg"),
  },
  {
    key: "aubergine-couscous-salad",
    productName: "Roasted Aubergine Couscous Salad",
    productCollection: SALAD,
    productStatus: PROCESS,
    productPrice: 9500,
    productLeftCount: 25,
    productSize: NORMAL,
    productDesc:
      "Herby couscous with roasted aubergine, chickpeas, mint, pomegranate seeds and a tahini-lemon dressing. Vegan.",
    imageUrl: MEAL("02s6gc1763799560.jpg"),
  },
  {
    key: "pomegranate-salad",
    productName: "Pomegranate & Walnut Salad",
    productCollection: SALAD,
    productStatus: PROCESS,
    productPrice: 8500,
    productLeftCount: 30,
    productSize: NORMAL,
    productDesc:
      "Crisp greens, pomegranate seeds, toasted walnuts and herbs with a sweet-sour pomegranate molasses dressing.",
    imageUrl: MEAL("fqpqml1764359125.jpg"),
  },
  {
    key: "salmon-avocado-salad",
    productName: "Salmon Avocado Salad",
    productCollection: SALAD,
    productStatus: PROCESS,
    productPrice: 14500,
    productLeftCount: 18,
    productSize: NORMAL,
    productDesc:
      "Seared salmon with ripe avocado, baby spinach, cucumber and toasted seeds in a lemon-dill dressing.",
    imageUrl: MEAL("1549542994.jpg"),
  },
  {
    key: "sweet-potato-salad",
    productName: "Warm Sweet Potato Salad",
    productCollection: SALAD,
    productStatus: PROCESS,
    productPrice: 8500,
    productLeftCount: 25,
    productSize: NORMAL,
    productDesc:
      "Roasted cumin sweet potato with rocket, red onion, crumbled feta and a garlic-yoghurt drizzle.",
    imageUrl: MEAL("z458v91763817681.jpg"),
  },

  /* ───────────── OTHER: meze, soups & sides ───────────── */
  {
    key: "mercimek-corba",
    productName: "Red Lentil Soup",
    productCollection: OTHER,
    productStatus: PROCESS,
    productPrice: 6000,
    productLeftCount: 50,
    productSize: NORMAL,
    productDesc:
      "Traditional mercimek çorbası: silky red lentil soup with mint-chilli butter and a lemon wedge. Served with bread.",
    imageUrl: MEAL("58oia61564916529.jpg"),
  },
  {
    key: "classic-hummus",
    productName: "Classic Hummus",
    productCollection: OTHER,
    productStatus: PROCESS,
    productPrice: 6500,
    productLeftCount: 45,
    productSize: NORMAL,
    productDesc:
      "Creamy chickpea and tahini dip with extra virgin olive oil, paprika and warm pita.",
    imageUrl: MEAL("gpon5u1763801180.jpg"),
  },
  {
    key: "cacik",
    productName: "Cacık",
    productCollection: OTHER,
    productStatus: PROCESS,
    productPrice: 5500,
    productLeftCount: 40,
    productSize: NORMAL,
    productDesc:
      "Cool strained yoghurt with grated cucumber, garlic, dill and mint. The perfect partner for anything off the grill.",
    imageUrl: MEAL("16zbeu1763789342.jpg"),
  },
  {
    key: "smoked-aubergine-puree",
    productName: "Smoked Aubergine Purée",
    productCollection: OTHER,
    productStatus: PROCESS,
    productPrice: 7000,
    productLeftCount: 30,
    productSize: NORMAL,
    productDesc:
      "Fire-charred aubergine whipped with tahini, garlic and lemon, topped with olive oil and pomegranate.",
    imageUrl: MEAL("8c8m4q1763791156.jpg"),
  },
  {
    key: "falafel-plate",
    productName: "Falafel Meze (6 pcs)",
    productCollection: OTHER,
    productStatus: PROCESS,
    productPrice: 8000,
    productLeftCount: 40,
    productSize: NORMAL,
    productDesc:
      "Six golden chickpea and herb falafel with tahini dip and pickled vegetables. Vegan.",
    imageUrl: MEAL("u5e9qq1763795441.jpg"),
  },
  {
    key: "cheese-borek",
    productName: "Cheese Börek",
    productCollection: OTHER,
    productStatus: PROCESS,
    productPrice: 7500,
    productLeftCount: 30,
    productSize: NORMAL,
    productDesc:
      "Flaky filo pastry layered with white cheese and parsley, baked until crisp and golden.",
    imageUrl: MEAL("oal8x31764119345.jpg"),
  },
  {
    key: "stuffed-vine-leaves",
    productName: "Stuffed Vine Leaves",
    productCollection: OTHER,
    productStatus: PROCESS,
    productPrice: 7500,
    productLeftCount: 30,
    productSize: NORMAL,
    productDesc:
      "Yaprak sarma: vine leaves hand-rolled with herbed rice, pine nuts and currants, served cold with lemon and yoghurt.",
    imageUrl: MEAL("lqshrh1779648160.jpg"),
  },
  {
    key: "cumin-lemon-chicken-wings",
    productName: "Cumin & Lemon Chicken Wings",
    productCollection: OTHER,
    productStatus: PROCESS,
    productPrice: 11000,
    productLeftCount: 35,
    productSize: NORMAL,
    productDesc:
      "Eight grilled chicken wings with cumin, lemon and garlic, served with cacık for dipping.",
    imageUrl: MEAL("4hzyvq1763792564.jpg"),
  },
  {
    key: "griddled-flatbread",
    productName: "Griddled Flatbread",
    productCollection: OTHER,
    productStatus: PROCESS,
    productPrice: 3000,
    productLeftCount: 80,
    productSize: NORMAL,
    productDesc:
      "Freshly griddled flatbread brushed with garlic butter and za'atar.",
    imageUrl: MEAL("8825lo1763815264.jpg"),
  },
  {
    key: "vermicelli-rice",
    productName: "Vermicelli Rice Pilaf",
    productCollection: OTHER,
    productStatus: PROCESS,
    productPrice: 4000,
    productLeftCount: 60,
    productSize: NORMAL,
    productDesc:
      "Buttery Turkish rice cooked with toasted vermicelli. A classic side for kebabs.",
    imageUrl: MEAL("xw1ruy1763786501.jpg"),
  },

  /* ───────────── DESSERT (enum value is "DESERT") ───────────── */
  {
    key: "pistachio-baklava",
    productName: "Pistachio Baklava",
    productCollection: DESSERT,
    productStatus: PROCESS,
    productPrice: 8500,
    productLeftCount: 40,
    productSize: NORMAL,
    productDesc:
      "Crisp layers of buttered filo with spiced nuts and pistachio, soaked in light syrup and finished with dark chocolate. Four pieces.",
    imageUrl: MEAL("ytme8t1764111401.jpg"),
  },
  {
    key: "pistachio-kunafa-cake",
    productName: "Pistachio Kunafa Chocolate Cake",
    productCollection: DESSERT,
    productStatus: PROCESS,
    productPrice: 9500,
    productLeftCount: 15,
    productSize: NORMAL,
    productDesc:
      "Rich chocolate sponge filled with crunchy toasted kataifi and pistachio cream. Our pastry chef's signature.",
    imageUrl: MEAL("yh3sg71763741307.jpg"),
  },
  {
    key: "walnut-date-honey-cake",
    productName: "Walnut, Date & Honey Cake",
    productCollection: DESSERT,
    productStatus: PROCESS,
    productPrice: 7500,
    productLeftCount: 20,
    productSize: NORMAL,
    productDesc:
      "Moist spiced cake with dates and walnuts, glazed with warm honey. Served with clotted cream.",
    imageUrl: MEAL("towo9c1763814590.jpg"),
  },
  {
    key: "turkish-delight-mess",
    productName: "Apricot & Turkish Delight Mess",
    productCollection: DESSERT,
    productStatus: PROCESS,
    productPrice: 8000,
    productLeftCount: 20,
    productSize: NORMAL,
    productDesc:
      "Crushed meringue, whipped cream, poached apricots and rose Turkish delight, layered in a glass.",
    imageUrl: MEAL("p277uc1764109195.jpg"),
  },
  {
    key: "pistachio-cake",
    productName: "Pistachio Cake",
    productCollection: DESSERT,
    productStatus: PROCESS,
    productPrice: 8000,
    productLeftCount: 18,
    productSize: NORMAL,
    productDesc:
      "Light Antep pistachio sponge with lemon syrup and pistachio buttercream.",
    imageUrl: MEAL("xvgpng1764121726.jpg"),
  },
  {
    key: "honey-yogurt-cheesecake",
    productName: "Honey Yoghurt Cheesecake",
    productCollection: DESSERT,
    productStatus: PROCESS,
    productPrice: 7500,
    productLeftCount: 20,
    productSize: NORMAL,
    productDesc:
      "Baked Greek-yoghurt cheesecake on a biscuit base, drizzled with thyme honey and toasted almonds.",
    imageUrl: MEAL("y2irzl1585563479.jpg"),
  },
  {
    key: "white-chocolate-creme-brulee",
    productName: "White Chocolate Crème Brûlée",
    productCollection: DESSERT,
    productStatus: PROCESS,
    productPrice: 8000,
    productLeftCount: 16,
    productSize: NORMAL,
    productDesc:
      "Silky white chocolate custard under a crackling caramelised sugar crust.",
    imageUrl: MEAL("uryqru1511798039.jpg"),
  },
  {
    key: "chocolate-souffle",
    productName: "Chocolate Soufflé",
    productCollection: DESSERT,
    productStatus: PAUSE,
    productPrice: 9000,
    productLeftCount: 0,
    productSize: NORMAL,
    productDesc:
      "Baked to order with dark chocolate and served with vanilla ice cream. Please allow 15 minutes. Temporarily unavailable.",
    imageUrl: MEAL("twspvx1511784937.jpg"),
  },
  {
    key: "churros-chocolate",
    productName: "Churros with Salted Caramel",
    productCollection: DESSERT,
    productStatus: PROCESS,
    productPrice: 7000,
    productLeftCount: 30,
    productSize: NORMAL,
    productDesc:
      "Cinnamon-sugar churros with warm chocolate and salted caramel dipping sauces.",
    imageUrl: MEAL("erzs951763296201.jpg"),
  },

  /* ───────────── DRINK (volume in litres) ───────────── */
  {
    key: "ayran",
    productName: "Ayran",
    productCollection: DRINKS,
    productStatus: PROCESS,
    productPrice: 3500,
    productLeftCount: 80,
    productVolume: ProductVolume.HALF,
    productDesc:
      "Chilled, frothy salted yoghurt drink. The traditional match for kebabs.",
    imageUrl: DRINK("m1suzm1487603970.jpg"),
  },
  {
    key: "strawberry-lemonade",
    productName: "Strawberry Lemonade",
    productCollection: DRINKS,
    productStatus: PROCESS,
    productPrice: 5500,
    productLeftCount: 50,
    productVolume: ProductVolume.HALF,
    productDesc:
      "House-made lemonade blended with fresh strawberries and mint.",
    imageUrl: DRINK("spvvxp1468924425.jpg"),
  },
  {
    key: "strawberry-lemonade-jug",
    productName: "Strawberry Lemonade",
    productCollection: DRINKS,
    productStatus: PROCESS,
    productPrice: 13000,
    productLeftCount: 20,
    productVolume: ProductVolume.ONE_POINT_FIVE,
    productDesc:
      "Sharing jug of our house strawberry lemonade, serves 3–4.",
    imageUrl: DRINK("spvvxp1468924425.jpg"),
  },
  {
    key: "fresh-limeade",
    productName: "Fresh Mint Limeade",
    productCollection: DRINKS,
    productStatus: PROCESS,
    productPrice: 5000,
    productLeftCount: 50,
    productVolume: ProductVolume.HALF,
    productDesc: "Freshly squeezed lime with mint, cane sugar and soda.",
    imageUrl: DRINK("5jdp5r1487603680.jpg"),
  },
  {
    key: "mango-lassi",
    productName: "Mango Yoghurt Smoothie",
    productCollection: DRINKS,
    productStatus: PROCESS,
    productPrice: 6000,
    productLeftCount: 40,
    productVolume: ProductVolume.HALF,
    productDesc:
      "Ripe Alphonso mango blended with yoghurt, a touch of honey and cardamom.",
    imageUrl: DRINK("1bw6sd1487603816.jpg"),
  },
  {
    key: "mango-orange-smoothie",
    productName: "Mango Orange Smoothie",
    productCollection: DRINKS,
    productStatus: PROCESS,
    productPrice: 6500,
    productLeftCount: 35,
    productVolume: ProductVolume.HALF,
    productDesc: "Mango, fresh orange juice and banana blended over ice.",
    imageUrl: DRINK("vdp2do1487603520.jpg"),
  },
  {
    key: "apple-berry-smoothie",
    productName: "Apple Berry Smoothie",
    productCollection: DRINKS,
    productStatus: PROCESS,
    productPrice: 6500,
    productLeftCount: 35,
    productVolume: ProductVolume.HALF,
    productDesc: "Green apple, mixed berries and yoghurt, no added sugar.",
    imageUrl: DRINK("xwqvur1468876473.jpg"),
  },
  {
    key: "iced-coffee",
    productName: "Iced Latte",
    productCollection: DRINKS,
    productStatus: PROCESS,
    productPrice: 5000,
    productLeftCount: 60,
    productVolume: ProductVolume.HALF,
    productDesc: "Double espresso over ice with fresh cold milk.",
    imageUrl: DRINK("ytprxy1454513855.jpg"),
  },
  {
    key: "spiced-chai",
    productName: "Spiced Milk Tea",
    productCollection: DRINKS,
    productStatus: PROCESS,
    productPrice: 4500,
    productLeftCount: 50,
    productVolume: ProductVolume.HALF,
    productDesc:
      "Black tea simmered with milk, cinnamon, cardamom, clove and ginger.",
    imageUrl: DRINK("uyrpww1441246384.jpg"),
  },
  {
    key: "spanish-hot-chocolate",
    productName: "Thick Hot Chocolate",
    productCollection: DRINKS,
    productStatus: PROCESS,
    productPrice: 5500,
    productLeftCount: 40,
    productVolume: ProductVolume.HALF,
    productDesc:
      "Rich, spoon-thick dark hot chocolate. Perfect with churros.",
    imageUrl: DRINK("pra8vt1487603054.jpg"),
  },
  {
    key: "tropical-fruit-punch",
    productName: "Tropical Fruit Punch",
    productCollection: DRINKS,
    productStatus: PAUSE,
    productPrice: 14000,
    productLeftCount: 0,
    productVolume: ProductVolume.ONE_POINT_FIVE,
    productDesc:
      "Summer sharing jug of pineapple, passion fruit, orange and grenadine. Back next season.",
    imageUrl: DRINK("wsyvrt1468876267.jpg"),
  },
];
