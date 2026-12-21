// Simulated fictional campus dataset centered around Sri Eshwar College of Engineering, Coimbatore
// Coordinates: [10.8279, 77.0605] — All locations are simulated demo coordinates (no real device GPS accessed).

export const CAMPUSES = [
  { id: 'sece-coimbatore', name: 'Sri Eshwar College of Engineering, Coimbatore', short: 'Sri Eshwar (SECE)', center: [10.8279, 77.0605] },
  { id: 'sece-south', name: 'SECE Innovation & Hostel Block', short: 'SECE Hostels', center: [10.8266, 77.0618] },
  { id: 'kinathukadavu-hub', name: 'Kinathukadavu Food Hub', short: 'Kinathukadavu Hub', center: [10.8292, 77.0592] },
];

export const CAMPUS_LOCATIONS = [
  {
    id: 'loc-cafeteria',
    name: 'SECE Central Food Court',
    type: 'Cafeteria',
    coords: [10.8280, 77.0604],
    description: 'Main campus food court, filter coffee & evening snack hub.',
    popularFor: 'Peri-Peri Fries, Filter Coffee, Masala Maggi',
  },
  {
    id: 'loc-library',
    name: 'Central Knowledge Library',
    type: 'Library',
    coords: [10.8288, 77.0596],
    description: 'Late-night study zone with coffee & boba drop-off point.',
    popularFor: 'Cold Brew, Brown Sugar Boba, Croissants',
  },
  {
    id: 'loc-hostel-north',
    name: 'Boys Hostel Wing (H1–H4)',
    type: 'Hostel',
    coords: [10.8295, 77.0615],
    description: 'High late-night group order hotspot for pizzas & momos.',
    popularFor: 'Cheese Burst Pizza, Chilli Garlic Momos',
  },
  {
    id: 'loc-hostel-south',
    name: 'Girls Hostel Courtyard (H5–H8)',
    type: 'Hostel',
    coords: [10.8263, 77.0616],
    description: 'Terrace birthday parties & midnight burger drops.',
    popularFor: 'Double Smash Burgers, Waffle Sundaes',
  },
  {
    id: 'loc-sports',
    name: 'SECE Sports Arena & Ground',
    type: 'Sports Area',
    coords: [10.8268, 77.0588],
    description: 'Post-match protein bowls, smoothies & wraps.',
    popularFor: 'Chipotle Paneer Wrap, Protein Smoothie Bowl',
  },
  {
    id: 'loc-main-block',
    name: 'Academic Main Block & Quad',
    type: 'Main Block',
    coords: [10.8282, 77.0618],
    description: 'Club booths, department fests & noon meetup benches.',
    popularFor: 'Biryani Bowls, Samosa Platters',
  },
  {
    id: 'loc-food-street',
    name: 'Campus Food Street (Main Gate)',
    type: 'Food Outlet',
    coords: [10.8271, 77.0626],
    description: '10+ student-favourite kitchens & dessert bars.',
    popularFor: 'Korean Ramen, Loaded Nachos, Gelato',
  },
  {
    id: 'loc-meetup-pavilion',
    name: 'Sunset Meetup Pavilion',
    type: 'Meeting Point',
    coords: [10.8274, 77.0595],
    description: 'Official Cravely Food Circle meetup & tasting spot.',
    popularFor: 'Pizza Friday, Tasting Walks',
  },
];

export const HEATMAP_ZONES = [
  {
    id: 'heat-1',
    label: 'Boys Hostel Wing · High Late-Night Activity',
    coords: [10.8294, 77.0614],
    radius: 115,
    intensity: 'high',
    activeStudents: 84,
  },
  {
    id: 'heat-2',
    label: 'SECE Central Food Court · High Lunch & Chai Rush',
    coords: [10.8280, 77.0604],
    radius: 125,
    intensity: 'high',
    activeStudents: 96,
  },
  {
    id: 'heat-3',
    label: 'Food Street Main Gate · Moderate Evening Activity',
    coords: [10.8271, 77.0625],
    radius: 105,
    intensity: 'moderate',
    activeStudents: 52,
  },
  {
    id: 'heat-4',
    label: 'Main Block Quad · Moderate Club Activity',
    coords: [10.8282, 77.0617],
    radius: 95,
    intensity: 'moderate',
    activeStudents: 47,
  },
  {
    id: 'heat-5',
    label: 'Knowledge Library · Low Quiet Study Orders',
    coords: [10.8288, 77.0596],
    radius: 90,
    intensity: 'low',
    activeStudents: 23,
  },
  {
    id: 'heat-6',
    label: 'Sports Arena · Low Post-Workout Cravings',
    coords: [10.8268, 77.0588],
    radius: 85,
    intensity: 'low',
    activeStudents: 19,
  },
];

export const COMMUNITY_HOTSPOTS = [
  {
    id: 'hs-pizza',
    communityId: 'pizza-lovers',
    name: 'Pizza Lovers',
    coords: [10.8291, 77.0610],
    recentActivity: '18 students splitting sourdough pizzas at H3 Lounge',
  },
  {
    id: 'hs-spicy',
    communityId: 'spicy-lovers',
    name: 'Spicy Food Lovers',
    coords: [10.8273, 77.0622],
    recentActivity: 'Guntur Mirchi Biryani challenge live at Food Street',
  },
  {
    id: 'hs-budget',
    communityId: 'budget-foodies',
    name: 'Budget Foodies',
    coords: [10.8279, 77.0601],
    recentActivity: '₹99 Momo + Chai combo spotted at SECE Food Court',
  },
  {
    id: 'hs-latenight',
    communityId: 'late-night-cravings',
    name: 'Late Night Cravings',
    coords: [10.8286, 77.0598],
    recentActivity: 'Midnight Ramen & Boba group cart open near Library',
  },
  {
    id: 'hs-dessert',
    communityId: 'dessert-addicts',
    name: 'Dessert Addicts',
    coords: [10.8265, 77.0614],
    recentActivity: 'Belgian Waffle & Gelato tasting at Girls Hostel Courtyard',
  },
];
