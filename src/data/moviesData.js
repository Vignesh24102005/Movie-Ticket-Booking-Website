export const CITIES = [
  'Chennai',
  'Bengaluru',
  'Mumbai',
  'Hyderabad',
  'Delhi NCR',
  'Pune'
];

export const MOVIES = [
  {
    id: 'eclipse-of-dawn',
    title: 'Eclipse of Dawn',
    tagline: 'When the sun fades, humanity looks beyond the rings.',
    status: 'now_showing',
    featured: true,
    heroImage: './images/hero-eclipse.jpg',
    poster: './images/eclipse-of-dawn.jpg',
    rating: 9.1,
    votes: '48.2K',
    certificate: 'UA 13+',
    duration: '2h 34m',
    releaseDate: 'Dec 18, 2026',
    genres: ['Sci-Fi', 'Adventure', 'Thriller'],
    languages: ['English', 'Hindi', 'Tamil'],
    formats: ['2D', '3D', 'IMAX'],
    director: 'Aarav Menon',
    cast: [
      { name: 'Rhea Kulkarni', role: 'Cmdr. Maya Rao' },
      { name: 'Daniel Cho', role: 'Dr. Kenji Sato' },
      { name: 'Kabir Verma', role: 'Capt. Vikram Sen' },
      { name: 'Clara Lind', role: 'Elena Rostova' }
    ],
    synopsis:
      'A deep-space relay crew orbiting a ringed gas giant intercepts an impossible solar signal just as an unscheduled eclipse threatens to sever contact with Earth forever. Caught between dwindling oxygen and a discovery that could rewrite physics, Commander Maya Rao must risk everything on a one-way descent.',
    reviews: [
      {
        author: 'Nandini R.',
        rating: 9.5,
        comment: 'Breathtaking IMAX visuals and a deeply moving score. Every quiet orbital shot hits hard.'
      },
      {
        author: 'Rohan S.',
        rating: 9.0,
        comment: 'Smart, emotional sci-fi that respects its audience. Easily the theatrical event of the year.'
      }
    ],
    trailerDuration: '2:28'
  },
  {
    id: 'monsoon-letters',
    title: 'Monsoon Letters',
    tagline: 'Some stories are written only when the sky opens up.',
    status: 'now_showing',
    featured: true,
    heroImage: './images/monsoon-letters.jpg',
    poster: './images/monsoon-letters.jpg',
    rating: 8.8,
    votes: '31.6K',
    certificate: 'U',
    duration: '2h 12m',
    releaseDate: 'Dec 12, 2026',
    genres: ['Romance', 'Drama'],
    languages: ['Hindi', 'Tamil', 'Malayalam'],
    formats: ['2D'],
    director: 'Meera Krishnan',
    cast: [
      { name: 'Siddharth Nair', role: 'Dev Prakash' },
      { name: 'Ananya Deshmukh', role: 'Tara Iyer' },
      { name: 'Farhan Malik', role: 'Imran Qureshi' },
      { name: 'Revathi Bose', role: 'Kamala Aunty' }
    ],
    synopsis:
      'Inside a century-old coastal bookshop during the heaviest monsoon in decades, an archivist discovers a bundle of unsent postcards slipped inside second-hand novels. With help from a visiting illustrator, he traces the anonymous letters across rain-soaked lanes, uncovering a quiet love story spanning three generations.',
    reviews: [
      {
        author: 'Divya P.',
        rating: 9.2,
        comment: 'Warm, lyrical, and nostalgic. You can practically smell the petrichor and filter coffee.'
      },
      {
        author: 'Karthik M.',
        rating: 8.6,
        comment: 'Gentle pacing paired with career-best performances and an unforgettable soundtrack.'
      }
    ],
    trailerDuration: '2:04'
  },
  {
    id: 'iron-horizon',
    title: 'Iron Horizon',
    tagline: 'No backup. No border. Just one road out.',
    status: 'now_showing',
    featured: true,
    heroImage: './images/iron-horizon.jpg',
    poster: './images/iron-horizon.jpg',
    rating: 8.5,
    votes: '54.9K',
    certificate: 'UA 16+',
    duration: '2h 21m',
    releaseDate: 'Dec 05, 2026',
    genres: ['Action', 'Thriller'],
    languages: ['English', 'Hindi', 'Telugu', 'Tamil'],
    formats: ['2D', 'IMAX', '4DX'],
    director: 'Vikramaditya Rao',
    cast: [
      { name: 'Arjun Malhotra', role: 'Maj. Kabir Rathore' },
      { name: 'Sofia Mercer', role: 'Nadia Vance' },
      { name: 'Prakash Iyer', role: 'Col. Harish Bedi' },
      { name: 'Lucas Hayes', role: 'Cole Mercer' }
    ],
    synopsis:
      'When an emergency medical convoy is ambushed inside an arid canyon corridor, a retired logistics specialist takes command of three armored vehicles. Racing ahead of a relentless syndicate and an incoming dust storm, the crew has 12 hours to reach the border airbase alive.',
    reviews: [
      {
        author: 'Harsh V.',
        rating: 8.8,
        comment: 'Relentless practical stunt work and thunderous sound design in Dolby Atmos.'
      },
      {
        author: 'Sneha G.',
        rating: 8.4,
        comment: 'Tight two-hour adrenaline rush with crisp pacing and memorable action choreography.'
      }
    ],
    trailerDuration: '2:41'
  },
  {
    id: 'depth-zero',
    title: 'Depth Zero',
    tagline: 'Silence gets louder below ten thousand meters.',
    status: 'now_showing',
    featured: false,
    heroImage: './images/depth-zero.jpg',
    poster: './images/depth-zero.jpg',
    rating: 8.7,
    votes: '27.4K',
    certificate: 'UA 16+',
    duration: '2h 09m',
    releaseDate: 'Dec 20, 2026',
    genres: ['Sci-Fi', 'Thriller'],
    languages: ['English', 'Hindi', 'Tamil'],
    formats: ['2D', '3D', 'IMAX'],
    director: 'Surya Narayanan',
    cast: [
      { name: 'Aditi Rao', role: 'Dr. Leela Nair' },
      { name: 'Jonas Berg', role: 'Pilot Erik Holm' },
      { name: 'Manav Kaul', role: 'Capt. Ajay Sen' },
      { name: 'Maya Chen', role: 'Sonar Specialist Lin' }
    ],
    synopsis:
      'An oceanography crew piloting a titanium submersible into an uncharted volcanic trench loses surface tether right as sonar detects geometric movement in the dark. With hull pressure rising by the second, survival means descending even deeper into the abyss.',
    reviews: [
      {
        author: 'Pranav T.',
        rating: 9.0,
        comment: 'Claustrophobic, mesmerizing, and visually stunning in a dark theatre.'
      },
      {
        author: 'Megha L.',
        rating: 8.5,
        comment: 'The bioluminescent trench sequences alone are worth seeing on the biggest screen possible.'
      }
    ],
    trailerDuration: '2:11'
  },
  {
    id: 'royal-gambit',
    title: 'Royal Gambit',
    tagline: 'One move buys the crown. One mistake ends the board.',
    status: 'coming_soon',
    featured: false,
    heroImage: './images/royal-gambit.jpg',
    poster: './images/royal-gambit.jpg',
    rating: 8.6,
    votes: '19.2K interested',
    certificate: 'UA 16+',
    duration: '2h 18m',
    releaseDate: 'Jan 29, 2027',
    genres: ['Crime', 'Thriller', 'Drama'],
    languages: ['Hindi', 'English'],
    formats: ['2D', 'IMAX'],
    director: 'Sameer Akhtar',
    cast: [
      { name: 'Raghav Seth', role: 'Nawab Armaan' },
      { name: 'Dia Banerjee', role: 'Meera Oberoi' },
      { name: 'Vivek Gokhale', role: 'Justice Deshpande' },
      { name: 'Tara Kapoor', role: 'Neha Gill' }
    ],
    synopsis:
      'Behind the gilded doors of a private heritage club, an international chess grandmaster is drawn into a high-stakes financial conspiracy where every match decides who walks away clean — and who takes the fall.',
    reviews: [],
    trailerDuration: '2:06'
  }
];

export const CINEMAS = [
  {
    id: 'cinebook-grand-imax',
    name: 'CineBook Grand IMAX',
    area: 'Central Plaza',
    cities: ['Chennai', 'Bengaluru', 'Mumbai', 'Hyderabad', 'Delhi NCR', 'Pune'],
    distance: '2.4 km',
    rating: 4.8,
    screens: 9,
    amenities: ['IMAX Laser', 'Dolby Atmos', 'Recliner Seats', 'Valet Parking'],
    cancellable: true,
    shows: [
      { time: '10:15 AM', format: 'IMAX', language: 'English', screen: 'AUDI 1', occupancy: 0.34, multiplier: 1.25 },
      { time: '01:40 PM', format: '2D', language: 'Hindi', screen: 'AUDI 4', occupancy: 0.62, multiplier: 1.0 },
      { time: '04:55 PM', format: '3D', language: 'English', screen: 'AUDI 2', occupancy: 0.78, multiplier: 1.15 },
      { time: '08:15 PM', format: 'IMAX', language: 'English', screen: 'AUDI 1', occupancy: 0.86, multiplier: 1.35 },
      { time: '10:50 PM', format: '2D', language: 'Tamil', screen: 'AUDI 5', occupancy: 0.41, multiplier: 0.95 }
    ]
  },
  {
    id: 'aurora-multiplex',
    name: 'Aurora Luxe Multiplex',
    area: 'Skyline Mall, 4th Floor',
    cities: ['Chennai', 'Bengaluru', 'Mumbai', 'Hyderabad', 'Delhi NCR', 'Pune'],
    distance: '4.1 km',
    rating: 4.6,
    screens: 7,
    amenities: ['Dolby Atmos', 'Gourmet Café', 'Wheelchair Access', 'M-Ticket'],
    cancellable: true,
    shows: [
      { time: '09:45 AM', format: '2D', language: 'English', screen: 'SCREEN 2', occupancy: 0.28, multiplier: 0.9 },
      { time: '12:50 PM', format: '3D', language: 'Hindi', screen: 'SCREEN 3', occupancy: 0.54, multiplier: 1.08 },
      { time: '04:05 PM', format: '2D', language: 'Tamil', screen: 'SCREEN 1', occupancy: 0.71, multiplier: 1.0 },
      { time: '07:30 PM', format: '4DX', language: 'English', screen: 'SCREEN 6', occupancy: 0.82, multiplier: 1.3 },
      { time: '10:15 PM', format: '2D', language: 'English', screen: 'SCREEN 2', occupancy: 0.48, multiplier: 1.0 }
    ]
  },
  {
    id: 'regal-star-cinemas',
    name: 'Regal Star Cinemas',
    area: 'Heritage Promenade',
    cities: ['Chennai', 'Bengaluru', 'Mumbai', 'Hyderabad', 'Delhi NCR', 'Pune'],
    distance: '5.8 km',
    rating: 4.5,
    screens: 6,
    amenities: ['4K Projection', 'Couple Loungers', 'Food Court', 'Free Wi-Fi'],
    cancellable: false,
    shows: [
      { time: '11:00 AM', format: '2D', language: 'Hindi', screen: 'HALL A', occupancy: 0.31, multiplier: 0.85 },
      { time: '02:20 PM', format: '2D', language: 'Tamil', screen: 'HALL B', occupancy: 0.57, multiplier: 0.9 },
      { time: '06:00 PM', format: '3D', language: 'English', screen: 'HALL A', occupancy: 0.74, multiplier: 1.05 },
      { time: '09:10 PM', format: '2D', language: 'Hindi', screen: 'HALL C', occupancy: 0.63, multiplier: 0.95 }
    ]
  },
  {
    id: 'velvet-screen-club',
    name: 'Velvet Screen Boutique',
    area: 'Parkview District',
    cities: ['Chennai', 'Bengaluru', 'Mumbai', 'Hyderabad', 'Delhi NCR', 'Pune'],
    distance: '7.2 km',
    rating: 4.9,
    screens: 4,
    amenities: ['Recliner Seats', 'Butler Service', 'Dolby Atmos', 'Valet Parking'],
    cancellable: true,
    shows: [
      { time: '12:15 PM', format: '2D', language: 'English', screen: 'LOUNGE 1', occupancy: 0.42, multiplier: 1.2 },
      { time: '03:45 PM', format: '2D', language: 'English', screen: 'LOUNGE 2', occupancy: 0.69, multiplier: 1.25 },
      { time: '07:05 PM', format: 'IMAX', language: 'English', screen: 'LOUNGE 1', occupancy: 0.91, multiplier: 1.4 },
      { time: '10:30 PM', format: '2D', language: 'Hindi', screen: 'LOUNGE 3', occupancy: 0.52, multiplier: 1.2 }
    ]
  }
];

export const SEAT_ROWS = [
  { row: 'A', tier: 'vip', tierLabel: 'VIP Recliner', basePrice: 480, layout: [1, 2, 3, 4, null, 5, 6, 7, 8, null, 9, 10] },
  { row: 'B', tier: 'vip', tierLabel: 'VIP Recliner', basePrice: 480, layout: [1, 2, 3, 4, null, 5, 6, 7, 8, null, 9, 10] },
  { row: 'C', tier: 'gold', tierLabel: 'Gold Prime', basePrice: 320, layout: [1, 2, 3, 4, 5, null, 6, 7, 8, 9, 10, null, 11, 12] },
  { row: 'D', tier: 'gold', tierLabel: 'Gold Prime', basePrice: 320, layout: [1, 2, 3, 4, 5, null, 6, 7, 8, 9, 10, null, 11, 12] },
  { row: 'E', tier: 'gold', tierLabel: 'Gold Prime', basePrice: 320, layout: [1, 2, 3, 4, 5, null, 6, 7, 8, 9, 10, null, 11, 12] },
  { row: 'F', tier: 'gold', tierLabel: 'Gold Prime', basePrice: 320, layout: [1, 2, 3, 4, 5, null, 6, 7, 8, 9, 10, null, 11, 12] },
  { row: 'G', tier: 'silver', tierLabel: 'Silver Classic', basePrice: 210, layout: [1, 2, 3, 4, 5, null, 6, 7, 8, 9, 10, null, 11, 12] },
  { row: 'H', tier: 'silver', tierLabel: 'Silver Classic', basePrice: 210, layout: [1, 2, 3, 4, 5, null, 6, 7, 8, 9, 10, null, 11, 12] }
];

export const SNACKS = [
  {
    id: 'classic-popcorn',
    name: 'Salted Butter Popcorn',
    category: 'Popcorn',
    description: 'Large tub of warm theater-style golden buttered popcorn',
    price: 260,
    tag: 'Bestseller',
    veg: true
  },
  {
    id: 'caramel-popcorn',
    name: 'Cheese & Caramel Duo',
    category: 'Popcorn',
    description: 'Half cheddar cheese, half slow-cooked caramel crunch',
    price: 310,
    tag: 'Fan Favorite',
    veg: true
  },
  {
    id: 'loaded-nachos',
    name: 'Loaded Jalapeño Nachos',
    category: 'Snacks',
    description: 'Crispy corn chips with warm nacho cheese & tangy salsa dip',
    price: 290,
    tag: 'Hot Snack',
    veg: true
  },
  {
    id: 'crispy-paneer-roll',
    name: 'Crispy Paneer Tikka Wrap',
    category: 'Snacks',
    description: 'Smoky grilled paneer folded with mint chutney & slaw',
    price: 240,
    tag: 'Freshly Made',
    veg: true
  },
  {
    id: 'cold-brew',
    name: 'Iced Classic Cold Coffee',
    category: 'Beverages',
    description: 'Chilled espresso blend topped with silky vanilla foam',
    price: 190,
    tag: 'Chilled',
    veg: true
  },
  {
    id: 'couple-combo',
    name: 'CineBook Couple Combo',
    category: 'Combos',
    description: '1 Jumbo Popcorn + 1 Nachos + 2 Large Soft Drinks (Save ₹180)',
    price: 690,
    tag: 'Best Value',
    veg: true
  }
];

export const OFFERS = [
  {
    code: 'FIRST100',
    title: 'Flat ₹100 Off First Booking',
    description: 'Valid on booking 2 or more movie tickets across all cinemas and show formats.',
    minAmount: 400,
    type: 'flat',
    value: 100,
    badge: 'New User',
    validTill: 'Valid till Jan 31, 2027'
  },
  {
    code: 'MOVIE20',
    title: '20% Off Tickets & Combos',
    description: 'Save 20% up to ₹250 on tickets and snack combos for weekend evening shows.',
    minAmount: 500,
    type: 'percent',
    value: 20,
    maxDiscount: 250,
    badge: 'Weekend Deal',
    validTill: 'Valid on Fri–Sun'
  },
  {
    code: 'IMAX150',
    title: '₹150 Off IMAX & 4DX Shows',
    description: 'Upgrade to a premium big-screen format and enjoy instant savings at checkout.',
    minAmount: 650,
    type: 'flat',
    value: 150,
    badge: 'Premium Format',
    validTill: 'Valid till Feb 15, 2027'
  },
  {
    code: 'SNACK50',
    title: '₹50 Off Cinema Snacks',
    description: 'Pair your movie with popcorn, nachos, or combos and save on every order.',
    minAmount: 250,
    type: 'flat',
    value: 50,
    badge: 'Food & Drinks',
    validTill: 'All Days'
  }
];
