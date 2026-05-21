export interface Tour {
  id: number;
  slug: string;
  title: string;
  description: string;
  seoDescription: string;
  duration: string;
  groupSize: string;
  rating: number;
  price: string;
  image: string;
  alt: string;
  highlights: string[];
  included: string[];
  whatToBring: string[];
  fullDescription: string;
}

export const tours: Tour[] = [
  {
    id: 0,
    slug: 'lamanai-ruins-belize',
    title: 'Lamanai Ruins',
    description: 'Journey by boat up the New River to Belize\'s most majestic Maya site — the High Temple, Mask Temple, and Jaguar Temple await.',
    seoDescription: 'Experience Lamanai, one of the longest-occupied Maya cities in Belize. Your full-day tour begins with a scenic boat ride up the New River Lagoon through pristine rainforest teeming with wildlife — howler monkeys, crocodiles, iguanas, and over 200 bird species. At the site, explore three major temple complexes: the towering 33-metre High Temple (N10-43), the intricate Mask Temple with its giant stucco jaguar masks, and the ornate Jaguar Temple. Expert local guides bring 3,000 years of Maya history to life. Lamanai means "submerged crocodile" in Yucatec Maya — and the crocodiles are still here. All entrance fees, guide, and boat transport included.',
    duration: 'Full Day',
    groupSize: '2–16 people',
    rating: 5.0,
    price: '$95 USD',
    image: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765772494/GOPR0543_v86qvz.jpg',
    alt: 'Lamanai High Temple Maya ruins rising through the jungle canopy in Orange Walk, Belize',
    highlights: [
      'New River boat ride through rainforest',
      'High Temple — 33m above the jungle',
      'Mask Temple & Jaguar Temple',
      'Wildlife: crocs, howlers, toucans',
      'Expert certified local guide',
      'All entrance fees included'
    ],
    included: [
      'Return boat transfer on the New River',
      'Licensed local guide (English)',
      'Lamanai Archaeological Reserve entrance',
      'Bottled water and light refreshments',
      'Wildlife spotting on river transit',
      'Time at all three major temple groups'
    ],
    whatToBring: [
      'Comfortable walking shoes or light hikers',
      'Light, breathable clothing (long sleeves recommended)',
      'Hat and sunglasses',
      'Sunscreen and insect repellent',
      'Camera or phone',
      'Cash for lunch at the riverside restaurant',
      'Small backpack'
    ],
    fullDescription: 'Lamanai sits on the western shore of the New River Lagoon in Orange Walk District, and getting there is half the experience. Your boat glides up a narrow jungle river corridor — spider lilies lining the banks, crocodiles sunning on logs, and howler monkeys crashing through the canopy above. By the time you dock at the Lamanai landing, you\'re already deep in the rainforest. The site itself spans over 950 acres and has been continuously occupied for roughly 3,000 years — longer than almost any other Maya city. At the High Temple (N10-43), you climb 33 metres to one of the most extraordinary views in Belize: unbroken jungle stretching to the horizon in every direction, with the lagoon glittering below. The Mask Temple displays two enormous stucco masks of a Maya ruler — each over four metres tall — still partially intact after nearly two millennia. The Jaguar Temple features bas-relief carvings of jaguars on its lower platform, among the finest surviving examples of Classic period Maya art in Belize. Your guide connects the stones to the people who built them — the astronomy, the politics, the ceremonies. By late afternoon you\'re back on the river, cooler now, watching egrets settle into the trees as the light turns gold.'
  },
  {
    id: 1,
    slug: 'cave-tubing-belize',
    title: 'Cave Tubing',
    description: 'Float through ancient Maya ceremonial caves on inner tubes along underground rivers in the Cayo District.',
    seoDescription: 'Experience cave tubing inside the Nohoch Che\'en Caves Branch Archaeological Reserve in Cayo District, Belize. After a jungle hike, float on inner tubes through limestone caves once used by the ancient Maya for sacred ceremonies. Stalactites hang overhead, the underground river moves gently beneath you, and your headlamp is the only light. Certified guides lead every tour. All equipment included. A perfect half-day adventure for families and first-timers.',
    duration: '2.5–3 hours',
    groupSize: '2+ people',
    rating: 5.0,
    price: '$60 USD',
    image: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765772494/GOPR0543_v86qvz.jpg?updated=2024',
    alt: 'Cave tubing adventure through ancient Maya ceremonial caves at Nohoch Che\'en in Belize',
    highlights: [
      'Certified guide included',
      'All equipment provided',
      'Jungle hike to cave entrance',
      'Refreshments included',
      'Entrance fee not included'
    ],
    included: [
      'Professional certified guide',
      'Inner tubes and safety equipment',
      'Helmets with headlamps',
      'Life jackets',
      '30-minute jungle hike'
    ],
    whatToBring: [
      'Water shoes or sneakers that can get wet',
      'Swimsuit (wear under clothes)',
      'Towel and change of clothes',
      'Waterproof camera or phone case',
      'Sunscreen and insect repellent',
      'Cash for entrance fees and tips'
    ],
    fullDescription: 'The Nohoch Che\'en Caves Branch Archaeological Reserve is home to one of the largest cave systems in Central America. Your guide leads you on a 30-minute jungle hike to the cave entrance, where you\'ll strap on a headlamp, slip into a life jacket, and climb into an inner tube. From there, the underground river does the work — carrying you through cathedral-sized chambers, past stalactites that took millennia to form, through passages where Maya priests once performed ceremonies. The whole float takes about an hour and a half. Calm enough for first-timers. Spectacular enough that most guests say it\'s the best thing they did in Belize.'
  },
  {
    id: 2,
    slug: 'xunantunich-belize',
    title: 'Xunantunich',
    description: 'Explore the magnificent El Castillo temple rising 130 feet above the jungle near San Ignacio.',
    seoDescription: 'Discover Xunantunich, one of Belize\'s most impressive Maya archaeological sites near San Ignacio. El Castillo pyramid stands 130 feet — the second tallest structure in Belize. Climb to the summit for 360-degree views into Guatemala. Explore intricate hieroglyphic friezes depicting the Maya cosmos. The journey begins with a hand-cranked ferry crossing over the Mopan River. Expert guides bring the ruins to life with stories of Maya kings and astronomical observation.',
    duration: '2–3 hours',
    groupSize: '2+ people',
    rating: 4.9,
    price: '$80 USD',
    image: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765772219/xunan01_ocragj.png?updated=2024',
    alt: 'Xunantunich Maya ruins El Castillo pyramid tour in Belize',
    highlights: [
      'Expert archaeological guide',
      'Hand-cranked ferry crossing',
      'Climb El Castillo temple',
      'Views into Guatemala',
      'Site entrance included'
    ],
    included: [
      'Expert archaeological guide',
      'Hand-cranked ferry river crossing',
      'Site entrance fees',
      'Bottled water',
      'Photo time at summit'
    ],
    whatToBring: [
      'Comfortable walking shoes',
      'Hat and sunglasses',
      'Sunscreen',
      'Camera',
      'Light clothing',
      'Water bottle'
    ],
    fullDescription: 'Xunantunich sits on a limestone ridge above the Mopan River, accessed by a hand-cranked car ferry — a detail that sets the tone for the whole visit. El Castillo\'s eastern facade carries one of the most intact stucco friezes in Belize, depicting the Maya cosmos in carved relief. From the summit you can see the jungle stretching into Guatemala. Your guide explains the astronomical alignment of the buildings, the hieroglyphic inscriptions, and the sophisticated engineering of Classic period Maya architecture. Walk through multiple plazas, see the residential areas, and get a genuine sense of what urban Maya life looked like over a thousand years ago.'
  },
  {
    id: 3,
    slug: 'atm-cave',
    title: 'ATM Cave',
    description: 'Belize\'s most famous cave expedition — the Actun Tunichil Muknal, a National Geographic top-10 sacred site.',
    seoDescription: 'The ATM Cave (Actun Tunichil Muknal) is rated one of the top 10 sacred caves in the world by National Geographic. Wade, swim, and climb through underground chambers deep in the Tapir Mountain Nature Reserve. See ancient Maya pottery, ceremonial stoneware, and the Crystal Maiden — a complete human skeleton calcified over 1,100 years. The Maya used this cave for sacred rituals to appease the gods. Ages 12+. No cameras inside. Small groups, full-day experience.',
    duration: 'Full day',
    groupSize: '2+ people',
    rating: 5.0,
    price: '$145 USD',
    image: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765772201/atm-cave-edited_jprno4.png?updated=2024',
    alt: 'ATM Cave Actun Tunichil Muknal full day tour with Maya artifacts in Belize',
    highlights: [
      'Full day experience',
      'Lunch included',
      'See Crystal Maiden & Maya artifacts',
      'Ages 12+ (challenging terrain)',
      'Small groups only'
    ],
    included: [
      'Expert cave guide',
      'Safety equipment and helmets',
      'Headlamps',
      'Lunch and refreshments',
      'Park entrance fees',
      'Transportation',
      'River crossings and cave entry'
    ],
    whatToBring: [
      'Water shoes with good grip (required)',
      'Swimsuit under clothing',
      'Extra dry clothes',
      'Towel',
      'Bug spray',
      'NO CAMERAS (strictly prohibited)'
    ],
    fullDescription: 'ATM Cave is one of the most significant archaeological sites in Central America. After a 45-minute jungle hike with three river crossings, you swim into the cave entrance. Inside, wade and climb through otherworldly chambers filled with stalactites, stalagmites, and Maya ceremonial remains. The climax is the Cathedral Chamber — you walk in socks across sacred ground to view pottery vessels and human remains including the Crystal Maiden, calcified and sparkling after more than a millennium. The artifacts are completely intact, untouched since Maya priests left them. A genuinely humbling experience that requires good fitness and has no equivalent elsewhere in Belize.'
  },
  {
    id: 4,
    slug: 'tikal-from-belize',
    title: 'Tikal from Belize',
    description: 'Cross into Guatemala for a full-day adventure to the legendary Tikal National Park.',
    seoDescription: 'Journey to Tikal, the crown jewel of the ancient Maya world. This UNESCO World Heritage Site in Guatemala features towering pyramids piercing the jungle canopy, some rising over 200 feet. Walk through the Great Plaza, climb Temple IV for sweeping views, and explore 3,000 structures dating back to 600 BC. Expert guides explain Maya astronomy, hieroglyphics, and the sophisticated civilization that built these engineering marvels. Border crossing assistance, lunch, and all entrance fees included.',
    duration: 'Full day',
    groupSize: '2+ people',
    rating: 5.0,
    price: '$255 USD',
    image: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765772194/pawel-wieladek-zY-86AGUDGc-unsplash_ijzoac.jpg?updated=2024',
    alt: 'Tikal Guatemala Maya ruins full day tour from Belize',
    highlights: [
      'UNESCO World Heritage site',
      'Border crossing assistance included',
      'Expert bilingual guide & lunch',
      'Wildlife: howlers, toucans, spider monkeys'
    ],
    included: [
      'Round-trip transport from Belize',
      'Border crossing assistance and fees',
      'Tikal National Park entrance',
      'Expert bilingual guide',
      'Lunch in Guatemala',
      'Bottled water and snacks'
    ],
    whatToBring: [
      'Passport (required)',
      'Comfortable walking shoes',
      'Hat and sunscreen',
      'Insect repellent',
      'Camera with extra battery',
      'Binoculars for wildlife',
      'Cash in USD'
    ],
    fullDescription: 'Tikal is the scale of Maya ambition made visible. Temple IV stands 212 feet — you\'re above the jungle canopy, howler monkeys below you, Guatemala stretching to the horizon. The Grand Plaza, flanked by Temple I and Temple II, is one of the great public spaces of the ancient world. Your guide explains Maya astronomy, the calendar system, and the political history of a city that held over 100,000 people at its height. The surrounding biosphere reserve adds wildlife spotting throughout the day. A long day from Belize but an experience that stays with you.'
  },
  {
    id: 5,
    slug: 'jungle-zip-line',
    title: 'Jungle Zip Line',
    description: 'Soar through the Belizean jungle canopy on multiple zipline cables with bird\'s-eye rainforest views.',
    seoDescription: 'Soar through the Belizean jungle canopy on multiple zipline cables ranging from 200 to 500 feet. Professional guides ensure safety while delivering the thrill of gliding above the treetops. Between ziplines, spot toucans, parrots, and tropical wildlife from canopy platforms. No previous experience required — full safety training provided. Great as a half-day adventure or combined with other tours.',
    duration: '1 hour',
    groupSize: '2 people',
    rating: 4.8,
    price: '$45 USD',
    image: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765772179/robin-canfield-iq4NMisXz7o-unsplash_swofiq.jpg',
    alt: 'Jungle zipline canopy tour adventure through Belize rainforest',
    highlights: [
      'Multiple zipline cables',
      'All safety equipment included',
      'Canopy wildlife spotting',
      'Family-friendly'
    ],
    included: [
      'Professional zipline guides',
      'All safety equipment and harnesses',
      'Safety training',
      'Multiple cables',
      'Helmets and gloves',
      'Refreshments'
    ],
    whatToBring: [
      'Closed-toe shoes (required)',
      'Comfortable athletic clothing',
      'Hair tie for long hair',
      'Camera with secure strap',
      'Sunscreen',
      'Water bottle'
    ],
    fullDescription: 'Six to eight cables of varying lengths and heights, each giving you a different perspective on the rainforest below. Start on shorter, lower lines to get comfortable, then progress to the longer cables that send you soaring. Between runs, your guide points out medicinal plants, wildlife, and the ecology of the canopy. Good for ages 6 and up with parental supervision. Many guests pair this with a morning or afternoon tour for a full adventure day.'
  },
  {
    id: 6,
    slug: '5-mile-cave-kayaking',
    title: '5 Mile Cave Kayaking',
    description: 'Paddle through the Nohoch Che\'en river system, one of the longest navigable cave rivers in Belize.',
    seoDescription: 'Paddle through the Nohoch Che\'en river system — one of the longest navigable cave rivers in Belize. Navigate crystal-clear underground chambers by headlamp, past stalactites, stalagmites, and Maya pottery shards still resting on cave ledges as they were left over 1,000 years ago. No kayaking experience required. Calmer than ATM Cave, just as visually extraordinary. Small groups only.',
    duration: '2–3 hours',
    groupSize: '2–12 people',
    rating: 5.0,
    price: '$95 USD',
    image: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765771956/WhatsApp_Image_2025-05-29_at_11.50.40_PM_2_f9axkk.jpg?updated=2024',
    alt: '5 mile cave kayaking tour through underground river in Belize',
    highlights: [
      'Kayak through a cave system',
      'Maya pottery shards visible',
      'Headlamp provided',
      'No experience required'
    ],
    included: [
      'Professional cave guide',
      'Single or double kayaks',
      'Life jackets and helmets',
      'Headlamps',
      'Basic kayaking instruction',
      'Refreshments'
    ],
    whatToBring: [
      'Water shoes or sandals with straps',
      'Swimsuit under clothing',
      'Quick-dry clothing',
      'Towel and change of clothes',
      'Waterproof camera case',
      'Sunscreen and bug spray'
    ],
    fullDescription: 'The cave kayaking tour is one of the most peaceful experiences in Belize. As you paddle deeper into the cave, the outside world drops away completely and you\'re left in silence broken only by paddle strokes and the distant echo of dripping water. The formations overhead are extraordinary — flowstone cascades, curtain stalactites, columns where ceiling and floor have met. Your guide paddles alongside, pointing out archaeological remains and explaining the cave\'s ceremonial history. The experience requires no physical exertion beyond basic paddling and suits all fitness levels.'
  },
  {
    id: 7,
    slug: 'jungle-atv',
    title: 'Jungle ATV',
    description: 'Navigate rugged jungle trails, mud, and river crossings on powerful all-terrain vehicles.',
    seoDescription: 'Rev up for an off-road ATV adventure through Belize\'s untamed jungle. Navigate mountain trails, splash through river crossings, and conquer muddy jungle paths on well-maintained ATVs. This 3-4 hour expedition takes you deep into pristine rainforest. Safety briefing and training provided. Single and double ATVs available. Full safety gear included. Minimum age 16 with valid license.',
    duration: '1 hour',
    groupSize: '2 people',
    rating: 4.9,
    price: '$95 USD',
    image: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765771940/Jungle-ATV-Mahogany-Bay-Honduras_x394uh.jpg?updated=2024',
    alt: 'Jungle ATV adventure tour through Belize rainforest trails',
    highlights: [
      'Well-maintained ATVs',
      'Safety gear and training included',
      'Jungle trails and river crossings',
      'Single or double ATVs available'
    ],
    included: [
      'Automatic ATV (single or double)',
      'Safety gear and helmets',
      'Full safety briefing',
      'Expert trail guide',
      'Refreshments'
    ],
    whatToBring: [
      'Closed-toe shoes (boots preferred)',
      'Long pants recommended',
      'Clothes that can get muddy',
      'Sunglasses or goggles',
      'Change of clothes',
      'Valid driver\'s license (min age 16)'
    ],
    fullDescription: 'After a safety briefing and training run, you follow your guide into the Belizean jungle on automatic ATVs. Trails range from wide open stretches where you can open the throttle, to technical sections requiring real concentration. You\'ll splash through shallow river crossings, bank around massive jungle trees, and climb trail sections with sweeping views over the canopy. The automatic transmission means no experience is necessary — first-timers pick it up within minutes. Double ATVs are available for couples who want to ride together.'
  }
];
