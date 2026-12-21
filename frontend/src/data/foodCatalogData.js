export const RESTAURANTS = [
  {
    id: 'rest-1',
    name: 'Campus Oven & Crust',
    cuisine: 'Wood-Fired Pizza, Garlic Bread',
    rating: 4.8,
    deliveryEstimate: '20–25 mins',
    budgetTag: '₹180–₹320',
    popular: true,
    banner: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'rest-2',
    name: 'Hostel Smash Kitchen',
    cuisine: 'Smash Burgers, Wraps, Fries',
    rating: 4.7,
    deliveryEstimate: '18–22 mins',
    budgetTag: '₹130–₹240',
    popular: true,
    banner: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'rest-3',
    name: 'Nawab Bowl House',
    cuisine: 'Hyderabadi Biryani, Kebabs',
    rating: 4.9,
    deliveryEstimate: '24–30 mins',
    budgetTag: '₹170–₹280',
    popular: true,
    banner: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'rest-4',
    name: 'Midnight Momo & Ramen Bar',
    cuisine: 'Momos, Korean Ramen, Bao',
    rating: 4.8,
    deliveryEstimate: '16–22 mins',
    budgetTag: '₹110–₹240',
    popular: true,
    banner: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'rest-5',
    name: 'Campus Brew Lab',
    cuisine: 'Boba, Cold Brew, Waffles',
    rating: 4.7,
    deliveryEstimate: '12–18 mins',
    budgetTag: '₹120–₹210',
    popular: false,
    banner: 'https://images.unsplash.com/photo-1558857563-b371033873b8?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'rest-6',
    name: 'Central Chai & Chaat Co.',
    cuisine: 'Adrak Chai, Samosa, Street Bites',
    rating: 4.6,
    deliveryEstimate: '10–15 mins',
    budgetTag: '₹45–₹120',
    popular: false,
    banner: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'rest-7',
    name: 'Green Bowl Collective',
    cuisine: 'Protein Bowls, Salads, Wraps',
    rating: 4.6,
    deliveryEstimate: '18–24 mins',
    budgetTag: '₹150–₹230',
    popular: false,
    banner: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'rest-8',
    name: 'Flame & Wing Shack',
    cuisine: 'Habanero Wings, Loaded Fries',
    rating: 4.5,
    deliveryEstimate: '20–26 mins',
    budgetTag: '₹150–₹260',
    popular: false,
    banner: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'rest-9',
    name: 'Tokyo Street Pop-Up',
    cuisine: 'Sushi Rolls, Dim Sum, Iced Matcha',
    rating: 4.7,
    deliveryEstimate: '22–28 mins',
    budgetTag: '₹180–₹290',
    popular: false,
    banner: 'https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'rest-10',
    name: 'Sugar & Gelato Atelier',
    cuisine: 'Belgian Waffles, Gelato, Brownies',
    rating: 4.9,
    deliveryEstimate: '15–20 mins',
    budgetTag: '₹120–₹220',
    popular: true,
    banner: 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=900&q=80',
  },
];

export const FOOD_ITEMS = [
  // Campus Oven & Crust (3)
  { id: 'f-1', restaurantId: 'rest-1', name: 'Wood-Fired Peri-Peri Paneer Pizza', category: 'Pizza', diet: 'veg', spiceLevel: 'spicy', price: 249, rating: 4.8, trending: true, budgetFriendly: false, image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=700&q=80' },
  { id: 'f-2', restaurantId: 'rest-1', name: 'Classic Margherita Sourdough', category: 'Pizza', diet: 'veg', spiceLevel: 'mild', price: 199, rating: 4.7, trending: false, budgetFriendly: true, image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=700&q=80' },
  { id: 'f-3', restaurantId: 'rest-1', name: 'Truffle Mushroom & Roasted Garlic Pizza', category: 'Pizza', diet: 'veg', spiceLevel: 'mild', price: 279, rating: 4.9, trending: false, budgetFriendly: false, image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=700&q=80' },

  // Hostel Smash Kitchen (3)
  { id: 'f-4', restaurantId: 'rest-2', name: 'Double Smash Hostel Burger', category: 'Burgers', diet: 'non-veg', spiceLevel: 'medium', price: 199, rating: 4.8, trending: true, budgetFriendly: false, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=80' },
  { id: 'f-5', restaurantId: 'rest-2', name: 'Crispy Aloo & Cheddar Burger', category: 'Burgers', diet: 'veg', spiceLevel: 'medium', price: 129, rating: 4.5, trending: false, budgetFriendly: true, image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=700&q=80' },
  { id: 'f-6', restaurantId: 'rest-2', name: 'Loaded Chipotle Paneer Wrap', category: 'Wraps', diet: 'veg', spiceLevel: 'medium', price: 149, rating: 4.6, trending: false, budgetFriendly: true, image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=700&q=80' },

  // Nawab Bowl House & Kongu Kitchen (5)
  { id: 'f-7', restaurantId: 'rest-3', name: 'Kongu-Style Chicken Biriyani', category: 'Biriyani', diet: 'non-veg', spiceLevel: 'spicy', price: 219, rating: 4.9, trending: true, budgetFriendly: false, image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=700&q=80' },
  { id: 'f-8', restaurantId: 'rest-3', name: 'Ghee Roast Dosa & Sambar', category: 'South Indian', diet: 'veg', spiceLevel: 'medium', price: 99, rating: 4.8, trending: true, budgetFriendly: true, image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=700&q=80' },
  { id: 'f-9', restaurantId: 'rest-3', name: 'Madurai Kothu Parotta', category: 'South Indian', diet: 'non-veg', spiceLevel: 'spicy', price: 149, rating: 4.7, trending: true, budgetFriendly: true, image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=700&q=80' },
  { id: 'f-31', restaurantId: 'rest-3', name: 'Kongu Meals Thali', category: 'South Indian', diet: 'veg', spiceLevel: 'medium', price: 139, rating: 4.8, trending: false, budgetFriendly: true, image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=700&q=80' },
  { id: 'f-32', restaurantId: 'rest-6', name: 'South Indian Tiffin Combo', category: 'South Indian', diet: 'veg', spiceLevel: 'mild', price: 89, rating: 4.7, trending: false, budgetFriendly: true, image: 'https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=700&q=80' },

  // Midnight Momo & Ramen Bar (3)
  { id: 'f-10', restaurantId: 'rest-4', name: 'Crispy Chilli Garlic Momos (8 pcs)', category: 'Chinese', diet: 'veg', spiceLevel: 'spicy', price: 139, rating: 4.8, trending: true, budgetFriendly: true, image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=700&q=80' },
  { id: 'f-11', restaurantId: 'rest-4', name: 'Schezwan Veg Hakka Noodles', category: 'Chinese', diet: 'veg', spiceLevel: 'spicy', price: 159, rating: 4.7, trending: true, budgetFriendly: true, image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=700&q=80' },
  { id: 'f-12', restaurantId: 'rest-4', name: 'Steamed Chicken Schezwan Momos', category: 'Chinese', diet: 'non-veg', spiceLevel: 'spicy', price: 149, rating: 4.7, trending: false, budgetFriendly: true, image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=700&q=80' },

  // Campus Brew Lab (4)
  { id: 'f-13', restaurantId: 'rest-5', name: 'Coimbatore Filter Coffee', category: 'Beverages', diet: 'veg', spiceLevel: 'mild', price: 45, rating: 4.9, trending: true, budgetFriendly: true, image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=700&q=80' },
  { id: 'f-14', restaurantId: 'rest-5', name: 'Brown Sugar Boba & Cold Brew', category: 'Beverages', diet: 'veg', spiceLevel: 'mild', price: 149, rating: 4.8, trending: true, budgetFriendly: true, image: 'https://images.unsplash.com/photo-1558857563-b371033873b8?auto=format&fit=crop&w=700&q=80' },
  { id: 'f-33', restaurantId: 'rest-5', name: 'Fresh Watermelon & Mint Juice', category: 'Beverages', diet: 'veg', spiceLevel: 'mild', price: 75, rating: 4.7, trending: false, budgetFriendly: true, image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=700&q=80' },
  { id: 'f-15', restaurantId: 'rest-5', name: 'Avocado Sourdough Toast', category: 'Snacks', diet: 'veg', spiceLevel: 'mild', price: 179, rating: 4.7, trending: false, budgetFriendly: false, image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=700&q=80' },

  // Central Chai & Chaat Co. (3)
  { id: 'f-16', restaurantId: 'rest-6', name: 'Kulhad Adrak Chai + 2 Samosas', category: 'Snacks', diet: 'veg', spiceLevel: 'medium', price: 69, rating: 4.8, trending: false, budgetFriendly: true, image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=700&q=80' },
  { id: 'f-17', restaurantId: 'rest-6', name: 'Hostel Special Masala Maggi', category: 'Snacks', diet: 'veg', spiceLevel: 'medium', price: 59, rating: 4.6, trending: false, budgetFriendly: true, image: 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&w=700&q=80' },
  { id: 'f-18', restaurantId: 'rest-6', name: 'Crispy Papdi Chaat Bowl', category: 'Snacks', diet: 'veg', spiceLevel: 'medium', price: 89, rating: 4.5, trending: false, budgetFriendly: true, image: 'https://images.unsplash.com/photo-1567337710282-00832b415979?auto=format&fit=crop&w=700&q=80' },

  // Green Bowl Collective (3)
  { id: 'f-19', restaurantId: 'rest-7', name: 'Mediterranean Quinoa Paneer Bowl', category: 'Bowls', diet: 'veg', spiceLevel: 'mild', price: 189, rating: 4.7, trending: false, budgetFriendly: false, image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=700&q=80' },
  { id: 'f-20', restaurantId: 'rest-7', name: 'Grilled Herb Chicken Salad Bowl', category: 'Bowls', diet: 'non-veg', spiceLevel: 'mild', price: 209, rating: 4.6, trending: false, budgetFriendly: false, image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=700&q=80' },
  { id: 'f-21', restaurantId: 'rest-7', name: 'Falafel Hummus Pita Pocket', category: 'Wraps', diet: 'veg', spiceLevel: 'mild', price: 145, rating: 4.5, trending: false, budgetFriendly: true, image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=700&q=80' },

  // Flame & Wing Shack (3)
  { id: 'f-22', restaurantId: 'rest-8', name: 'Fiery Habanero Chicken Wings (6 pcs)', category: 'Snacks', diet: 'non-veg', spiceLevel: 'spicy', price: 219, rating: 4.7, trending: true, budgetFriendly: false, image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=700&q=80' },
  { id: 'f-23', restaurantId: 'rest-8', name: 'Peri-Peri Loaded Cheese Fries', category: 'Snacks', diet: 'veg', spiceLevel: 'spicy', price: 129, rating: 4.6, trending: false, budgetFriendly: true, image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=700&q=80' },
  { id: 'f-24', restaurantId: 'rest-8', name: 'Nashville Hot Chicken Burger', category: 'Burgers', diet: 'non-veg', spiceLevel: 'spicy', price: 209, rating: 4.8, trending: false, budgetFriendly: false, image: 'https://images.unsplash.com/photo-1610440042657-612c34d95e9f?auto=format&fit=crop&w=700&q=80' },

  // Tokyo Street Pop-Up (3)
  { id: 'f-25', restaurantId: 'rest-9', name: 'Spicy Avocado Tempura Sushi (8 pcs)', category: 'Ramen', diet: 'veg', spiceLevel: 'medium', price: 239, rating: 4.7, trending: false, budgetFriendly: false, image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=700&q=80' },
  { id: 'f-26', restaurantId: 'rest-9', name: 'Crispy Paneer Teriyaki Bao (2 pcs)', category: 'Snacks', diet: 'veg', spiceLevel: 'mild', price: 159, rating: 4.6, trending: false, budgetFriendly: true, image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=700&q=80' },
  { id: 'f-27', restaurantId: 'rest-9', name: 'Chicken Katsu Curry Rice Bowl', category: 'Bowls', diet: 'non-veg', spiceLevel: 'medium', price: 249, rating: 4.8, trending: false, budgetFriendly: false, image: 'https://images.unsplash.com/photo-1546069901-d5bfd2cbfb1f?auto=format&fit=crop&w=700&q=80' },

  // Sugar & Gelato Atelier (3)
  { id: 'f-28', restaurantId: 'rest-10', name: 'Double Chocochip Waffle Sundae', category: 'Desserts', diet: 'veg', spiceLevel: 'mild', price: 169, rating: 4.9, trending: true, budgetFriendly: false, image: 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=700&q=80' },
  { id: 'f-29', restaurantId: 'rest-10', name: 'Warm Fudge Brownie & Vanilla Gelato', category: 'Desserts', diet: 'veg', spiceLevel: 'mild', price: 139, rating: 4.8, trending: false, budgetFriendly: true, image: 'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?auto=format&fit=crop&w=700&q=80' },
  { id: 'f-30', restaurantId: 'rest-10', name: 'Salted Caramel Churros Dip Box', category: 'Desserts', diet: 'veg', spiceLevel: 'mild', price: 149, rating: 4.7, trending: false, budgetFriendly: true, image: 'https://images.unsplash.com/photo-1624371414361-e670edf4898d?auto=format&fit=crop&w=700&q=80' },
];

export const CUSTOMIZATION_OPTIONS = {
  cheese: [
    { id: 'c-none', name: 'Standard Cheese', price: 0 },
    { id: 'c-extra', name: 'Extra Mozzarella / Cheddar', price: 40 },
    { id: 'c-burst', name: 'Molten Cheese Pull', price: 65 },
  ],
  toppings: [
    { id: 't-jalapeno', name: 'Pickled Jalapenos', price: 25 },
    { id: 't-corn', name: 'Charred Sweet Corn', price: 25 },
    { id: 't-olives', name: 'Kalamata Olives', price: 30 },
    { id: 't-paneer', name: 'Extra Grilled Paneer / Protein', price: 45 },
  ],
  sauces: [
    { id: 's-garlic', name: 'Roasted Garlic Aioli', price: 20 },
    { id: 's-hot-honey', name: 'Hot Honey Chilli Oil', price: 25 },
    { id: 's-chipotle', name: 'Smoky Chipotle Dip', price: 20 },
  ],
  spiceLevels: ['Mild', 'Medium', 'Extra Spicy', 'Guntur Fiery'],
  addons: [
    { id: 'a-fries', name: 'Peri-Peri Fries Side', price: 69 },
    { id: 'a-boba', name: 'Mini Cold Brew / Iced Tea', price: 79 },
    { id: 'a-brownie', name: 'Mini Fudge Brownie Bite', price: 59 },
  ],
};

export const OFFERS = [
  { id: 'off-1', code: 'CRAVELY100', title: 'Flat ₹100 Off First Campus Order', category: 'First Order', discountType: 'flat', value: 100, minOrder: 299, expiry: '31 Dec 2026', condition: 'Valid for first demo cart above ₹299.' },
  { id: 'off-2', code: 'PIZZA20', title: '20% Off Pizza Lovers Circle Drops', category: 'Community Exclusive', discountType: 'percent', value: 20, maxDiscount: 140, minOrder: 349, expiry: '15 Jan 2027', condition: 'Up to ₹140 off on Pizza orders ₹349+.' },
  { id: 'off-3', code: 'GROUP25', title: '25% Off Hostel Group Orders', category: 'Group Order', discountType: 'percent', value: 25, maxDiscount: 300, minOrder: 699, expiry: '31 Jan 2027', condition: 'Valid on Group Orders & Planner carts ₹699+.' },
  { id: 'off-4', code: 'BDAYBASH', title: 'Flat ₹200 Off Campus Birthdays', category: 'Birthday Offer', discountType: 'flat', value: 200, minOrder: 899, expiry: '28 Feb 2027', condition: 'Valid on celebration orders above ₹899.' },
  { id: 'off-5', code: 'MEETUP15', title: '15% Off CraveMap Meetup Orders', category: 'Meetup Reward', discountType: 'percent', value: 15, maxDiscount: 120, minOrder: 299, expiry: '20 Jan 2027', condition: 'Unlocked when attending a campus meetup.' },
  { id: 'off-6', code: 'MIDNIGHT40', title: 'Flat ₹40 Off 11 PM – 3 AM Cravings', category: 'Community Exclusive', discountType: 'flat', value: 40, minOrder: 199, expiry: '31 Jan 2027', condition: 'For Late Night Cravings orders ₹199+.' },
  { id: 'off-7', code: 'SPICY50', title: '₹50 Off Spicy Food Lovers Picks', category: 'Community Exclusive', discountType: 'flat', value: 50, minOrder: 249, expiry: '10 Jan 2027', condition: 'Valid on orders above ₹249.' },
  { id: 'off-8', code: 'OVEN75', title: '₹75 Off at Campus Oven & Crust', category: 'Restaurant Sponsored', discountType: 'flat', value: 75, minOrder: 399, expiry: '18 Jan 2027', condition: 'Sponsored demo offer on ₹399+ carts.' },
  { id: 'off-9', code: 'SMASH60', title: '₹60 Off at Hostel Smash Kitchen', category: 'Restaurant Sponsored', discountType: 'flat', value: 60, minOrder: 299, expiry: '22 Jan 2027', condition: 'Sponsored demo offer on burgers & wraps.' },
  { id: 'off-10', code: 'BUDGET30', title: 'Flat ₹30 Off Student Budget Picks', category: 'Community Exclusive', discountType: 'flat', value: 30, minOrder: 149, expiry: '31 Jan 2027', condition: 'Valid on orders above ₹149.' },
  { id: 'off-11', code: 'WAFFLE50', title: '₹50 Off Sugar & Gelato Atelier', category: 'Restaurant Sponsored', discountType: 'flat', value: 50, minOrder: 249, expiry: '25 Jan 2027', condition: 'Sweet cravings demo deal above ₹249.' },
  { id: 'off-12', code: 'DEPTFEAST', title: '20% Off Department Celebrations', category: 'Group Order', discountType: 'percent', value: 20, maxDiscount: 350, minOrder: 999, expiry: '15 Feb 2027', condition: 'Up to ₹350 off large celebration carts.' },
];
