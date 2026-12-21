-- ============================================================
-- CRAVELY — IDEMPOTENT SEED DATA
-- Preserves existing frontend IDs & relationships.
-- Safe to re-run (uses ON CONFLICT DO NOTHING).
-- ============================================================

-- 1. COMMUNITIES (12)
insert into public.communities (id, name, slug, tagline, category, description, cover_image_url, is_public) values
  ('pizza-lovers', 'Pizza Lovers', 'pizza-lovers', 'Sourdough crusts, molten cheese pulls & Friday hostel slice splits.', 'Comfort Food', 'Sourdough crusts, molten cheese pulls, and Friday night hostel slice splits.', 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80', true),
  ('burger-gang', 'Burger Gang', 'burger-gang', 'Crispy-edged smash patties & loaded fries runs.', 'Comfort Food', 'Crispy-edged smash patties, brioche buns, and late-night loaded fries runs.', 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80', true),
  ('spicy-lovers', 'Spicy Food Lovers', 'spicy-lovers', 'Guntur mirchi biryani, fiery ramen & extra chilli crisp.', 'Spice & Heat', 'For students who order Guntur mirchi biryani, fiery ramen, and extra chilli crisp.', 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=80', true),
  ('budget-foodies', 'Budget Foodies', 'budget-foodies', 'Maximum flavour under ₹150! Student combos & coupon drops.', 'Budget Hacks', 'Maximum flavour under ₹150! Student combos, mess alternatives & coupon drops.', 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80', true),
  ('vegetarian-circle', 'Vegetarian Circle', 'vegetarian-circle', '100% veg campus gems, paneer wraps & green bowls.', 'Dietary & Fresh', '100% veg campus gems, high-protein paneer wraps, green bowls & chaat.', 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80', true),
  ('dessert-addicts', 'Dessert Addicts', 'dessert-addicts', 'Belgian waffles, gelato scoops & post-exam sugar rushes.', 'Sweet Cravings', 'Belgian waffles, gelato scoops, brownies, and post-exam sugar rushes.', 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=900&q=80', true),
  ('late-night-cravings', 'Late Night Cravings', 'late-night-cravings', 'Active 11 PM – 3 AM during project sprints & exam weeks.', 'Late Night', 'Active 11 PM – 3 AM during project sprints & exam weeks. Instant hostel drops.', 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=900&q=80', true),
  ('cafe-explorers', 'Cafe Explorers', 'cafe-explorers', 'Iced lattes, matcha, boba & weekend cafe hopping.', 'Coffee & Chill', 'Iced lattes, matcha, boba, Wi-Fi friendly study corners & weekend cafe hopping.', 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80', true),
  ('food-photography', 'Food Photography', 'food-photography', 'Golden-hour food shots, plating aesthetics & food walks.', 'Creative', 'Golden-hour food shots, plating aesthetics, and campus food walks.', 'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?auto=format&fit=crop&w=900&q=80', true),
  ('hostel-food-club', 'Hostel Food Club', 'hostel-food-club', 'Wing-wide group orders & birthday terrace feasts.', 'Campus Life', 'Wing-wide group orders, birthday terrace feasts, and Sunday biryani drops.', 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80', true),
  ('chai-samosa-society', 'Chai & Samosa Society', 'chai-samosa-society', '4 PM adrak chai breaks & crispy samosas.', 'Campus Life', '4 PM adrak chai breaks, crispy samosas, and rainy-day pakora meetups.', 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80', true),
  ('korean-asian-cravings', 'Korean & Asian Cravings', 'korean-asian-cravings', 'Gochujang ramen, bao buns & sushi tasting sessions.', 'Global Flavours', 'Gochujang ramen, bao buns, sushi rolls, and dim sum tasting sessions.', 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=900&q=80', true)
on conflict (id) do nothing;

-- 2. RESTAURANTS (10)
insert into public.restaurants (id, name, cuisine, campus, rating, delivery_time_minutes, image_url, is_open) values
  ('rest-1', 'Campus Oven & Crust', 'Wood-Fired Pizza, Garlic Bread', 'Sri Eshwar College of Engineering, Coimbatore', 4.8, 22, 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80', true),
  ('rest-2', 'Hostel Smash Kitchen', 'Smash Burgers, Wraps, Fries', 'Sri Eshwar College of Engineering, Coimbatore', 4.7, 20, 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80', true),
  ('rest-3', 'Nawab Bowl House', 'Hyderabadi Biryani, Kebabs', 'Sri Eshwar College of Engineering, Coimbatore', 4.9, 26, 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=900&q=80', true),
  ('rest-4', 'Midnight Momo & Ramen Bar', 'Momos, Korean Ramen, Bao', 'Sri Eshwar College of Engineering, Coimbatore', 4.8, 18, 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=900&q=80', true),
  ('rest-5', 'Campus Brew Lab', 'Boba, Cold Brew, Waffles', 'Sri Eshwar College of Engineering, Coimbatore', 4.7, 15, 'https://images.unsplash.com/photo-1558857563-b371033873b8?auto=format&fit=crop&w=900&q=80', true),
  ('rest-6', 'Central Chai & Chaat Co.', 'Adrak Chai, Samosa, Street Bites', 'Sri Eshwar College of Engineering, Coimbatore', 4.6, 12, 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80', true),
  ('rest-7', 'Green Bowl Collective', 'Protein Bowls, Salads, Wraps', 'Sri Eshwar College of Engineering, Coimbatore', 4.6, 20, 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80', true),
  ('rest-8', 'Flame & Wing Shack', 'Habanero Wings, Loaded Fries', 'Sri Eshwar College of Engineering, Coimbatore', 4.5, 22, 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=900&q=80', true),
  ('rest-9', 'Tokyo Street Pop-Up', 'Sushi Rolls, Dim Sum, Iced Matcha', 'Sri Eshwar College of Engineering, Coimbatore', 4.7, 25, 'https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=900&q=80', true),
  ('rest-10', 'Sugar & Gelato Atelier', 'Belgian Waffles, Gelato, Brownies', 'Sri Eshwar College of Engineering, Coimbatore', 4.9, 17, 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=900&q=80', true)
on conflict (id) do nothing;

-- 3. OFFERS (12)
insert into public.offers (id, title, description, coupon_code, discount_type, discount_value, minimum_order_value, maximum_discount, is_active) values
  ('off-1', 'Flat ₹100 Off First Campus Order', 'Valid for first order above ₹299.', 'CRAVELY100', 'flat', 100, 299, 100, true),
  ('off-2', '20% Off Pizza Lovers Circle Drops', 'Up to ₹140 off on Pizza orders ₹349+.', 'PIZZA20', 'percentage', 20, 349, 140, true),
  ('off-3', '25% Off Hostel Group Orders', 'Valid on Group Orders & Planner carts ₹699+.', 'GROUP25', 'percentage', 25, 699, 300, true),
  ('off-4', 'Flat ₹200 Off Campus Birthdays', 'Valid on celebration orders above ₹899.', 'BDAYBASH', 'flat', 200, 899, 200, true),
  ('off-5', '15% Off CraveMap Meetup Orders', 'Unlocked when attending a campus meetup.', 'MEETUP15', 'percentage', 15, 299, 120, true),
  ('off-6', 'Flat ₹40 Off 11 PM – 3 AM Cravings', 'For Late Night Cravings orders ₹199+.', 'MIDNIGHT40', 'flat', 40, 199, 40, true),
  ('off-7', '₹50 Off Spicy Food Lovers Picks', 'Valid on orders above ₹249.', 'SPICY50', 'flat', 50, 249, 50, true),
  ('off-8', '₹75 Off at Campus Oven & Crust', 'Sponsored offer on ₹399+ carts.', 'OVEN75', 'flat', 75, 399, 75, true),
  ('off-9', '₹60 Off at Hostel Smash Kitchen', 'Sponsored offer on burgers & wraps.', 'SMASH60', 'flat', 60, 299, 60, true),
  ('off-10', 'Flat ₹30 Off Student Budget Picks', 'Valid on orders above ₹149.', 'BUDGET30', 'flat', 30, 149, 30, true),
  ('off-11', '₹50 Off Sugar & Gelato Atelier', 'Sweet cravings deal above ₹249.', 'WAFFLE50', 'flat', 50, 249, 50, true),
  ('off-12', '20% Off Department Celebrations', 'Up to ₹350 off large celebration carts.', 'DEPTFEAST', 'percentage', 20, 999, 350, true)
on conflict (id) do nothing;

-- 4. CAMPUS PLACES (8 — Sri Eshwar College of Engineering, Coimbatore)
insert into public.campus_places (id, campus, name, place_type, description, latitude, longitude) values
  ('loc-cafeteria', 'Sri Eshwar College of Engineering, Coimbatore', 'SECE Central Food Court', 'Cafeteria', 'Main campus food court, filter coffee & evening snack hub.', 10.8280, 77.0604),
  ('loc-library', 'Sri Eshwar College of Engineering, Coimbatore', 'Central Knowledge Library', 'Library', 'Late-night study zone with coffee & boba drop-off point.', 10.8288, 77.0596),
  ('loc-hostel-north', 'Sri Eshwar College of Engineering, Coimbatore', 'Boys Hostel Wing (H1–H4)', 'Hostel', 'High late-night group order hotspot for pizzas & momos.', 10.8295, 77.0615),
  ('loc-hostel-south', 'Sri Eshwar College of Engineering, Coimbatore', 'Girls Hostel Courtyard (H5–H8)', 'Hostel', 'Terrace birthday parties & midnight burger drops.', 10.8263, 77.0616),
  ('loc-sports', 'Sri Eshwar College of Engineering, Coimbatore', 'SECE Sports Arena & Ground', 'Sports Area', 'Post-match protein bowls, smoothies & wraps.', 10.8268, 77.0588),
  ('loc-main-block', 'Sri Eshwar College of Engineering, Coimbatore', 'Academic Main Block & Quad', 'Main Block', 'Club booths, department fests & noon meetup benches.', 10.8282, 77.0618),
  ('loc-food-street', 'Sri Eshwar College of Engineering, Coimbatore', 'Campus Food Street (Main Gate)', 'Food Outlet', '10+ student-favourite kitchens & dessert bars.', 10.8271, 77.0626),
  ('loc-meetup-pavilion', 'Sri Eshwar College of Engineering, Coimbatore', 'Sunset Meetup Pavilion', 'Meeting Point', 'Official Cravely Food Circle meetup & tasting spot.', 10.8274, 77.0595)
on conflict (id) do nothing;

-- 5. CELEBRATIONS (8)
insert into public.celebrations (id, title, event_type, event_date, location, guest_count, budget_per_person, description, status) values
  ('evt-1', 'Aarav''s 21st Birthday Terrace Dinner', 'Birthday Party', '2026-12-26', 'North Wing Hostels (H4 Terrace)', 14, 250, 'Rooftop pizza, smash burgers, and waffle sundae celebration for Wing B & friends.', 'planned'),
  ('evt-2', 'CSE Department Post-Hackathon Feast', 'Department Celebration', '2026-12-27', 'Academic Main Block & Quad', 20, 220, '20-student department celebration after the 36-hour Winter Hackathon.', 'planned'),
  ('evt-3', 'Pizza Friday @ Sunset Pavilion', 'Community Gathering', '2026-12-25', 'Sunset Meetup Pavilion', 18, 190, 'Weekly Pizza Lovers meetup with sourdough tastings and live trivia.', 'confirmed'),
  ('evt-4', 'Midnight Ramen & Boba Study Break', 'Hostel Gathering', '2026-12-24', '24x7 Knowledge Library', 12, 210, 'Late Night Cravings drop at Knowledge Library Lawn for exam prep crew.', 'planned'),
  ('evt-5', 'Food Photography Golden Hour Walk', 'Club Meetup', '2026-12-29', 'Campus Food Street (Main Gate)', 15, 180, 'Capture 5 signature street dishes at Gate 2 Food Street with the Photography Club.', 'planned'),
  ('evt-6', 'Winter Campus Food Festival', 'Food Festival', '2027-01-04', 'SECE Central Food Court Lawn', 60, 250, 'Annual student-curated tasting festival featuring 10 campus kitchens & live music.', 'confirmed'),
  ('evt-7', 'Final Year Design Farewell Brunch', 'Farewell Party', '2027-01-08', 'Girls Hostel Courtyard (H5–H8)', 16, 270, 'Cozy farewell brunch with avocado toast, cold brews, and Belgian waffles.', 'planned'),
  ('evt-8', 'Inter-Hostel Cricket Finals Snack Drop', 'Hostel Gathering', '2026-12-30', 'SECE Sports Arena & Ground', 24, 200, 'Wings, smash burgers, and cold drinks for the Arena Sports Complex finals!', 'planned')
on conflict (id) do nothing;
