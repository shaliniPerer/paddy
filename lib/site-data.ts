export type RouteItem = {
  href: string;
  label: string;
};

export type ImageItem = {
  src: string;
  alt: string;
  category?: string;
};

export const siteConfig = {
  name: "Paddy's Paradise",
  url: "https://paddysparadise.com",
  logo: "/images/paddys-paradise-logo.png",
  description:
    "An eco-luxury agri retreat in Kahapola, Piliyandala, Sri Lanka, blending luxury accommodation, wetlands, biodiversity, wellness, and sustainable living.",
  phonePrimary: "0094112180555",
  phoneSecondary: "0094763027733",
  email: "Paddysparadiselk@gmail.com",
  googleMapsUrl: "https://maps.app.goo.gl/uAiZos7CjSQZsxxFA?g_st=ac",
  googleMapsEmbed:
    "https://www.google.com/maps?q=Paddy%27s%20Paradise%20PVT%20Ltd%2C%2049%2F2%2F2%20Watamawatha%2C%20Piliyandala&output=embed",
  address:
    "Paddy's Paradise PVT Ltd, 49/2/2 Watamawatha, Piliyandala, Western Province, Sri Lanka",
  shortAddress:
    "Paddy's Paradise PVT Ltd, 49/2/2 Watamawatha, Piliyandala",
  whatsapp: "https://wa.me/94763027733"
};

export const routes: RouteItem[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/accommodation", label: "Accommodation" },
  { href: "/experiences", label: "Experiences" },
  { href: "/nature-biodiversity", label: "Nature" },
  { href: "/sustainability", label: "Sustainability" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" }
];

export const imageBank = {
  heroPoster:
    "https://paddysparadise.com/wp-content/uploads/2026/01/10-scaled.webp",
  villa:
    "https://paddysparadise.com/wp-content/uploads/2026/01/1-1-scaled.webp",
  pool: "https://paddysparadise.com/wp-content/uploads/2026/01/8-scaled.webp",
  wetlands:
    "https://paddysparadise.com/wp-content/uploads/2025/08/pexels-quang-nguyen-vinh-222549-2131784-1.webp",
  greenhouse:
    "https://paddysparadise.com/wp-content/uploads/2025/08/pexels-nc-farm-bureau-mark-2886937-1.webp",
  pond:
    "https://paddysparadise.com/wp-content/uploads/2026/01/11-scaled.webp",
  architecture:
    "https://paddysparadise.com/wp-content/uploads/2026/01/12-scaled.webp",
  lounge:
    "https://paddysparadise.com/wp-content/uploads/2026/01/13-scaled.webp",
  nature:
    "https://paddysparadise.com/wp-content/uploads/2025/08/pexels-cphuyal-33251776-1-1.webp",
  bird:
    "https://paddysparadise.com/wp-content/uploads/2025/08/pexels-reto-burkler-640438-1443867-1.webp",
  butterfly:
    "https://paddysparadise.com/wp-content/uploads/2025/08/pexels-ryan-baker-35851-129574-1.webp",
  drone:
    "https://paddysparadise.com/wp-content/uploads/2026/01/14-scaled.webp",
  construction:
    "https://paddysparadise.com/wp-content/uploads/2026/01/15-scaled.webp",
  progress:
    "https://paddysparadise.com/wp-content/uploads/2026/01/16.1-scaled.webp",
  after:
    "https://paddysparadise.com/wp-content/uploads/2026/01/20-scaled.webp",
  before:
    "https://paddysparadise.com/wp-content/uploads/2025/08/6225106-2048x1365.jpg"
};

export const heroVideo =
  "https://videos.pexels.com/video-files/855642/855642-hd_1920_1080_25fps.mp4";

export const resortStats = [
  { value: "0.5118", label: "Hectares of restored land" },
  { value: "5", label: "Luxury guest bedrooms" },
  { value: "4,240", label: "Sq. ft. eco-villa space" },
  { value: "3", label: "Sustainable greenhouses" },
  { value: "60+", label: "Years of land regeneration" }
];

export const featuredExperiences = [
  {
    title: "Bird Watching",
    href: "/experiences",
    image: imageBank.bird,
    icon: "Bird",
    description:
      "Quiet morning observation sessions around ponds, palms, wetland edges, and native planting zones."
  },
  {
    title: "Agro Tourism",
    href: "/experiences",
    image: imageBank.greenhouse,
    icon: "Sprout",
    description:
      "Hands-on greenhouse visits, organic cultivation, composting, herbal garden walks, and farm-to-table moments."
  },
  {
    title: "Wellness Retreats",
    href: "/experiences",
    image: imageBank.pool,
    icon: "HeartPulse",
    description:
      "Ayurveda-inspired rituals, poolside rest, mindful movement, heat therapy, and guided restoration."
  },
  {
    title: "Photography Trails",
    href: "/experiences",
    image: imageBank.nature,
    icon: "Camera",
    description:
      "Golden-hour walks for birds, dragonflies, reflections, coconut groves, tropical vegetation, and architecture."
  }
];

export const accommodations = [
  {
    title: "Luxury Garden Rooms",
    image: imageBank.villa,
    eyebrow: "Private nature-facing bedrooms",
    description:
      "Calm, tactile rooms with attached bathrooms, filtered garden views, quiet storage, and soft natural materials.",
    features: ["Attached bathrooms", "Garden outlook", "Premium linens", "Accessible circulation"]
  },
  {
    title: "Poolside Suites",
    image: imageBank.pool,
    eyebrow: "Slow afternoons by water",
    description:
      "Generous spaces made for longer stays, with lounge zones, pool access, shaded corridors, and restorative privacy.",
    features: ["Pool proximity", "Lounge area", "Evening turn-down", "Nature soundscape"]
  },
  {
    title: "Eco-Villa Buyout",
    image: imageBank.architecture,
    eyebrow: "A complete private retreat",
    description:
      "Future full-villa stays for family escapes, wellness groups, executive retreats, or intimate celebrations.",
    features: ["5 guest bedrooms", "Dining and lounge", "Wellness spaces", "Curated experiences"]
  }
];

export const amenities = [
  "Swimming pool and natural pond",
  "Timber walkways and shaded garden paths",
  "Spa, sauna, and heat therapy spaces",
  "Farm-to-table dining moments",
  "Organic greenhouses and herbal gardens",
  "Wheelchair-friendly routes and bathrooms",
  "Solar energy and water conservation systems",
  "Private event and retreat planning"
];

export const experienceList = [
  {
    title: "Bird Watching",
    icon: "Bird",
    image: imageBank.bird,
    description:
      "Dawn and dusk observation points designed around wetland edges, fruiting trees, and quiet pond reflections."
  },
  {
    title: "Nature Walks",
    icon: "Map",
    image: imageBank.nature,
    description:
      "Guided interpretive walks through coconut groves, native plants, ponds, bunds, and regenerative planting zones."
  },
  {
    title: "Photography Trails",
    icon: "Camera",
    image: imageBank.drone,
    description:
      "Curated trails for macro details, architecture, birdlife, reflections, sunrise light, and tropical textures."
  },
  {
    title: "Agro Tourism",
    icon: "Sprout",
    image: imageBank.greenhouse,
    description:
      "Organic farming demonstrations, greenhouse learning, composting, harvesting, and culinary storytelling."
  },
  {
    title: "Wellness Activities",
    icon: "HeartPulse",
    image: imageBank.pool,
    description:
      "Mindful movement, Ayurvedic treatments, heat therapy, breathing sessions, and slow poolside recovery."
  },
  {
    title: "Village Experiences",
    icon: "Handshake",
    image: imageBank.wetlands,
    description:
      "Responsible local encounters that connect guests to Sri Lankan foodways, farming knowledge, and community life."
  },
  {
    title: "Sunrise Experiences",
    icon: "Sunrise",
    image: imageBank.pond,
    description:
      "Soft-light pond walks, bird calls, tea service, and photography moments before the day opens."
  },
  {
    title: "Poolside Relaxation",
    icon: "Waves",
    image: imageBank.lounge,
    description:
      "Slow afternoons between water, palms, shaded lounging, restorative silence, and fresh garden refreshments."
  }
];

export const biodiversityGroups = [
  {
    title: "Bird Species",
    icon: "Bird",
    image: imageBank.bird,
    description:
      "Native and migratory birds are supported through pond edges, sheltering trees, insect-rich planting, and quiet viewing pockets.",
    examples: ["Kingfishers", "Herons", "Bee-eaters", "Bulbuls"]
  },
  {
    title: "Butterflies",
    icon: "Flower2",
    image: imageBank.butterfly,
    description:
      "Flowering shrubs and chemical-conscious planting create nectar corridors for seasonal butterflies.",
    examples: ["Common Jezebel", "Lime Butterfly", "Grass Yellow", "Blue Tiger"]
  },
  {
    title: "Dragonflies",
    icon: "Sparkles",
    image: imageBank.pond,
    description:
      "Natural ponds and moist margins create ideal hunting and breeding conditions for dragonflies and damselflies.",
    examples: ["Skimmers", "Darters", "Marsh hawks", "Damselflies"]
  },
  {
    title: "Native Trees",
    icon: "Trees",
    image: imageBank.nature,
    description:
      "Coconut, fruiting, shade, and native species build habitat layers while framing a tropical retreat atmosphere.",
    examples: ["Coconut", "Kumbuk", "Jackfruit", "Herbal understory"]
  },
  {
    title: "Medicinal Plants",
    icon: "Leaf",
    image: imageBank.greenhouse,
    description:
      "Herbal planting supports Ayurveda-inspired wellness, education, pollinators, and low-impact agriculture.",
    examples: ["Gotukola", "Aloe", "Turmeric", "Holy basil"]
  },
  {
    title: "Wetland Ecosystem",
    icon: "Droplets",
    image: imageBank.wetlands,
    description:
      "Former paddy-field hydrology is being shaped into a living water-sensitive landscape with ponds, bunds, and wildlife shelter.",
    examples: ["Ponds", "Bunds", "Aquatic plants", "Water birds"]
  },
  {
    title: "Mangrove Environment",
    icon: "Waves",
    image: imageBank.after,
    description:
      "Mangrove-inspired planting and wetland interpretation highlight Sri Lanka's coastal ecological intelligence.",
    examples: ["Wet roots", "Nursery habitat", "Carbon storage", "Water filtering"]
  },
  {
    title: "Reptiles and Amphibians",
    icon: "Shield",
    image: imageBank.before,
    description:
      "Shaded ground cover, water, and insect life create habitat potential for small reptiles and amphibians.",
    examples: ["Garden lizards", "Skinks", "Tree frogs", "Pond frogs"]
  }
];

export const sustainabilityItems = [
  {
    title: "Eco Tourism Commitment",
    icon: "Leaf",
    description:
      "A retreat model that treats hospitality, landscape repair, education, and guest comfort as one continuous system."
  },
  {
    title: "Rainwater Harvesting",
    icon: "CloudRain",
    description:
      "Water-sensitive planning supports pond health, irrigation resilience, and reduced pressure on external supply."
  },
  {
    title: "Native Plant Conservation",
    icon: "Trees",
    description:
      "Native and climate-suitable planting improves shade, soil life, bird corridors, and long-term ecosystem value."
  },
  {
    title: "Organic Farming",
    icon: "Sprout",
    description:
      "Greenhouses and gardens demonstrate chemical-conscious cultivation, composting, and local food cycles."
  },
  {
    title: "Waste Management",
    icon: "Recycle",
    description:
      "Segregation, composting, reduced plastics, and careful procurement keep operations lighter and more intentional."
  },
  {
    title: "Water Conservation",
    icon: "Droplets",
    description:
      "Efficient irrigation, pond management, and guest education make water care visible and practical."
  },
  {
    title: "Environmental Protection",
    icon: "ShieldCheck",
    description:
      "Construction, access, planting, and future programming are shaped around minimizing disruption and improving habitat."
  },
  {
    title: "Community Development",
    icon: "Handshake",
    description:
      "Local knowledge, employment, agriculture, and cultural exchange become part of the guest experience."
  }
];

export const constructionTimeline = [
  {
    phase: "Before Construction",
    date: "Restoration origin",
    image: imageBank.before,
    description:
      "A long-resting paddy field with natural regeneration, seasonal water retention, and early biodiversity potential."
  },
  {
    phase: "Foundation Stage",
    date: "Ground preparation",
    image: imageBank.construction,
    description:
      "The project established access, stable foundations, service routes, and sensitive planning around the wetland character."
  },
  {
    phase: "Structure Development",
    date: "Villa taking shape",
    image: imageBank.progress,
    description:
      "Accommodation, pool, wellness, and circulation spaces began forming around garden views and climate-responsive shade."
  },
  {
    phase: "Current Progress",
    date: "Eco-luxury reveal",
    image: imageBank.after,
    description:
      "The retreat is moving toward a complete hospitality experience with landscape, wellness, and agri-tourism layers."
  },
  {
    phase: "Future Vision",
    date: "Opening journey",
    image: imageBank.drone,
    description:
      "Paddy's Paradise evolves into a benchmark for regenerative eco-agri hospitality near Colombo."
  }
];

export const galleryImages: ImageItem[] = [
  { src: imageBank.villa, alt: "Eco-villa architecture at Paddy's Paradise", category: "Accommodation" },
  { src: imageBank.pool, alt: "Poolside relaxation at the retreat", category: "Pool" },
  { src: imageBank.nature, alt: "Tropical vegetation and nature trails", category: "Nature" },
  { src: imageBank.bird, alt: "Bird watching landscape", category: "Birds" },
  { src: imageBank.architecture, alt: "Resort architecture and shaded corridors", category: "Architecture" },
  { src: imageBank.drone, alt: "Drone perspective of the property", category: "Drone Photography" },
  { src: imageBank.greenhouse, alt: "Organic greenhouse and agro tourism", category: "Experiences" },
  { src: imageBank.construction, alt: "Construction progress documentation", category: "Construction Progress" },
  { src: "https://paddysparadise.com/wp-content/uploads/2026/01/17-scaled.webp", alt: "Landscape progress at Paddy's Paradise", category: "Construction Progress" },
  { src: "https://paddysparadise.com/wp-content/uploads/2026/01/18-scaled.webp", alt: "Villa detail and property development", category: "Architecture" },
  { src: "https://paddysparadise.com/wp-content/uploads/2026/01/19-scaled.webp", alt: "Retreat landscape with water and vegetation", category: "Nature" },
  { src: "https://paddysparadise.com/wp-content/uploads/2026/01/21-scaled.webp", alt: "Aerial resort construction view", category: "Drone Photography" },
  { src: "https://paddysparadise.com/wp-content/uploads/2026/01/22-scaled.webp", alt: "Accommodation and outdoor living areas", category: "Accommodation" },
  { src: "https://paddysparadise.com/wp-content/uploads/2025/08/2148174087.webp", alt: "Sri Lankan tropical hospitality mood", category: "Experiences" },
  { src: "https://paddysparadise.com/wp-content/uploads/2025/08/2151725244-2.jpg", alt: "Garden dining and retreat atmosphere", category: "Experiences" },
  { src: "https://paddysparadise.com/wp-content/uploads/2025/08/2151974411.webp", alt: "Relaxation and wellness travel moment", category: "Pool" }
];

export const testimonials = [
  {
    quote:
      "A rare place where luxury does not compete with nature. It feels quiet, considered, and deeply Sri Lankan.",
    name: "Future Guest Preview",
    role: "Wellness Traveller"
  },
  {
    quote:
      "The idea of restoring old paddy land into a living retreat gives the property a story that guests can actually feel.",
    name: "Eco Tourism Advisor",
    role: "Development Review"
  }
];

export const originalWebsiteCopy = {
  homeHero: {
    title: "Discover Serenity in Nature's Embrace",
    description:
      "Experience a purposefully designed eco-agricultural retreat in Kahapola, Piliyandala, where sustainable farming, luxury villa living, and holistic wellness come together in one immersive destination.",
    vision:
      "Our vision is to build a sustainable agri-villa retreat in Kahapola, Piliyandala, an inspiring model of regenerative eco-agriculture and wellness.",
    summary:
      "A luxury eco-agri retreat in Piliyandala combining boutique accommodation, wellness, organic farming, and immersive nature experiences."
  },
  welcome: {
    eyebrow: "About Paddy's Paradise",
    title: "Transformative Sustainable Living",
    kicker: "Experience something new every moment in our sustainable paradise.",
    description:
      "Nestled in the tranquil landscape of Piliyandala, Paddy's Paradise is more than a luxury villa. It is a transformative eco-agricultural retreat that harmonizes nature, wellness, and sustainable living. Designed around organic farming, immersive guest experiences, and holistic hospitality, the retreat offers a meaningful escape rooted in Sri Lankan nature and culture.",
    land:
      "Set on 0.5118 hectares of thoughtfully restored land, our retreat offers guests an immersive experience combining luxury accommodation, solar energy, water sustainability, organic farming, and mindful wellness."
  },
  about: {
    title: "A vision rooted in sustainability, wellness, and meaningful living",
    mission:
      "To cultivate a sustainable and eco-friendly environment where people can reconnect with nature, experience the beauty of organic living, and enjoy the harmony of a greener lifestyle through responsible farming, renewable energy, and mindful hospitality.",
    vision:
      "We aim to create a destination that integrates eco-tourism, Ayurveda, and sustainable agriculture while promoting environmental responsibility and community engagement. Paddy's Paradise is envisioned as a space where guests reconnect with nature, learn sustainable practices, and experience mindful living."
  },
  accommodation: {
    title: "Experience comfort in nature",
    description:
      "Our eco-luxury villa offers a perfect balance of modern living and nature-inspired design, ideal for relaxation and immersive experiences."
  },
  experiences: {
    title: "Experiences at Paddy's Paradise",
    description:
      "Explore a curated range of experiences designed to relax, inspire, and reconnect you with nature."
  },
  facilities: {
    title: "World-Class Facilities",
    description:
      "At Paddy's Paradise, we combine sustainability with comfort to offer you an unforgettable stay in nature. Whether you're looking for relaxation, adventure, or a hands-on organic experience, our world-class facilities are designed with your well-being and the environment in mind.",
    cta:
      "From greenhouses and herbal gardens to wellness spaces and sustainable infrastructure, every facility is designed to enhance both comfort and environmental harmony."
  },
  gallery: {
    title: "Discover the beauty of sustainable living",
    description:
      "Explore the architecture, landscapes, greenhouses, and retreat spaces that shape the Paddy's Paradise experience."
  },
  contact: {
    title: "Visit Our Paradise",
    description:
      "Located in the heart of Piliyandala, our eco-agricultural retreat offers easy access from Colombo while providing a tranquil escape into nature.",
    support:
      "Have questions? Reach out to us today and we'll help you plan your perfect future stay.",
    newsletter: "Get updated the latest newsletter."
  }
};

export const originalAboutHighlights = [
  {
    title: "0.5 hectares of restored land",
    icon: "Leaf",
    description:
      "We nurture the earth through organic practices, avoiding all harmful chemicals. Our mission is to cultivate healthy, natural crops while fostering a sustainable ecosystem for a greener tomorrow."
  },
  {
    title: "5 luxury bedrooms",
    icon: "ShieldCheck",
    description:
      "Experience ultimate comfort powered by clean energy. Our luxury stays integrate solar technology to reduce carbon footprints, offering a responsible and eco-friendly retreat in nature."
  },
  {
    title: "3 sustainable greenhouses",
    icon: "Sprout",
    description:
      "We prioritize every drop through smart irrigation and rainwater harvesting. Our greenhouses use eco-friendly methods to protect precious resources and ensure sustainable farming for the future."
  },
  {
    title: "Wellness-focused retreat",
    icon: "HeartPulse",
    description:
      "Reconnect with yourself through mindful living and tranquil surroundings. Our retreat offers a holistic experience designed to rejuvenate your spirit while respecting the natural environment."
  },
  {
    title: "Organic farming ecosystem",
    icon: "Trees",
    description:
      "Discover a thriving habitat where biodiversity meets traditional farming. We maintain a balanced ecosystem that supports local wildlife and produces the purest organic harvests for our guests."
  }
];

export const whyPaddysParadise = [
  "Eco-conscious design and operations",
  "Unique blend of agriculture and wellness",
  "Personalized guest experiences",
  "Peaceful, nature-integrated environment"
];

export const originalAccommodationDetails = {
  keyFeatures: [
    "5 spacious bedrooms",
    "Attached bathrooms",
    "Pool and lounge areas",
    "Spa and wellness rooms",
    "Dining and common areas"
  ],
  spaces: ["Bedrooms", "Living & dining", "Outdoor areas", "Wellness spaces"],
  facts: [
    {
      title: "5 Guest Bedrooms",
      description: "Spacious rooms with attached bathrooms and select pantry features."
    },
    {
      title: "4,240 sq. ft. Villa Space",
      description: "Designed across multiple levels with communal and private zones."
    },
    {
      title: "Pool, Dining & Lounge Areas",
      description: "Built for relaxation, gatherings, and memorable stays."
    },
    {
      title: "Spa & Wellness Spaces",
      description: "Includes dedicated spa, sauna, and heat therapy facilities."
    }
  ]
};

export const originalFeaturedRetreats = [
  {
    title: "Ayurveda Wellness Escape",
    label: "Original feature",
    image: imageBank.pool,
    description:
      "Rejuvenate your mind and body with traditional healing therapies, guided meditation, and organic herbal treatments surrounded by serene nature."
  },
  {
    title: "Farm-to-Table Retreat",
    label: "Original feature",
    image: imageBank.greenhouse,
    description:
      "Harvest fresh, organic ingredients straight from our fields and learn the art of sustainable cooking with our expert culinary team."
  },
  {
    title: "Agri Discovery Day Visit",
    label: "Original feature",
    image: imageBank.nature,
    description:
      "Explore eco-friendly farming practices, connect with nature, and discover the journey of sustainable agriculture through a guided estate tour."
  }
];

export const originalSignatureExperiences = [
  {
    title: "Greenhouse Tours",
    image: imageBank.greenhouse,
    description:
      "Walk through controlled-environment farming spaces and explore modern organic growing methods."
  },
  {
    title: "Ayurveda Wellness",
    image: imageBank.pool,
    description:
      "Enjoy specialized treatments and personalized wellness programs guided by Ayurveda principles."
  },
  {
    title: "Nature & Farm Experiences",
    image: imageBank.nature,
    description:
      "Discover herbal gardens, fish farming, fruit harvesting, and immersive eco-agri activities."
  }
];

export const originalServiceBlocks = [
  {
    title: "Luxury Villa Accommodation",
    icon: "Leaf",
    description:
      "Stay in a beautifully designed 5-bedroom eco-luxury villa featuring modern amenities, attached bathrooms, poolside relaxation, and immersive nature views.",
    items: [
      "5 guest bedrooms with attached bathrooms",
      "Natural pond with timber walkway",
      "Swimming pool and covered corridors",
      "Accessibility features for differently-abled guests",
      "Heat therapy and wellness rooms"
    ]
  },
  {
    title: "Ayurveda Wellness Programs",
    icon: "HeartPulse",
    description:
      "Rejuvenate your body and mind through personalized Ayurvedic treatments, wellness therapies, and holistic healing experiences guided by expert practitioners.",
    items: [
      "Panchakarma Treatment Program (14-21 days)",
      "Stress relief and relaxation (7-10 days)",
      "Digestive health and weight management",
      "Detox for skin radiance",
      "Joint and muscular wellness",
      "Emotional balance and mindful living"
    ]
  },
  {
    title: "Agri-Tourism & Education",
    icon: "Sprout",
    description:
      "Engage in hands-on sustainable farming through greenhouse visits, herbal garden tours, and guided learning experiences in organic agriculture.",
    items: [
      "3 greenhouse farming demonstrations",
      "Herbal garden tours and workshops",
      "Organic vegetable cultivation experiences",
      "Composting and soil regeneration training",
      "Farm-to-table cooking sessions"
    ]
  },
  {
    title: "Nature & Adventure Experiences",
    icon: "Map",
    description:
      "Explore the outdoors with nature walks, observation spaces, and immersive eco-adventure activities designed to connect you with the environment.",
    items: [
      "Nature walks",
      "Observation spaces",
      "Eco-exploration activities",
      "Outdoor experiences"
    ]
  },
  {
    title: "Farming Experiences",
    icon: "Sprout",
    description:
      "Discover real farming practices including planting, harvesting, composting, and farm-to-table experiences within a fully functional organic ecosystem.",
    items: [
      "Planting and harvesting",
      "Composting demonstrations",
      "Organic farming experiences",
      "Farm-to-table learning moments"
    ]
  },
  {
    title: "Sustainability & Eco Living",
    icon: "Recycle",
    description:
      "Experience environmentally responsible living through solar energy systems, water conservation, and eco-conscious architectural design.",
    items: [
      "Solar-powered lighting systems",
      "Rainwater harvesting and pond management",
      "Waste segregation and composting",
      "Energy-efficient LED lighting",
      "Zero-plastic policy implementation"
    ]
  },
  {
    title: "Events & Private Experiences",
    icon: "Handshake",
    description:
      "Host intimate gatherings, wellness retreats, and special events in a serene natural setting with curated experiences tailored to your needs.",
    items: [
      "Private wellness retreats",
      "Small gatherings",
      "Team-building nature programs",
      "Curated experience planning"
    ]
  },
  {
    title: "Camping & Outdoor Living",
    icon: "Trees",
    description:
      "Enjoy eco-friendly camping experiences that bring you closer to nature with thoughtfully designed outdoor spaces and activities.",
    items: [
      "Eco-camping packages",
      "Locally sourced meals",
      "Bonfire nights",
      "Interactive workshops"
    ]
  }
];

export const originalFacilityDetails = [
  {
    title: "Luxury Accommodation",
    image: imageBank.villa,
    description:
      "Relax in our beautifully designed 5-bedroom villa, blending modern comforts with authentic Sri Lankan architecture. Enjoy spacious rooms, private balconies, and stunning views of the surrounding greenery."
  },
  {
    title: "Organic Gardens",
    image: imageBank.greenhouse,
    description:
      "Explore three lush greenhouses and outdoor gardens where we grow fresh, chemical-free produce. Guests are welcome to participate in planting, harvesting, and learning about organic farming practices."
  },
  {
    title: "Natural Pond & Pool",
    image: imageBank.pond,
    description:
      "Take a refreshing dip in our eco-friendly swimming pool or enjoy the calm serenity of our natural pond, complete with timber walkways and shaded sitting areas."
  },
  {
    title: "Wellness Center",
    image: imageBank.pool,
    description:
      "Find peace and balance in our Ayurvedic treatment rooms and open-air meditation spaces. We offer a range of holistic treatments and guided wellness sessions for mind and body rejuvenation."
  },
  {
    title: "Adventure Activities",
    image: imageBank.nature,
    description:
      "Embrace the thrill of nature with our zipline, mud obstacle course, and guided nature trails. Perfect for team building or simply unleashing your inner explorer."
  },
  {
    title: "Camping Facilities",
    image: imageBank.wetlands,
    description:
      "Experience the great outdoors with our eco-camping packages. Stay under the stars with comfortable tents, locally sourced meals, bonfire nights, and interactive workshops."
  },
  {
    title: "Accessibility Features",
    image: imageBank.architecture,
    description:
      "Our retreat is designed for everyone. Wheelchair-accessible paths, ramps, and specially designed bathrooms ensure a comfortable stay for all our guests."
  },
  {
    title: "Solar Energy Systems",
    image: imageBank.after,
    description:
      "Our entire facility is powered by clean, renewable solar energy. We are committed to sustainable living and reducing our environmental impact without compromising on comfort."
  }
];

export const originalExperienceGroups = [
  {
    title: "Luxury Villa Accommodation",
    description:
      "Stay in a thoughtfully designed eco-luxury villa that blends comfort with nature.",
    items: [
      "5 bedrooms with attached bathrooms",
      "Swimming pool and relaxation spaces",
      "Natural pond with timber walkways",
      "Wellness rooms and spa facilities",
      "Accessible design"
    ]
  },
  {
    title: "Ayurveda Wellness Programs",
    description:
      "Rejuvenate your body and mind through authentic Ayurvedic therapies.",
    items: [
      "Panchakarma (14-21 days)",
      "Stress relief (7-10 days)",
      "Detox and skin care",
      "Digestive health",
      "Emotional wellbeing"
    ]
  },
  {
    title: "Agri-Tourism & Learning",
    description: "Experience hands-on sustainable farming practices.",
    items: [
      "Greenhouse farming tours",
      "Herbal garden workshops",
      "Organic farming experiences",
      "Composting and soil regeneration",
      "Farm-to-table sessions"
    ]
  },
  {
    title: "Nature & Adventure Experiences",
    description: "Explore and connect with the natural environment.",
    items: [
      "Nature walks",
      "Observation spaces",
      "Eco-exploration activities",
      "Outdoor experiences"
    ]
  },
  {
    title: "Sustainability & Eco Systems",
    description:
      "Built with environmentally responsible design and operations.",
    items: [
      "Solar energy systems",
      "Water conservation",
      "Natural pond ecosystem",
      "Organic waste management",
      "Energy-efficient architecture"
    ]
  }
];

export const galleryCategoryCopy = [
  "Villa / Architecture",
  "Nature / Landscape",
  "Agriculture / Greenhouses",
  "Wellness / Experiences"
];

export const seoPages = {
  home: {
    title: "Paddy's Paradise | Eco Luxury Retreat in Sri Lanka",
    description:
      "Escape into Paddy's Paradise, an eco-luxury agri retreat in Kahapola, Piliyandala with villa accommodation, wellness, biodiversity, bird watching, and sustainable experiences."
  },
  about: {
    title: "About Paddy's Paradise | Sri Lanka Eco Agri Retreat",
    description:
      "Discover the story, mission, vision, founder journey, land restoration, and property development journey behind Paddy's Paradise in Kahapola, Piliyandala."
  },
  accommodation: {
    title: "Luxury Accommodation | Paddy's Paradise Sri Lanka",
    description:
      "Explore luxury rooms, suites, villa buyouts, poolside living, wellness spaces, and nature-facing accommodation at Paddy's Paradise."
  },
  experiences: {
    title: "Eco Luxury Experiences | Bird Watching, Wellness and Agro Tourism",
    description:
      "Plan bird watching, nature walks, photography trails, agro tourism, Ayurveda wellness, village experiences, and sunrise rituals in Sri Lanka."
  },
  nature: {
    title: "Nature and Biodiversity | Paddy's Paradise Wetland Retreat",
    description:
      "Explore birds, butterflies, dragonflies, native trees, medicinal plants, wetlands, mangrove environments, reptiles, and conservation efforts."
  },
  sustainability: {
    title: "Sustainability | Paddy's Paradise Eco Tourism Sri Lanka",
    description:
      "Learn about rainwater harvesting, native plant conservation, organic farming, waste management, water conservation, and community development."
  },
  gallery: {
    title: "Gallery | Paddy's Paradise Eco Luxury Resort",
    description:
      "Browse accommodation, pool, nature, bird, architecture, drone, experience, and construction progress photography from Paddy's Paradise."
  },
  contact: {
    title: "Contact Paddy's Paradise | Opening Updates and Inquiries",
    description:
      "Contact Paddy's Paradise in Kahapola, Piliyandala for opening updates, future stay interest, inquiries, WhatsApp support, location details, and retreat planning."
  }
};
