import type { Recipe } from '../types/recipe';

export type KonguCategory =
  | 'All'
  | 'Kongu Chicken'
  | 'Kuzhambu'
  | 'Millets'
  | 'Gingelly-Oil';

export interface KonguRecipeMeta {
  recipeId: string;
  tamilName: string;
  region: string;
  badgeTone: 'turmeric' | 'leaf';
  category: Exclude<KonguCategory, 'All'>;
  regionNote: string;
  konguTip: string;
}

export interface KovilDish {
  id: string;
  recipeId: string;
  name: string;
  tamilName: string;
  festival: 'Pongal' | 'Aadi' | 'Karthigai Deepam';
  occasionNote: string;
  traditionNote: string;
}

export interface FestivalCalendarItem {
  festival: 'Pongal' | 'Aadi' | 'Karthigai Deepam';
  tamilName: string;
  season: string;
  description: string;
  linkedRecipeId: string;
  linkedDishName: string;
}

export interface CookingBasicTopic {
  id: string;
  title: string;
  tamilTitle: string;
  summary: string;
  techniqueNote: string;
  caption: string;
}

export interface GlossaryEntry {
  term: string;
  tamil: string;
  pronunciation: string;
  meaning: string;
}

export const KONGU_CATEGORIES: KonguCategory[] = [
  'All',
  'Kongu Chicken',
  'Kuzhambu',
  'Millets',
  'Gingelly-Oil',
];

export const KONGU_RECIPES: Recipe[] = [
  {
    id: 'kongu-nattu-kozhi-kuzhambu',
    name: 'Kongu Nattu Kozhi Kuzhambu',
    servings: 4,
    createdAt: '2026-01-15T10:00:00.000Z',
    ingredients: [
      { name: 'Country chicken (bone-in)', grams: 600, unit: 'g', originalPhrase: 'arai kilo nattu kozhi' },
      { name: 'Small shallots (chinna vengayam)', grams: 150, unit: 'g', originalPhrase: 'oru kai niraiya vengayam' },
      { name: 'Fresh grated coconut', grams: 65, unit: 'g', originalPhrase: 'arai moodi thengai' },
      { name: 'Coriander seeds (malli)', grams: 22, unit: 'g', originalPhrase: 'moonu spoon malli' },
      { name: 'Dry red chillies', grams: 12, unit: 'g', originalPhrase: 'ettu varamilagai' },
      { name: 'Cold-pressed gingelly oil (nallennai)', grams: 45, unit: 'ml', originalPhrase: 'naalu spoon nallennai' },
      { name: 'Turmeric powder', grams: 4, unit: 'g', originalPhrase: 'konjam manjal' },
      { name: 'Salt', grams: 10, unit: 'g', originalPhrase: 'thevaiyana uppu' },
    ],
    steps: [
      'Dry-roast coriander seeds, dry red chillies, fennel, and black pepper in a heavy pan until fragrant, then grind with shallots and fresh coconut into a coarse masala paste.',
      'Heat gingelly oil in a mud pot (manpaanai) or heavy vessel, temper curry leaves and crushed shallots, and sauté until translucent.',
      'Add turmeric-rubbed country chicken pieces and sear on medium heat for 6–8 minutes until the moisture releases.',
      'Stir in the freshly ground Kongu masala paste with 2 cups of warm water and salt, cover, and simmer gently for 25 minutes until the oil separates.',
    ],
  },
  {
    id: 'kongu-vendhaya-kuzhambu',
    name: 'Kongu Vendhaya Kuzhambu',
    servings: 4,
    createdAt: '2026-01-16T10:00:00.000Z',
    ingredients: [
      { name: 'Tamarind (deseeded)', grams: 25, unit: 'g', originalPhrase: 'periya elumichai alavu puli' },
      { name: 'Small shallots (chinna vengayam)', grams: 120, unit: 'g', originalPhrase: 'oru kai chinna vengayam' },
      { name: 'Fenugreek seeds (vendhayam)', grams: 10, unit: 'g', originalPhrase: 'oru spoon vendhayam' },
      { name: 'Cold-pressed gingelly oil (nallennai)', grams: 50, unit: 'ml', originalPhrase: 'kuzhambu mela nallennai' },
      { name: 'Coriander powder', grams: 14, unit: 'g', originalPhrase: 'rendu spoon malli podi' },
      { name: 'Red chilli powder', grams: 8, unit: 'g', originalPhrase: 'oru spoon milagai podi' },
      { name: 'Jaggery (vellam)', grams: 8, unit: 'g', originalPhrase: 'oru chinna thundu vellam' },
    ],
    steps: [
      'Soak tamarind in warm water for 15 minutes and squeeze out 2 cups of thick extract.',
      'Warm gingelly oil in a heavy pan, toast fenugreek seeds slowly until golden-amber (never burnt), and sauté whole shallots with garlic and curry leaves.',
      'Add coriander and chilli powders briefly, pour in the tamarind extract and salt, and boil until reduced by a third.',
      'Finish with a small piece of jaggery and a raw drizzle of gingelly oil off the flame.',
    ],
  },
  {
    id: 'kongu-ragi-kali',
    name: 'Ragi Kali',
    servings: 4,
    createdAt: '2026-01-17T10:00:00.000Z',
    ingredients: [
      { name: 'Finger millet flour (ragi maavu)', grams: 240, unit: 'g', originalPhrase: 'rendu tumbler ragi maavu' },
      { name: 'Broken raw rice (kurunai)', grams: 60, unit: 'g', originalPhrase: 'oru kai kurunai arisi' },
      { name: 'Water', grams: 750, unit: 'ml', originalPhrase: 'aaru tumbler thanni' },
      { name: 'Salt', grams: 6, unit: 'g', originalPhrase: 'oru sittigai uppu' },
      { name: 'Gingelly oil (for shaping)', grams: 15, unit: 'ml', originalPhrase: 'kai la thadava nallennai' },
    ],
    steps: [
      'Boil water with salt and broken raw rice in a thick-bottomed pot until the rice is soft.',
      'Lower the flame and mound the ragi flour gently on top without stirring; cover and steam for 5 minutes.',
      'Use a sturdy wooden kali kuchi (stirring stick) to fold and beat the flour briskly until smooth and lump-free.',
      'Wet palms with water or a drop of gingelly oil, roll into warm spheres, and serve alongside mochai or karuvattu kuzhambu.',
    ],
  },
  {
    id: 'kongu-kambu-koozh',
    name: 'Kambu Koozh',
    servings: 4,
    createdAt: '2026-01-18T10:00:00.000Z',
    ingredients: [
      { name: 'Pearl millet (kambu, coarsely broken)', grams: 200, unit: 'g', originalPhrase: 'oru padi kambu' },
      { name: 'Thin buttermilk (neer mor)', grams: 500, unit: 'ml', originalPhrase: 'rendu sombu mor' },
      { name: 'Small shallots (finely sliced)', grams: 60, unit: 'g', originalPhrase: 'konjam chinna vengayam' },
      { name: 'Salt', grams: 8, unit: 'g', originalPhrase: 'thevaiyana uppu' },
    ],
    steps: [
      'Pulse dry pearl millet briefly in a mixer or stone mortar to crack the grains, then soak for 2 hours.',
      'Cook the cracked kambu in plenty of water over a low flame, stirring steadily until thick and glossy.',
      'Transfer to an earthen pot and leave covered overnight to ferment gently.',
      'Next morning, whisk the cooled porridge with thin buttermilk, salt, and crisp raw shallots before serving.',
    ],
  },
  {
    id: 'kongu-arisi-paruppu-sadam',
    name: 'Arisi Paruppu Sadam',
    servings: 4,
    createdAt: '2026-01-19T10:00:00.000Z',
    ingredients: [
      { name: 'Ponni raw rice', grams: 250, unit: 'g', originalPhrase: 'oru ulakku arisi' },
      { name: 'Toor dal (split pigeon peas)', grams: 90, unit: 'g', originalPhrase: 'kaal ulakku paruppu' },
      { name: 'Small shallots', grams: 100, unit: 'g', originalPhrase: 'oru kai chinna vengayam' },
      { name: 'Garlic cloves', grams: 20, unit: 'g', originalPhrase: 'pathu pallu poondu' },
      { name: 'Cold-pressed gingelly oil (nallennai)', grams: 35, unit: 'ml', originalPhrase: 'moonu spoon nallennai' },
      { name: 'Turmeric powder', grams: 3, unit: 'g', originalPhrase: 'arai spoon manjal' },
      { name: 'Salt', grams: 9, unit: 'g', originalPhrase: 'thevaiyana uppu' },
    ],
    steps: [
      'Wash rice and toor dal together and soak for 20 minutes.',
      'Heat gingelly oil in a pressure pan, temper mustard, cumin, crushed garlic, curry leaves, and whole shallots.',
      'Add chopped tomato, turmeric, and sambar powder, then stir in the drained rice and dal.',
      'Pour 3.5 cups of water with salt, cook for 3 whistles, and finish with a spoon of ghee or raw gingelly oil.',
    ],
  },
  {
    id: 'kovil-sakkarai-pongal',
    name: 'Sakkarai Pongal',
    servings: 6,
    createdAt: '2026-01-20T10:00:00.000Z',
    ingredients: [
      { name: 'New harvest raw rice (pacharisi)', grams: 200, unit: 'g', originalPhrase: 'oru ulakku pacharisi' },
      { name: 'Split yellow moong dal (paasi paruppu)', grams: 60, unit: 'g', originalPhrase: 'kaal ulakku paasi paruppu' },
      { name: 'Dark palm/cane jaggery (paagu vellam)', grams: 260, unit: 'g', originalPhrase: 'onnarai ulakku vellam' },
      { name: 'Ghee (nei)', grams: 75, unit: 'ml', originalPhrase: 'ara cup nei' },
      { name: 'Cashews & raisins', grams: 35, unit: 'g', originalPhrase: 'oru kai mundhiri drakshai' },
      { name: 'Green cardamom (crushed)', grams: 2, unit: 'g', originalPhrase: 'naalu elakkai' },
    ],
    steps: [
      'Dry-roast moong dal lightly until aromatic, rinse with raw rice, and cook in milk and water until very soft.',
      'Melt crushed jaggery in a little water and strain out impurities into the cooked rice-dal pot.',
      'Simmer on low heat while folding in warm ghee in stages until the pongal glistens and leaves the sides.',
      'Top with ghee-roasted cashews, raisins, and crushed cardamom.',
    ],
  },
  {
    id: 'kovil-kadalai-sundal',
    name: 'Karuppu Kadalai Sundal',
    servings: 6,
    createdAt: '2026-01-21T10:00:00.000Z',
    ingredients: [
      { name: 'Black chickpeas (karuppu kadalai)', grams: 250, unit: 'g', originalPhrase: 'kaal kilo karuppu kadalai' },
      { name: 'Fresh grated coconut', grams: 50, unit: 'g', originalPhrase: 'oru kai thengai thuruval' },
      { name: 'Cold-pressed gingelly oil', grams: 15, unit: 'ml', originalPhrase: 'rendu spoon nallennai' },
      { name: 'Mustard seeds & urad dal', grams: 6, unit: 'g', originalPhrase: 'thalikka kadugu ulundhu' },
      { name: 'Dry red chillies & curry leaves', grams: 8, unit: 'g', originalPhrase: 'rendu varamilagai karuveppilai' },
      { name: 'Salt', grams: 7, unit: 'g', originalPhrase: 'thevaiyana uppu' },
    ],
    steps: [
      'Soak black chickpeas overnight for 8 hours, then pressure cook with salt until tender yet whole.',
      'Heat gingelly oil and temper mustard seeds, urad dal, broken red chillies, hing, and curry leaves.',
      'Toss in the drained chickpeas on medium heat for 2 minutes so the tempering coats every bean.',
      'Turn off the heat and fold in fresh grated coconut just before serving.',
    ],
  },
  {
    id: 'kovil-nei-payasam',
    name: 'Arisi Nei Payasam',
    servings: 6,
    createdAt: '2026-01-22T10:00:00.000Z',
    ingredients: [
      { name: 'Broken raw rice', grams: 100, unit: 'g', originalPhrase: 'arai ulakku pacharisi' },
      { name: 'Whole milk', grams: 1000, unit: 'ml', originalPhrase: 'oru litre paal' },
      { name: 'Cane jaggery or sugar', grams: 180, unit: 'g', originalPhrase: 'oru cup vellam' },
      { name: 'Ghee', grams: 30, unit: 'ml', originalPhrase: 'rendu spoon nei' },
      { name: 'Cardamom & cashews', grams: 20, unit: 'g', originalPhrase: 'elakkai mundhiri' },
    ],
    steps: [
      'Simmer whole milk in a wide heavy vessel until slightly reduced.',
      'Add rinsed raw rice and cook slowly on low heat, stirring often so the milk does not scorch.',
      'Once the rice grains turn creamy and soft, remove from direct boil and stir in dissolved jaggery and cardamom.',
      'Finish with cashews toasted in warm ghee.',
    ],
  },
];

export const KONGU_RECIPE_META: Record<string, KonguRecipeMeta> = {
  'kongu-nattu-kozhi-kuzhambu': {
    recipeId: 'kongu-nattu-kozhi-kuzhambu',
    tamilName: 'கொங்கு நாட்டுக்கோழி குழம்பு',
    region: 'Coimbatore · Erode',
    badgeTone: 'turmeric',
    category: 'Kongu Chicken',
    regionNote:
      'From the farmsteads of Coimbatore and Erode, this curry relies on freshly roasted coriander seeds, shallots, and cold-pressed gingelly oil rather than heavy garam masala or coconut milk used in neighboring Kerala styles.',
    konguTip:
      'Always roast whole malli (coriander seeds) on a low flame until just warm and grind with raw shallots—never substitute pre-ground store powder if you want authentic Kongu aroma.',
  },
  'kongu-vendhaya-kuzhambu': {
    recipeId: 'kongu-vendhaya-kuzhambu',
    tamilName: 'கொங்கு வெந்தய குழம்பு',
    region: 'Coimbatore · Salem',
    badgeTone: 'turmeric',
    category: 'Kuzhambu',
    regionNote:
      'Unlike thicker Chettinad kara kuzhambu, Kongu vendhaya kuzhambu keeps the spice list lean—highlighting slow-toasted fenugreek, whole shallots, and a finishing drizzle of raw nallennai.',
    konguTip:
      'Keep the flame on its lowest setting when frying vendhayam (fenugreek). The moment the seeds turn amber, add the shallots so they do not turn bitter.',
  },
  'kongu-ragi-kali': {
    recipeId: 'kongu-ragi-kali',
    tamilName: 'ராகி களி',
    region: 'Salem · Namakkal',
    badgeTone: 'leaf',
    category: 'Millets',
    regionNote:
      'A midday staple across Salem and Namakkal dryland farms, ragi kali pairs steamed finger millet with a little broken rice for a supple texture that holds up against tangy field-bean kuzhambu.',
    konguTip:
      'Steam the dry ragi flour mounded over boiling water for 5 minutes before stirring; this prevents raw flour lumps and gives a glossy finish.',
  },
  'kongu-kambu-koozh': {
    recipeId: 'kongu-kambu-koozh',
    tamilName: 'கம்பு கூழ்',
    region: 'Karur · Erode',
    badgeTone: 'leaf',
    category: 'Millets',
    regionNote:
      'In the warm plains of Karur and Erode, fermented pearl millet porridge cooled in clay pots is whisked with thin buttermilk and shallots to beat the afternoon heat.',
    konguTip:
      'Use an earthen pot (manpaanai) for overnight fermentation and mix the buttermilk only right before serving so the koozh stays naturally sweet-tangy.',
  },
  'kongu-arisi-paruppu-sadam': {
    recipeId: 'kongu-arisi-paruppu-sadam',
    tamilName: 'அரிசி பருப்பு சாதம்',
    region: 'Tiruppur · Coimbatore',
    badgeTone: 'turmeric',
    category: 'Gingelly-Oil',
    regionNote:
      'Kongu Nadu’s signature one-pot comfort meal from Tiruppur and Coimbatore kitchens—distinguished from coastal sambar rice by its generous garlic-shallot tempering in gingelly oil and absence of tamarind.',
    konguTip:
      'Use unrefined cold-pressed nallennai for the tempering and finish with a spoon of melted ghee right when you open the cooker.',
  },
  'kovil-sakkarai-pongal': {
    recipeId: 'kovil-sakkarai-pongal',
    tamilName: 'சர்க்கரை பொங்கல்',
    region: 'Kongu · Kovil Tradition',
    badgeTone: 'turmeric',
    category: 'Gingelly-Oil',
    regionNote:
      'Prepared in brass or clay vessels during harvest and temple festivals across Tamil Nadu, dark jaggery and roasted moong dal give this dish its deep caramel warmth.',
    konguTip:
      'Add the strained jaggery syrup only after the rice and moong dal are completely soft—jaggery halts further grain softening.',
  },
  'kovil-kadalai-sundal': {
    recipeId: 'kovil-kadalai-sundal',
    tamilName: 'கருப்பு கடலை சுண்டல்',
    region: 'Kongu · Kovil Tradition',
    badgeTone: 'leaf',
    category: 'Gingelly-Oil',
    regionNote:
      'Simple, satvik, and protein-rich, black chickpea sundal is tempered with mustard, hing, and fresh coconut for community distribution after evening prayers.',
    konguTip:
      'Fold in fresh grated coconut after turning off the stove so it stays sweet and bright without turning oily.',
  },
  'kovil-nei-payasam': {
    recipeId: 'kovil-nei-payasam',
    tamilName: 'அரிசி நெய் பாயசம்',
    region: 'Kongu · Kovil Tradition',
    badgeTone: 'turmeric',
    category: 'Gingelly-Oil',
    regionNote:
      'Slow-reduced milk payasam sweetened gently with cane jaggery and scented with green cardamom, traditionally served warm in small portions.',
    konguTip:
      'Let the milk-rice mixture cool slightly for 3 minutes before stirring in melted jaggery so the milk never curdles.',
  },
};

export const KOVIL_DISHES: KovilDish[] = [
  {
    id: 'dish-sakkarai-pongal',
    recipeId: 'kovil-sakkarai-pongal',
    name: 'Sakkarai Pongal',
    tamilName: 'சர்க்கரை பொங்கல்',
    festival: 'Pongal',
    occasionNote: 'Prepared with newly harvested raw rice, moong dal, and dark jaggery in clay or brass pots.',
    traditionNote: 'Offered in gratitude for the harvest and shared warm with neighbors and visiting family.',
  },
  {
    id: 'dish-kadalai-sundal',
    recipeId: 'kovil-kadalai-sundal',
    name: 'Karuppu Kadalai Sundal',
    tamilName: 'கருப்பு கடலை சுண்டல்',
    festival: 'Aadi',
    occasionNote: 'Steamed black chickpeas tempered in gingelly oil with mustard seeds, curry leaves, and fresh coconut.',
    traditionNote: 'Commonly prepared without onion or garlic and distributed in small leaf or paper cups.',
  },
  {
    id: 'dish-nei-payasam',
    recipeId: 'kovil-nei-payasam',
    name: 'Arisi Nei Payasam',
    tamilName: 'அரிசி நெய் பாயசம்',
    festival: 'Karthigai Deepam',
    occasionNote: 'Slow-simmered milk and broken rice sweetened with jaggery, cardamom, and ghee-toasted cashews.',
    traditionNote: 'Made on the evening of Karthigai Deepam alongside oil lamps and puffed-rice pori urundai.',
  },
];

export const FESTIVAL_CALENDAR: FestivalCalendarItem[] = [
  {
    festival: 'Pongal',
    tamilName: 'தைப் பொங்கல்',
    season: 'Mid-January (Thai)',
    description: 'Harvest thanksgiving centered on boiling fresh rice, jaggery, and sugarcane.',
    linkedRecipeId: 'kovil-sakkarai-pongal',
    linkedDishName: 'Sakkarai Pongal',
  },
  {
    festival: 'Aadi',
    tamilName: 'ஆடி மாதம்',
    season: 'July – August (Aadi)',
    description: 'Monsoon-season observances featuring cooling koozh, sundal, and variety rice.',
    linkedRecipeId: 'kovil-kadalai-sundal',
    linkedDishName: 'Karuppu Kadalai Sundal',
  },
  {
    festival: 'Karthigai Deepam',
    tamilName: 'கார்த்திகை தீபம்',
    season: 'November – December (Karthigai)',
    description: 'Festival of lamps celebrated with jaggery sweets, payasam, and nel pori.',
    linkedRecipeId: 'kovil-nei-payasam',
    linkedDishName: 'Arisi Nei Payasam',
  },
];

export const COOKING_BASICS: CookingBasicTopic[] = [
  {
    id: 'spice-blends',
    title: 'Freshly Roasted Spice Blends',
    tamilTitle: 'வறுத்து அரைத்த மசாலா',
    summary:
      'Kongu kitchens rely on whole coriander seeds (malli), dry red chillies, cumin, and black pepper dry-roasted in small batches rather than heavy garam masala.',
    techniqueNote:
      'Toast coriander seeds on low heat until warm to the touch and aromatic—over-roasting darkens the gravy and masks the subtle shallot sweetness.',
    caption: 'Slow-toasted malli and milagai form the backbone of Kongu kuzhambu.',
  },
  {
    id: 'gingelly-oil',
    title: 'Cold-Pressed Gingelly Oil (Nallennai)',
    tamilTitle: 'செக்கு நல்லெண்ணெய்',
    summary:
      'Pressed from sesame seeds in traditional chekku mills around Erode and Kangeyam, nallennai is used both for tempering and as a raw finishing drizzle.',
    techniqueNote:
      'Add half the oil at the start for tempering shallots and drizzle the remaining spoon raw over hot arisi paruppu sadam or vendhaya kuzhambu.',
    caption: 'Unrefined sesame oil balances tamarind tang and warms millet dishes.',
  },
  {
    id: 'coconut-use',
    title: 'Restrained Fresh Coconut',
    tamilTitle: 'துருவிய தேங்காய்',
    summary:
      'Unlike Kerala curries that lean on pressed coconut milk, Kongu cooking grinds a modest amount of fresh grated coconut with roasted spices for body.',
    techniqueNote:
      'Grind coconut only at the end of blending so it stays coarse-smooth without turning into butter.',
    caption: 'A small handful of grated coconut thickens kuzhambu naturally.',
  },
  {
    id: 'clay-pot',
    title: 'Clay-Pot Simmering (Manpaanai)',
    tamilTitle: 'மண்பானை சமையல்',
    summary:
      'Earthenware pots retain steady, gentle heat that lets tamarind and country chicken curries mellow without scorching.',
    techniqueNote:
      'Always warm a seasoned clay pot gradually on a low flame and rest it on a woven ring (chummadu) off the stove.',
    caption: 'Gentle thermal mass keeps gravies simmering evenly.',
  },
  {
    id: 'millets',
    title: 'Rainfed Millets (Ragi & Kambu)',
    tamilTitle: 'சிறுதானியங்கள்',
    summary:
      'Finger millet (ragi), pearl millet (kambu), and foxtail millet (thinai) are everyday staples across Salem, Namakkal, and Karur.',
    techniqueNote:
      'Pair millet kali or koozh with watery, tangy kuzhambu or thin buttermilk so each mouthful stays light.',
    caption: 'Traditional dryland grains tailored for warm weather.',
  },
];

export const TAMIL_GLOSSARY: GlossaryEntry[] = [
  {
    term: 'Oru kai',
    tamil: 'ஒரு கை',
    pronunciation: 'oh-roo kai',
    meaning: 'One cupped handful (roughly 50–75 g for dry lentils or chopped shallots).',
  },
  {
    term: 'Nallennai',
    tamil: 'நல்லெண்ணெய்',
    pronunciation: 'nal-len-nai',
    meaning: 'Cold-pressed sesame / gingelly oil, prized in Kongu tempering.',
  },
  {
    term: 'Chinna vengayam',
    tamil: 'சின்ன வெங்காயம்',
    pronunciation: 'chin-na ven-gaa-yam',
    meaning: 'Small red shallots, preferred over large onions in Kongu gravies.',
  },
  {
    term: 'Thalippu',
    tamil: 'தாளிப்பு',
    pronunciation: 'thaa-lip-pu',
    meaning: 'Hot oil tempering of mustard seeds, urad dal, curry leaves, and hing.',
  },
  {
    term: 'Manpaanai',
    tamil: 'மண்பானை',
    pronunciation: 'man-paa-nai',
    meaning: 'Seasoned earthenware cooking pot used for kuzhambu and fermented koozh.',
  },
  {
    term: 'Kali kuchi',
    tamil: 'களி குச்சி',
    pronunciation: 'ka-li ku-chi',
    meaning: 'Sturdy wooden stirring stick used to beat steamed ragi flour into smooth kali.',
  },
];

export const DEFAULT_KONGU_TIP =
  'In Kongu kitchens, taste the dish after letting it rest for 10 minutes off the stove—gingelly oil and freshly ground coriander settle and round out the heat.';

export interface OpenSourceMedia {
  url: string;
  fallback: string;
}

/**
 * Open-license Wikimedia Commons / Unsplash South Indian culinary images
 * paired with local SVG fallbacks so images always render cleanly offline.
 */
export const OPEN_SOURCE_DISH_MEDIA: Record<string, OpenSourceMedia> = {
  hero: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/South_Indian_thali.jpg/1280px-South_Indian_thali.jpg',
    fallback: '/img/dishes/kongu-hero.svg',
  },
  'kongu-nattu-kozhi-kuzhambu': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Chicken_curry_in_clay_pot.jpg/800px-Chicken_curry_in_clay_pot.jpg',
    fallback: '/img/dishes/kongu-curry.svg',
  },
  'kongu-vendhaya-kuzhambu': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Vatha_kuzhambu.jpg/800px-Vatha_kuzhambu.jpg',
    fallback: '/img/dishes/kongu-curry.svg',
  },
  'kongu-ragi-kali': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Ragi_mudde.jpg/800px-Ragi_mudde.jpg',
    fallback: '/img/dishes/kongu-millets.svg',
  },
  'kongu-kambu-koozh': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/Kambu_koozh.jpg/800px-Kambu_koozh.jpg',
    fallback: '/img/dishes/kongu-millets.svg',
  },
  'kongu-arisi-paruppu-sadam': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/Sambar_rice.jpg/800px-Sambar_rice.jpg',
    fallback: '/img/dishes/kongu-hero.svg',
  },
  'kovil-sakkarai-pongal': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Sakkarai_Pongal.jpg/800px-Sakkarai_Pongal.jpg',
    fallback: '/img/dishes/kovil-prasadam.svg',
  },
  'kovil-kadalai-sundal': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Chana_sundal.jpg/800px-Chana_sundal.jpg',
    fallback: '/img/dishes/kovil-prasadam.svg',
  },
  'kovil-nei-payasam': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/Rice_kheer_payasam.jpg/800px-Rice_kheer_payasam.jpg',
    fallback: '/img/dishes/kovil-prasadam.svg',
  },
  spices: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Indian_spices_in_bowls.jpg/1280px-Indian_spices_in_bowls.jpg',
    fallback: '/img/dishes/kongu-hero.svg',
  },
};
