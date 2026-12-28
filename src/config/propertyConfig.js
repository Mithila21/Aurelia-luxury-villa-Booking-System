export const PROPERTY_CONFIG = {
  brand: {
    name: 'AURELIA',
    subName: 'SANCTUARY & VILLAS',
    tagline: 'Where Jungle Meets the Infinite Horizon',
    monogram: 'A',
    established: 'EST. 2024',
    locationShort: 'Tangalle, Southern Coast, Sri Lanka',
    coordinates: '6°01\'26.4"N 80°47\'49.2"E',
  },
  contact: {
    email: 'reservations@aureliasanctuary.com',
    phone: '+94 47 224 8900',
    whatsappNumber: '94472248900',
    address: 'Cliffside Cove Road, Unakuruwa, Tangalle 82200, Sri Lanka',
    googleMapsUrl: 'https://maps.google.com/?q=Tangalle,Sri+Lanka',
    socials: [
      { label: 'Instagram', url: '#instagram' },
      { label: 'Journal', url: '#journal' },
      { label: 'Press', url: '#press' },
    ],
  },
  theme: {
    ivory: '#F9F7F2',
    sand: '#EFECE4',
    beige: '#E4DFD3',
    forest: '#1A2F26',
    ink: '#1C1B19',
    slate: '#5C5A54',
    brass: '#B89B5E',
  },
  hero: {
    eyebrow: 'COASTAL TANGALLE • SRI LANKA',
    headline: 'Where Jungle Meets the Infinite Horizon',
    subtitle:
      'Eighteen private architectural cliffside villas suspended between ancient coastal banyan groves and the unbroken turquoise swell of the Indian Ocean.',
    image:
      'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=2200&q=85',
    imageAlt: 'Infinity edge pool overlooking the tropical ocean at sunset at Aurelia Sanctuary',
  },
  about: {
    eyebrow: 'THE PHILOSOPHY',
    headline: 'A Quiet Dialogue Between Raw Stone, Monsoon Timber, and Sea.',
    lead:
      'Conceived as an intimate coastal sanctuary rather than a conventional resort, Aurelia honors Sri Lanka’s modernist tropical heritage—blending hand-hewn local granite, reclaimed teak, and open-air pavilions that dissolve the boundary between shelter and wilderness.',
    secondary:
      'Every villa is oriented toward the southern horizon, ensuring complete acoustic and visual privacy accompanied only by the rhythm of breaking surf and sea breezes.',
    primaryImage:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
    secondaryImage:
      'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1000&q=85',
    pillars: [
      {
        number: '01',
        title: 'Architectural Seclusion',
        description:
          'Generously spaced private estates with cantilevered saltwater pools and dedicated butler pavilions.',
      },
      {
        number: '02',
        title: 'Bespoke Sanctuary Dining',
        description:
          'Daily line-caught Indian Ocean seafood and heirloom upcountry harvests prepared to your rhythm.',
      },
      {
        number: '03',
        title: 'Holistic Coastal Wellness',
        description:
          'Ancient Ceylon Ayurvedic rituals paired with open-air cliffside hydrotherapy and breathwork.',
      },
    ],
    storyModal: {
      title: 'The Making of Aurelia Sanctuary',
      subtitle: 'Crafted by local artisans over four years without felling a single mature banyan tree.',
      paragraphs: [
        'When our founders first walked this headland east of Tangalle, the land was an untamed coastal headland of wild screwpine, granite boulders, and wind-sculpted banyans overlooking a sheltered turquoise cove.',
        'Working alongside Sri Lankan architects, master stonemasons, and botanical conservationists, every pavilion was sited by hand around existing root systems. Dry-stone walls were quarried within twenty kilometers, while roofs were clad in sustainably harvested Burmese and local plantation teak.',
        'Today, Aurelia operates on 100% solar micro-grid energy by day, eliminates all single-use plastics, and funds marine turtle nest protection along three kilometers of neighboring coastline.',
      ],
    },
  },
  villas: [
    {
      id: 'oceanfront-cliff-villa',
      name: 'Oceanfront Cliff Villa',
      category: 'OCEANFRONT PAVILION',
      tagline: 'Uninterrupted 180-degree Indian Ocean panorama perched above granite coves.',
      description:
        'Designed for effortless indoor-outdoor living, featuring a 14-meter cantilevered saltwater infinity pool, sunken teak daybed lounge, and outdoor volcanic-stone rain shower.',
      capacity: '2 Adults, 1 Child',
      bedConfig: '1 Super-King Canopy Bed',
      size: '240 sq. m.',
      startingRate: '$1,450',
      rateNote: 'per night, inclusive of breakfast & private host',
      image:
        'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=85',
      secondaryImage:
        'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1400&q=85',
      facilities: [
        '14m Private Infinity Pool',
        'Dedicated Villa Host (24/7)',
        'Outdoor Stone Bath & Rain Shower',
        'Private Sunset Dining Deck',
        'Custom Botanical Bar & Wine Humidor',
      ],
    },
    {
      id: 'canopy-treetop-sanctuary',
      name: 'Canopy Treetop Sanctuary',
      category: 'JUNGLE & SEA ELEVATED',
      tagline: 'Elevated timber sanctuary nestled inside ancient coastal banyan crowns.',
      description:
        'Reached via a suspended timber walkway, this tranquil sanctuary frames sweeping ocean views through emerald foliage, complete with a private yoga deck and deep soaking tub.',
      capacity: '2 Adults',
      bedConfig: '1 King Teak Four-Poster',
      size: '195 sq. m.',
      startingRate: '$1,180',
      rateNote: 'per night, inclusive of breakfast & daily wellness ritual',
      image:
        'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1600&q=85',
      secondaryImage:
        'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=85',
      facilities: [
        'Elevated Plunge Pool',
        'Private Morning Yoga & Meditation Deck',
        'Hand-Carved Granite Soaking Tub',
        'Binoculars & Birdwatching Field Guide',
        'Bespoke Ceylon Tea & Espresso Bar',
      ],
    },
    {
      id: 'grand-aurelia-estate',
      name: 'The Grand Aurelia Estate',
      category: 'TWO-BEDROOM RESIDENCE',
      tagline: 'Our flagship headland residence with private cove access and dual pools.',
      description:
        'Spanning an entire coastal promontory, the Grand Estate offers two master ocean pavilions, an open-air dining sala, private spa treatment suite, and direct stone steps to a secluded cove.',
      capacity: '4 Adults, 2 Children',
      bedConfig: '2 Super-King Master Suites',
      size: '520 sq. m.',
      startingRate: '$3,200',
      rateNote: 'per night, inclusive of private chef & airport transfers',
      image:
        'https://images.unsplash.com/photo-1602002418082-a4443e081dd1?auto=format&fit=crop&w=1600&q=85',
      secondaryImage:
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85',
      facilities: [
        '22m Lap Pool + Sunset Plunge Pool',
        'Private Chef & Butler Team',
        'In-Villa Couples Spa Pavilion',
        'Direct Private Cove Stairway',
        'Complimentary VIP Helipad / Chauffeur Transfer',
      ],
    },
  ],
  experiences: [
    {
      id: 'infinity-pool',
      tag: 'WATER & HORIZON',
      title: 'The Cliffside Horizon Pool & Cove',
      subtitle: 'Forty-five meters of mineral-rich saltwater seamlessly aligned with the southern horizon.',
      description:
        'Suspended above volcanic tide pools, our main sanctuary pool invites unhurried mornings in shaded teak cabanas with chilled king coconut infusions, cold-pressed botanical towels, and direct access to our sheltered swimming cove.',
      highlights: ['Heated mineral saltwater', 'Private tide-pool cabanas', 'Sunset aperitif service'],
      duration: 'Sunrise to Starlight',
      image:
        'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=1600&q=85',
    },
    {
      id: 'ayur-spa',
      tag: 'HOLISTIC WELLNESS',
      title: 'Ayur-Botanical Spa & Sound Sanctuary',
      subtitle: 'Personalized dosha consultations and warm herbal oil therapies in open-air garden pavilions.',
      description:
        'Guided by resident Ayurvedic physicians, our treatments draw upon wild-harvested Sri Lankan cinnamon leaf, sandalwood, moringa, and warm sesame elixirs, concluding in a cedar steam chamber overlooking lotus ponds.',
      highlights: ['Resident Ayurvedic Doctor', 'Four-hand Abhyanga rituals', 'Sunrise cliffside Pranayama'],
      duration: '90 – 180 Min Rituals',
      image:
        'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1600&q=85',
    },
    {
      id: 'reef-excursions',
      tag: 'OCEAN & WILDERNESS',
      title: 'Private Reef & Lagoon Expeditions',
      subtitle: 'Explore untouched coral gardens, mangrove sanctuaries, and dawn whale migrations.',
      description:
        'Set out aboard our custom wooden expedition boat with a marine naturalist to snorkel vibrant coral reefs, kayak silent Rekawa lagoons at dusk, or witness blue whales off the southern continental shelf.',
      highlights: ['Marine biologist guide', 'Private wooden charter', 'Champagne sandbank picnic'],
      duration: 'Half or Full Day',
      image:
        'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1600&q=85',
    },
    {
      id: 'transfers',
      tag: 'SEAMLESS ARRIVAL',
      title: 'Private Helicopter & Chauffeur Transfers',
      subtitle: 'Effortless door-to-sanctuary journeys from Bandaranaike International Airport.',
      description:
        'Bypass coastal traffic with a 45-minute scenic helicopter flight directly to our private headland helipad, or travel in serene comfort aboard our bespoke Mercedes-Maybach fleet with chilled refreshments.',
      highlights: ['45-min scenic helicopter flight', 'Private customs fast-track assist', 'Chauffeur-driven luxury fleet'],
      duration: 'Tailored to Flight Schedule',
      image:
        'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=85',
    },
  ],
  dining: {
    eyebrow: 'CULINARY CRAFT • SAFFRON & SALT',
    headline: 'Coastal Harvests, Wood-Fired Spice, and Candlelit Tides.',
    description:
      'At Saffron & Salt, our open-hearth kitchen celebrates the daily catch of Tangalle’s day-boats alongside heirloom biodynamic produce from our hillside estates in Haputale. Menus evolve every dusk according to tide, harvest, and guest preference.',
    chefQuote:
      '“True luxury at the table requires nothing imported from afar—only pristine line-caught fish, hand-ground Ceylon spices, coconut ember smoke, and unhurried time.”',
    chefName: 'Chef Kasun Wickramasinghe, Culinary Director',
    primaryImage:
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1500&q=85',
    secondaryImage:
      'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1000&q=85',
    tastingMenu: [
      {
        course: 'FIRST TIDE',
        dish: 'Line-Caught Yellowfin & King Coconut Crudo',
        notes: 'Green mango, wild curry leaf oil, sea fennel, roasted Jaffna lime',
      },
      {
        course: 'EMBER & EARTH',
        dish: 'Clay-Pot Lagoon Mud Crab',
        notes: 'Black peppercorn reduction, drumstick leaves, wood-fired string hoppers',
      },
      {
        course: 'THE HEARTH',
        dish: 'Cinnamon-Smoked Reef Lobster',
        notes: 'Heirloom red rice risotto, charred baby leeks, saffron beurre blanc',
      },
      {
        course: 'SWEET MONSOON',
        dish: 'Kithul Treacle & Buffalo Curd Parfait',
        notes: 'Cardamom tuile, roasted cashew praline, passionfruit reduction',
      },
    ],
  },
  gallery: [
    {
      id: 1,
      category: 'Villas',
      title: 'Oceanfront Cliff Villa Infinity Deck',
      caption: 'Golden hour reflection across the cantilevered saltwater pool.',
      aspect: 'tall',
      src: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1400&q=85',
    },
    {
      id: 2,
      category: 'Sanctuary & Coast',
      title: 'Secluded Granite Cove at Dawn',
      caption: 'Private access path leading down to calm morning waters.',
      aspect: 'wide',
      src: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=85',
    },
    {
      id: 3,
      category: 'Villas',
      title: 'Master Teak Canopy Suite',
      caption: 'Handcrafted Burmese teak louvers open to ocean breezes.',
      aspect: 'square',
      src: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1400&q=85',
    },
    {
      id: 4,
      category: 'Dining',
      title: 'Candlelit Cliffside Tasting Table',
      caption: 'Private seven-course coastal tasting under southern constellations.',
      aspect: 'tall',
      src: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1400&q=85',
    },
    {
      id: 5,
      category: 'Sanctuary & Coast',
      title: 'Ayurvedic Herbal Oil Sanctuary',
      caption: 'Botanical infusions prepared fresh each morning.',
      aspect: 'square',
      src: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1400&q=85',
    },
    {
      id: 6,
      category: 'Villas',
      title: 'The Grand Aurelia Estate Pavilion',
      caption: 'Indoor-outdoor living framed by native palms and dry-laid stone.',
      aspect: 'wide',
      src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
    },
    {
      id: 7,
      category: 'Dining',
      title: 'Artisanal Morning Harvest',
      caption: 'Tropical fruits, estate Ceylon teas, and wood-oven pastries.',
      aspect: 'square',
      src: 'https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?auto=format&fit=crop&w=1400&q=85',
    },
    {
      id: 8,
      category: 'Sanctuary & Coast',
      title: 'Twilight Over Tangalle Headland',
      caption: 'Dusk settles across the southern tip of Sri Lanka.',
      aspect: 'wide',
      src: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1400&q=85',
    },
  ],
  testimonials: [
    {
      id: 't1',
      quote:
        '“An extraordinary sense of stillness. Waking to mist lifting off the Indian Ocean from our cantilevered pool felt like having the entire southern coast of Sri Lanka to ourselves.”',
      guest: 'Elena & Marcus Lindqvist',
      origin: 'Stockholm, Sweden',
      stayDetail: 'Oceanfront Cliff Villa • 6 Nights',
    },
    {
      id: 't2',
      quote:
        '“The architecture breathes with the landscape. Every meal at Saffron & Salt was memorable, and our private host anticipated wishes before we had even voiced them.”',
      guest: 'Alistair Sterling',
      origin: 'London, United Kingdom',
      stayDetail: 'The Grand Aurelia Estate • 5 Nights',
    },
    {
      id: 't3',
      quote:
        '“Rarely does a property balance barefoot tropical warmth with such disciplined architectural beauty. The Ayurvedic spa rituals alone are worth the journey.”',
      guest: 'Dr. Priya & Rohan Mehta',
      origin: 'Singapore',
      stayDetail: 'Canopy Treetop Sanctuary • 4 Nights',
    },
  ],
  location: {
    eyebrow: 'THE DESTINATION',
    headline: 'Secluded on Sri Lanka’s Untamed Southern Coast.',
    description:
      'Set on a private granite headland just east of Tangalle, Aurelia Sanctuary sits far from crowded tourist corridors—offering effortless access to wild national parks, ancient rock monasteries, and protected marine nesting coves.',
    image:
      'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=1600&q=85',
    highlights: [
      { name: 'Private Helipad Transfer', detail: '45 mins from Colombo (CMB)' },
      { name: 'Rekawa Turtle Conservation Cove', detail: '12 mins along the coast' },
      { name: 'Mulkirigala Ancient Rock Temple', detail: '30 mins inland through paddy fields' },
      { name: 'Yala National Park (Leopard Safari)', detail: '75 mins private 4x4 expedition' },
    ],
  },
  offers: [
    {
      id: 'festive-escape',
      badge: 'DECEMBER – JANUARY',
      title: 'Festive Coastal Sanctuary',
      subtitle: 'Four nights in an Oceanfront Cliff Villa with Christmas Eve tasting & sunset cruise.',
      perks: [
        'Daily private veranda breakfast & high tea',
        'Seven-course Saffron & Salt festive dinner for two',
        'Complimentary private sunset catamaran charter',
      ],
      priceNote: 'From $5,200 / 4 Nights (Direct Booking Exclusive)',
      villaPreset: 'Oceanfront Cliff Villa',
      image:
        'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1200&q=85',
    },
    {
      id: 'ayurvedic-renewal',
      badge: 'HOLISTIC WELLNESS',
      title: 'Five-Night Ayurvedic Renewal',
      subtitle: 'Personalized dosha rebalancing guided by our resident physician above the Indian Ocean.',
      perks: [
        'Daily 90-minute Abhyanga & Shirodhara rituals',
        'Tailored Ayurvedic herbal cuisine & sunrise pranayama',
        'Complimentary round-trip chauffeur transfer from CMB',
      ],
      priceNote: 'From $5,850 / 5 Nights',
      villaPreset: 'Canopy Treetop Sanctuary',
      image:
        'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1200&q=85',
    },
    {
      id: 'honeymoon-cove',
      badge: 'ROMANCE & SECLUSION',
      title: 'Private Cove Honeymoon',
      subtitle: 'Candlelit cliffside dining, couples spa rituals, and champagne sandbank picnics.',
      perks: [
        'Private torch-lit dinner on our secluded granite cove',
        'Couples floral bath & warm cinnamon-oil massage',
        'Guaranteed early check-in & late sunset departure',
      ],
      priceNote: 'From $4,400 / 3 Nights',
      villaPreset: 'Oceanfront Cliff Villa',
      image:
        'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&q=85',
    },
  ],
  finalCta: {
    eyebrow: 'BEGIN YOUR ESCAPE',
    headline: 'Your Private Horizon Awaits.',
    subtitle:
      'Speak directly with our Reservations Concierge to tailor villa selection, private transfers, and bespoke island itineraries.',
    image:
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=2200&q=85',
  },
};