export const FOOD_ITEMS = [
  {
    id: 'pizza-peri-paneer',
    name: 'Wood-Fired Peri-Peri Paneer Pizza',
    kitchen: 'Campus Oven & Crust (Demo)',
    category: 'Pizza',
    diet: 'veg',
    spiceLevel: 'spicy',
    basePrice: 249,
    rating: 4.8,
    prepTime: '22 min',
    trending: true,
    image:
      'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80',
    description:
      'Hand-tossed sourdough crust topped with charred peri-peri paneer, pickled jalapenos, and aged mozzarella.',
    customizationGroups: [
      {
        id: 'crust',
        label: 'Choose Crust',
        type: 'single',
        required: true,
        options: [
          { id: 'classic-hand', name: 'Classic Hand-Tossed', price: 0 },
          { id: 'thin-crispy', name: 'Thin & Crispy', price: 20 },
          { id: 'cheese-burst', name: 'Molten Cheese Burst', price: 65 },
        ],
      },
      {
        id: 'toppings',
        label: 'Extra Toppings',
        type: 'multi',
        required: false,
        options: [
          { id: 'extra-mozz', name: 'Double Mozzarella', price: 45 },
          { id: 'charred-corn', name: 'Sweet Roasted Corn', price: 30 },
          { id: 'jalapeno', name: 'Pickled Jalapenos', price: 25 },
          { id: 'olives', name: 'Black Kalamata Olives', price: 35 },
        ],
      },
      {
        id: 'dips',
        label: 'Dipping Sauces',
        type: 'multi',
        required: false,
        options: [
          { id: 'garlic-dip', name: 'Roasted Garlic Aioli', price: 25 },
          { id: 'chili-oil', name: 'Hot Honey Chilli Oil', price: 30 },
        ],
      },
    ],
  },
  {
    id: 'burger-hostel-smash',
    name: 'Double Smash Hostel Burger',
    kitchen: 'Hostel Smash Kitchen (Demo)',
    category: 'Burgers',
    diet: 'non-veg',
    spiceLevel: 'medium',
    basePrice: 199,
    rating: 4.7,
    prepTime: '18 min',
    trending: true,
    image:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80',
    description:
      'Crispy-edged smashed chicken patties, caramelized onions, melted cheddar, and house smoky chipotle sauce in a toasted brioche bun.',
    customizationGroups: [
      {
        id: 'bun',
        label: 'Bun Style',
        type: 'single',
        required: true,
        options: [
          { id: 'brioche', name: 'Toasted Brioche Bun', price: 0 },
          { id: 'sesame', name: 'Classic Sesame Bun', price: 0 },
          { id: 'lettuce-wrap', name: 'Low-Carb Lettuce Wrap', price: 15 },
        ],
      },
      {
        id: 'sauces',
        label: 'Signature Sauces',
        type: 'multi',
        required: false,
        options: [
          { id: 'chipotle', name: 'Extra Smoky Chipotle', price: 20 },
          { id: 'truffle-mayo', name: 'Truffle Pepper Mayo', price: 35 },
          { id: 'habanero', name: 'Fiery Habanero Glaze', price: 25 },
        ],
      },
      {
        id: 'addons',
        label: 'Burger Add-ons',
        type: 'multi',
        required: false,
        options: [
          { id: 'cheddar-slice', name: 'Extra Cheddar Slice', price: 30 },
          { id: 'fried-egg', name: 'Crispy Sunny-Side Egg', price: 35 },
          { id: 'fries-side', name: 'Peri-Peri Fries Side', price: 69 },
        ],
      },
    ],
  },
  {
    id: 'biryani-dum-bowl',
    name: 'Hyderabadi Dum Biryani Bowl',
    kitchen: 'Nawab Bowl House (Demo)',
    category: 'Bowls',
    diet: 'non-veg',
    spiceLevel: 'spicy',
    basePrice: 229,
    rating: 4.9,
    prepTime: '25 min',
    trending: true,
    image:
      'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=900&q=80',
    description:
      'Long-grain saffron basmati slow-cooked with spiced tender chicken, crispy birista onions, and fresh mint.',
    customizationGroups: [
      {
        id: 'portion',
        label: 'Bowl Size',
        type: 'single',
        required: true,
        options: [
          { id: 'regular', name: 'Regular Solo Bowl', price: 0 },
          { id: 'jumbo', name: 'Jumbo Hostel Bowl', price: 70 },
        ],
      },
      {
        id: 'spice',
        label: 'Spice Heat',
        type: 'single',
        required: true,
        options: [
          { id: 'mild', name: 'Balanced Mild', price: 0 },
          { id: 'nawab-spicy', name: 'Nawab Spicy', price: 0 },
          { id: 'extra-mirchi', name: 'Guntur Extra Mirchi', price: 15 },
        ],
      },
      {
        id: 'accompaniments',
        label: 'Accompaniments',
        type: 'multi',
        required: false,
        options: [
          { id: 'burhani-raita', name: 'Roasted Garlic Raita', price: 25 },
          { id: 'salan', name: 'Mirchi Ka Salan', price: 30 },
          { id: 'gulab-jamun', name: 'Warm Gulab Jamun (2 pcs)', price: 45 },
        ],
      },
    ],
  },
  {
    id: 'momos-chilli-garlic',
    name: 'Crispy Chilli Garlic Momos',
    kitchen: 'Midnight Momo & Ramen Bar (Demo)',
    category: 'Snacks',
    diet: 'veg',
    spiceLevel: 'spicy',
    basePrice: 139,
    rating: 4.7,
    prepTime: '16 min',
    trending: true,
    image:
      'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=900&q=80',
    description:
      '8 crispy pan-tossed veg dumplings glazed in wok-seared chilli garlic sauce with spring onions.',
    customizationGroups: [
      {
        id: 'style',
        label: 'Cooking Style',
        type: 'single',
        required: true,
        options: [
          { id: 'steamed', name: 'Classic Steamed', price: 0 },
          { id: 'kurkure', name: 'Crunchy Kurkure', price: 30 },
          { id: 'tandoori', name: 'Smoky Tandoori Masala', price: 40 },
        ],
      },
      {
        id: 'chutney',
        label: 'Chutneys & Drizzles',
        type: 'multi',
        required: false,
        options: [
          { id: 'schezwan', name: 'Extra Schezwan Dip', price: 15 },
          { id: 'mint-mayo', name: 'Creamy Mint Mayo', price: 20 },
          { id: 'chilli-crisp', name: 'House Chilli Crisp', price: 25 },
        ],
      },
    ],
  },
  {
    id: 'wrap-chipotle-paneer',
    name: 'Loaded Chipotle Paneer Wrap',
    kitchen: 'Hostel Smash Kitchen (Demo)',
    category: 'Wraps',
    diet: 'veg',
    spiceLevel: 'medium',
    basePrice: 159,
    rating: 4.6,
    prepTime: '15 min',
    trending: false,
    image:
      'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=900&q=80',
    description:
      'Char-grilled paneer cubes, crunchy slaw, Mexican rice, and creamy chipotle dressing in a warm tortilla.',
    customizationGroups: [
      {
        id: 'tortilla',
        label: 'Tortilla Base',
        type: 'single',
        required: true,
        options: [
          { id: 'classic-flour', name: 'Warm Flour Tortilla', price: 0 },
          { id: 'whole-wheat', name: 'Multigrain Roti Wrap', price: 15 },
        ],
      },
      {
        id: 'fillings',
        label: 'Extra Fillings',
        type: 'multi',
        required: false,
        options: [
          { id: 'guac', name: 'Fresh Guacamole Scoop', price: 45 },
          { id: 'extra-paneer', name: 'Extra Grilled Paneer', price: 40 },
          { id: 'cheese-pull', name: 'Melted Cheese Pull', price: 30 },
        ],
      },
    ],
  },
  {
    id: 'ramen-gochujang-bowl',
    name: 'Korean Gochujang Ramen Bowl',
    kitchen: 'Midnight Momo & Ramen Bar (Demo)',
    category: 'Bowls',
    diet: 'veg',
    spiceLevel: 'spicy',
    basePrice: 219,
    rating: 4.8,
    prepTime: '20 min',
    trending: false,
    image:
      'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=900&q=80',
    description:
      'Springy ramen noodles in rich fermented gochujang broth with shiitake mushrooms, bok choy, and toasted sesame.',
    customizationGroups: [
      {
        id: 'broth',
        label: 'Broth Richness',
        type: 'single',
        required: true,
        options: [
          { id: 'spicy-miso', name: 'Spicy Gochujang Miso', price: 0 },
          { id: 'creamy-garlic', name: 'Creamy Garlic Sesame', price: 25 },
        ],
      },
      {
        id: 'ramen-addons',
        label: 'Bowl Toppings',
        type: 'multi',
        required: false,
        options: [
          { id: 'nori', name: 'Crisp Roasted Nori (2 sheets)', price: 20 },
          { id: 'tofu', name: 'Crispy Silken Tofu', price: 40 },
          { id: 'extra-noodles', name: 'Extra Noodle Cake', price: 45 },
        ],
      },
    ],
  },
  {
    id: 'boba-brown-sugar',
    name: 'Brown Sugar Boba & Cold Brew',
    kitchen: 'Campus Brew Lab (Demo)',
    category: 'Drinks',
    diet: 'veg',
    spiceLevel: 'mild',
    basePrice: 149,
    rating: 4.7,
    prepTime: '12 min',
    trending: false,
    image:
      'https://images.unsplash.com/photo-1558857563-b371033873b8?auto=format&fit=crop&w=900&q=80',
    description:
      'Slow-simmered brown sugar tapioca pearls swirled with velvety oat or dairy milk and cold brew espresso.',
    customizationGroups: [
      {
        id: 'milk',
        label: 'Milk Base',
        type: 'single',
        required: true,
        options: [
          { id: 'dairy', name: 'Fresh Whole Milk', price: 0 },
          { id: 'oat', name: 'Barista Oat Milk', price: 35 },
          { id: 'almond', name: 'Roasted Almond Milk', price: 30 },
        ],
      },
      {
        id: 'boba-extras',
        label: 'Drink Add-ons',
        type: 'multi',
        required: false,
        options: [
          { id: 'extra-boba', name: 'Double Tapioca Pearls', price: 30 },
          { id: 'espresso-shot', name: 'Extra Espresso Shot', price: 35 },
          { id: 'cheese-foam', name: 'Salted Cream Cheese Foam', price: 40 },
        ],
      },
    ],
  },
  {
    id: 'waffle-choco-sundae',
    name: 'Double Chocochip Waffle Sundae',
    kitchen: 'Campus Brew Lab (Demo)',
    category: 'Desserts',
    diet: 'veg',
    spiceLevel: 'mild',
    basePrice: 169,
    rating: 4.9,
    prepTime: '14 min',
    trending: false,
    image:
      'https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=900&q=80',
    description:
      'Warm Belgian dark-chocolate waffle crowned with vanilla bean gelato, roasted hazelnuts, and Belgian fudge.',
    customizationGroups: [
      {
        id: 'scoop',
        label: 'Gelato Scoop',
        type: 'single',
        required: true,
        options: [
          { id: 'vanilla', name: 'Madagascar Vanilla Bean', price: 0 },
          { id: 'belgian-choco', name: 'Dark Belgian Chocolate', price: 20 },
          { id: 'salted-caramel', name: 'Salted Caramel Swirl', price: 25 },
        ],
      },
      {
        id: 'toppings',
        label: 'Sweet Toppings',
        type: 'multi',
        required: false,
        options: [
          { id: 'hazelnuts', name: 'Toasted Hazelnuts', price: 25 },
          { id: 'strawberries', name: 'Fresh Sliced Strawberries', price: 35 },
          { id: 'nutella', name: 'Warm Nutella Drizzle', price: 30 },
        ],
      },
    ],
  },
];

export const INITIAL_COMMUNITIES = [
  {
    id: 'spicy-lovers',
    name: 'Spicy Food Lovers',
    tagline: 'If it does not make you reach for lassi, is it even spicy?',
    category: 'Spice & Heat',
    description:
      'For students who order extra Guntur chilli, habanero wings, and fiery ramen at 1 AM.',
    memberCount: 342,
    isJoined: true,
    bannerImage:
      'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=80',
    posts: [
      {
        id: 'post-1',
        author: 'Rohan K. · Hostel 4',
        dish: 'Korean Gochujang Ramen Bowl + Chilli Crisp',
        comment:
          'Adding extra chilli crisp to the Gochujang broth is undefeated after evening labs.',
        rating: 5,
        timestamp: '2h ago',
      },
      {
        id: 'post-2',
        author: 'Meera S. · CSE 3rd Yr',
        dish: 'Hyderabadi Dum Biryani (Guntur Extra Mirchi)',
        comment: 'Pro tip: pair with Roasted Garlic Raita so you survive the last few bites!',
        rating: 5,
        timestamp: 'Yesterday',
      },
    ],
  },
  {
    id: 'pizza-addicts',
    name: 'Pizza Addicts',
    tagline: 'Cheese pulls, sourdough crusts & hostel wing slice wars.',
    category: 'Comfort Food',
    description:
      'Sharing the best custom crust + dip combos and organizing Friday night pizza splits.',
    memberCount: 518,
    isJoined: true,
    bannerImage:
      'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=80',
    posts: [
      {
        id: 'post-3',
        author: 'Kabir M. · Design Dept',
        dish: 'Wood-Fired Peri-Peri Paneer (Thin Crust + Hot Honey)',
        comment: 'Hot honey chilli oil dip on the crust edges makes it taste gourmet.',
        rating: 5,
        timestamp: '4h ago',
      },
    ],
  },
  {
    id: 'budget-foodies',
    name: 'Budget Foodies',
    tagline: 'Maximum flavour under ₹180 before stipend day.',
    category: 'Budget Hacks',
    description:
      'Curated combos, student discount codes, and smart group splits that keep everyone full on a budget.',
    memberCount: 689,
    isJoined: false,
    bannerImage:
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80',
    posts: [
      {
        id: 'post-4',
        author: 'Ananya V. · Economics',
        dish: 'Crispy Chilli Garlic Momos + CAMPUS50',
        comment: 'Grab 2 plates with a friend and apply CAMPUS50 — under ₹120 each!',
        rating: 5,
        timestamp: '6h ago',
      },
    ],
  },
  {
    id: 'late-night-cravings',
    name: 'Late Night Cravings',
    tagline: 'Post-midnight study fuel, waffles, boba & smash burgers.',
    category: 'Late Night',
    description:
      'Active from 11 PM to 3 AM during exam weeks and project sprints. Instant hostel gate group orders.',
    memberCount: 475,
    isJoined: false,
    bannerImage:
      'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=900&q=80',
    posts: [
      {
        id: 'post-5',
        author: 'Dev P. · Robotics Club',
        dish: 'Double Smash Hostel Burger + Brown Sugar Boba',
        comment: 'Lab submission at 2 AM? This combo brings the whole team back to life.',
        rating: 4,
        timestamp: '1d ago',
      },
    ],
  },
];

export const INITIAL_EVENTS = [
  {
    id: 'evt-1',
    title: "Aarav's 21st Birthday Terrace Dinner",
    eventType: 'Birthday Party',
    date: '2026-12-26',
    location: 'Hostel 4 Rooftop Lounge',
    guestCount: 12,
    budgetPerPerson: 260,
    guests: [
      { id: 'g-1', name: 'Aarav', diet: 'non-veg', spice: 'spicy', note: 'Loves Biryani & Burgers' },
      { id: 'g-2', name: 'Neha', diet: 'veg', spice: 'medium', note: 'Cheese burst pizza fan' },
      { id: 'g-3', name: 'Siddharth', diet: 'veg', spice: 'spicy', note: 'Extra jalapenos' },
      { id: 'g-4', name: 'Tara', diet: 'non-veg', spice: 'mild', note: 'Waffle dessert!' },
    ],
  },
  {
    id: 'evt-2',
    title: 'Tech Club Post-Hackathon Feast',
    eventType: 'Club Meetup',
    date: '2026-12-28',
    location: 'Innovation Hub Atrium',
    guestCount: 20,
    budgetPerPerson: 220,
    guests: [
      { id: 'g-5', name: 'Vikram', diet: 'veg', spice: 'medium', note: 'Wraps & Boba' },
      { id: 'g-6', name: 'Riya', diet: 'non-veg', spice: 'spicy', note: 'Smash burgers' },
    ],
  },
  {
    id: 'evt-3',
    title: 'Wing B End-Sem Hostel Gathering',
    eventType: 'Hostel Gathering',
    date: '2026-12-30',
    location: 'Wing B Common Room',
    guestCount: 8,
    budgetPerPerson: 190,
    guests: [
      { id: 'g-7', name: 'Karan', diet: 'veg', spice: 'spicy', note: 'Momos & Ramen' },
    ],
  },
];

export const CELEBRATION_PACKAGES = [
  {
    id: 'pkg-hostel-bash',
    name: 'Hostel Night-Out Box',
    minGuests: 6,
    maxGuests: 14,
    pricePerPerson: 185,
    tags: ['Budget Friendly', 'Veg + Non-Veg Mix'],
    description:
      'Assorted Wood-Fired Pizzas, Crispy Chilli Garlic Momos, and Brown Sugar Boba pitchers.',
    includedItems: [
      { foodId: 'pizza-peri-paneer', qty: 3 },
      { foodId: 'momos-chilli-garlic', qty: 4 },
      { foodId: 'boba-brown-sugar', qty: 4 },
    ],
  },
  {
    id: 'pkg-birthday-feast',
    name: 'Birthday Terrace Feast',
    minGuests: 8,
    maxGuests: 24,
    pricePerPerson: 245,
    tags: ['Most Popular', 'Includes Dessert'],
    description:
      'Double Smash Burgers, Peri-Peri Paneer Pizzas, Hyderabadi Biryani Bowls & Waffle Sundaes.',
    includedItems: [
      { foodId: 'pizza-peri-paneer', qty: 3 },
      { foodId: 'burger-hostel-smash', qty: 4 },
      { foodId: 'biryani-dum-bowl', qty: 3 },
      { foodId: 'waffle-choco-sundae', qty: 3 },
    ],
  },
  {
    id: 'pkg-hackathon-fuel',
    name: 'Club & Department Fuel Pack',
    minGuests: 10,
    maxGuests: 40,
    pricePerPerson: 205,
    tags: ['Easy to Share', 'Zero Mess'],
    description:
      'Loaded Chipotle Paneer Wraps, Crispy Momos, and Cold Brew Boba — built for meetups & clubs.',
    includedItems: [
      { foodId: 'wrap-chipotle-paneer', qty: 6 },
      { foodId: 'momos-chilli-garlic', qty: 5 },
      { foodId: 'boba-brown-sugar', qty: 6 },
    ],
  },
];

export const DEMO_OFFERS = [
  {
    id: 'off-1',
    code: 'CAMPUS50',
    title: 'Flat ₹50 Off Student Solo Orders',
    badge: 'Student Exclusive · Demo',
    description: 'Valid on any customized Taste Studio order above ₹249.',
    discountType: 'flat',
    discountValue: 50,
    minOrder: 249,
    requiresGroupOrder: false,
    accent: 'from-orange-500 to-amber-500',
  },
  {
    id: 'off-2',
    code: 'CIRCLE20',
    title: '20% Off Food Circle Drops',
    badge: 'Community Reward · Demo',
    description: 'Save up to ₹140 when ordering from a Food Circle recommendation (min ₹399).',
    discountType: 'percent',
    discountValue: 20,
    maxDiscount: 140,
    minOrder: 399,
    requiresGroupOrder: false,
    accent: 'from-rose-500 to-orange-500',
  },
  {
    id: 'off-3',
    code: 'GROUP25',
    title: '25% Off Group & Celebration Orders',
    badge: 'Group Order · Demo',
    description: 'Up to ₹300 off on group orders or Smart Food Planner carts above ₹699.',
    discountType: 'percent',
    discountValue: 25,
    maxDiscount: 300,
    minOrder: 699,
    requiresGroupOrder: true,
    accent: 'from-amber-500 to-orange-600',
  },
  {
    id: 'off-4',
    code: 'MIDNIGHT40',
    title: 'Flat ₹40 Off Late Night Cravings',
    badge: 'Late Night · Demo',
    description: 'Instant ₹40 off on momos, burgers, ramen, or waffles above ₹199.',
    discountType: 'flat',
    discountValue: 40,
    minOrder: 199,
    requiresGroupOrder: false,
    accent: 'from-stone-800 to-orange-700',
  },
];

export const INITIAL_ORDERS = [
  {
    id: 'CRV-8492',
    createdAt: '2026-12-19 22:15',
    orderType: 'Group Order · Pizza Addicts',
    status: 'Delivered (Demo)',
    couponCode: 'CIRCLE20',
    subtotal: 647,
    discount: 129,
    total: 518,
    items: [
      {
        name: 'Wood-Fired Peri-Peri Paneer Pizza',
        qty: 2,
        unitPrice: 249,
        summary: 'Classic Hand-Tossed, Double Mozzarella',
      },
      {
        name: 'Brown Sugar Boba & Cold Brew',
        qty: 1,
        unitPrice: 149,
        summary: 'Fresh Whole Milk',
      },
    ],
  },
  {
    id: 'CRV-8410',
    createdAt: '2026-12-16 19:40',
    orderType: 'Solo Order',
    status: 'Delivered (Demo)',
    couponCode: 'CAMPUS50',
    subtotal: 269,
    discount: 50,
    total: 219,
    items: [
      {
        name: 'Korean Gochujang Ramen Bowl',
        qty: 1,
        unitPrice: 269,
        summary: 'Spicy Gochujang Miso, Extra Noodle Cake',
      },
    ],
  },
];

export const INITIAL_PROFILE = {
  fullName: 'Aanya Sharma',
  campus: 'National Tech Campus',
  hostel: 'Hostel 4 · Wing B',
  year: '3rd Year · Computer Science',
  dietPreference: 'veg',
  spicePreference: 'spicy',
  favoriteCuisines: ['Pizza', 'Korean Ramen', 'Momos', 'Boba'],
};
