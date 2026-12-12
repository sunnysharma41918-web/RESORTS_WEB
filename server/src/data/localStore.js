const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');

const DB_FILE = path.join(__dirname, 'db.json');

const DEFAULT_DATA = {
  users: [
    {
      _id: 'admin-chhr0012',
      id: 'admin-chhr0012',
      name: 'Super Administrator',
      email: 'chhr0012',
      password: 'CHR456',
      role: 'superadmin',
      lastLogin: null,
    },
    {
      _id: 'admin-dharmendra',
      id: 'admin-dharmendra',
      name: 'Executive Administrator',
      email: 'dharmendra@countryholidaysresorts.com',
      password: 'CHR456',
      role: 'superadmin',
      lastLogin: null,
    },
  ],
  accommodations: [
    {
      _id: 'acc-1',
      id: 'acc-1',
      tier: '01',
      category: 'royal',
      title: 'Maharaja Royal Palace Suite',
      name: 'Maharaja Royal Palace Suite',
      subtitle: 'Palatial Courtyards & Private Plunge Pool',
      occupancy: '2 Adults, 1 Child',
      specs: ['Hand-Carved Jharokha', 'Jacuzzi Plunge', '24/7 Butler', 'Royal Breakfast'],
      highlights: ['Hand-Carved Jharokha', 'Jacuzzi Plunge', '24/7 Butler', 'Royal Breakfast'],
      description:
        'Hand-carved sandstone jharokha balconies, private courtyard plunge pool, and 24/7 royal butler service.',
      image:
        'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
      price: '₹45,000 / Night',
      link: '/hotels',
      featured: true,
      order: 1,
    },
    {
      _id: 'acc-2',
      id: 'acc-2',
      tier: '02',
      category: 'executive',
      title: 'Heritage Executive Pavilion',
      name: 'Heritage Executive Pavilion',
      subtitle: 'Forest Valley & Horizon Terrace',
      occupancy: '2 Adults',
      specs: ['Panoramic Horizon', 'Plush King Bedding', 'Espresso Lounge', 'High-Speed Wi-Fi'],
      highlights: ['Panoramic Horizon', 'Plush King Bedding', 'Espresso Lounge', 'High-Speed Wi-Fi'],
      description:
        'Roomier executive sanctuary with a private lounge corner, valley terrace, and artisanal espresso bar.',
      image:
        'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
      price: '₹32,000 / Night',
      link: '/resorts',
      featured: true,
      order: 2,
    },
    {
      _id: 'acc-3',
      id: 'acc-3',
      tier: '03',
      category: 'deluxe',
      title: 'Grand Deluxe Courtyard Room',
      name: 'Grand Deluxe Courtyard Room',
      subtitle: 'Classic Marble Hearth & Garden View',
      occupancy: '2 Adults',
      specs: ['Marble Bathroom', 'Garden Verandah', 'In-Room Dining', 'Climate Control'],
      highlights: ['Marble Bathroom', 'Garden Verandah', 'In-Room Dining', 'Climate Control'],
      description:
        'Well-appointed deluxe stay overlooking fragrant courtyard gardens with a private verandah.',
      image:
        'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80',
      price: '₹24,000 / Night',
      link: '/hotels',
      featured: true,
      order: 3,
    },
    {
      _id: 'acc-4',
      id: 'acc-4',
      tier: '04',
      category: 'royal',
      title: 'Himalayan Cloud Chalet Suite',
      name: 'Himalayan Cloud Chalet Suite',
      subtitle: 'Panoramic Skyroof & Cedar Hearth',
      occupancy: '2 Adults, 2 Children',
      specs: ['Glass Skyroof', 'Private Cedar Hearth', 'Stargazing Balcony', 'Heated Floors'],
      highlights: ['Glass Skyroof', 'Private Cedar Hearth', 'Stargazing Balcony', 'Heated Floors'],
      description:
        'Heated cedar timber floors, panoramic stargazing skyroof, and mountain valley views.',
      image:
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
      price: '₹55,000 / Night',
      link: '/resorts',
      featured: true,
      order: 4,
    },
  ],
  offers: [
    {
      _id: 'offer-1',
      id: 'offer-1',
      title: 'Goa Coastal Sanctuary Escape',
      category: 'Resort',
      propertyType: 'Resort',
      region: 'South India',
      description:
        'Three nights in an oceanfront pool villa with sunset yacht charter, coastal tasting dinner, and spa rituals.',
      inclusions: ['Oceanfront Pool Villa', 'Sunset Yacht Cruise', 'Daily Breakfast', 'Airport Chauffeur'],
      discount: '20% Seasonal Privilege',
      tag: 'COASTAL ESCAPE',
      image:
        'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1000&q=80',
      location: 'Goa',
      validTill: 'December 2026',
      featured: true,
    },
    {
      _id: 'offer-2',
      id: 'offer-2',
      title: 'Himalayan Cedar & Snow Retreat',
      category: 'Resort',
      propertyType: 'Resort',
      region: 'North India',
      description:
        'Four-night Solang & Manali chalet retreat with guided pine forest treks, bonfire dinners, and thermal spa.',
      inclusions: ['Cedar Chalet Stay', 'Guided Valley Trek', 'Fireside Dinner', 'Complimentary Transfers'],
      discount: '15% Early Bird',
      tag: 'MOUNTAIN HAVEN',
      image:
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80',
      location: 'Manali, Himachal Pradesh',
      validTill: 'March 2027',
      featured: true,
    },
    {
      _id: 'offer-3',
      id: 'offer-3',
      title: 'Royal Rajasthan Palace Sojourn',
      category: 'Hotel',
      propertyType: 'Hotel',
      region: 'North India',
      description:
        'Heritage palace suite stay across Jaipur and Udaipur with private fort tours and royal courtyard dining.',
      inclusions: ['Heritage Suite', 'Private Fort Tour', 'Royal Thali Dinner', '24/7 Butler'],
      discount: 'Complimentary 3rd Night',
      tag: 'HERITAGE ROYALTY',
      image:
        'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1000&q=80',
      location: 'Jaipur & Udaipur',
      validTill: 'December 2026',
      featured: true,
    },
    {
      _id: 'offer-4',
      id: 'offer-4',
      title: 'Coorg & Kerala Wellness Circuit',
      category: 'Resort',
      propertyType: 'Resort',
      region: 'South India',
      description:
        'Rejuvenating Ayurvedic plantation and backwater circuit with private houseboat cruise and Satvik cuisine.',
      inclusions: ['Ayurvedic Therapies', 'Backwater Cruise', 'Coffee Estate Walk', 'All Meals'],
      discount: '18% Wellness Offer',
      tag: 'WELLNESS CIRCUIT',
      image:
        'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80',
      location: 'Coorg & Kerala',
      validTill: 'February 2027',
      featured: true,
    },
  ],
  gallery: [
    {
      _id: 'gal-1',
      id: 'gal-1',
      title: 'High-Altitude Sunrise Ridge Horizon',
      category: 'ARCHITECTURE',
      specs: 'Elevation 1,850m • Morning Mist',
      aspect: 'aspect-[16/10]',
      gridSpan: 'lg:col-span-8',
      url: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1400&q=85',
      guestName: 'Aarav & Meera Kapoor',
      location: 'Udaipur Heritage Palace',
      rating: 5,
      date: 'Recent Stay',
      quote: 'Every sunrise over the courtyard felt like a private royal painting. Unmatched hospitality.',
      featured: true,
    },
    {
      _id: 'gal-2',
      id: 'gal-2',
      title: 'Solang Valley Cedar Terrace',
      category: 'VILLAS',
      specs: 'Forest Pool Villa • Private Cedar Deck',
      aspect: 'aspect-[3/4]',
      gridSpan: 'lg:col-span-4',
      url: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1400&q=85',
      guestName: 'Rohan Malhotra Family',
      location: 'Solang Valley Retreat',
      rating: 5,
      date: 'Winter Escape',
      quote: 'Waking up to snow-dusted pines and warm masala chai on our cedar terrace was unforgettable.',
      featured: true,
    },
    {
      _id: 'gal-3',
      id: 'gal-3',
      title: 'Goa Coastal Sanctuary',
      category: 'GASTRONOMY',
      specs: 'Private Poolside Dining',
      aspect: 'aspect-[4/5]',
      gridSpan: 'lg:col-span-4',
      url: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1400&q=85',
      guestName: 'Ananya & Vikram Nair',
      location: 'Goa Coastal Sanctuary',
      rating: 5,
      date: 'Anniversary Trip',
      quote: 'Private poolside dinners under the palms made our fifth anniversary truly magical.',
      featured: true,
    },
    {
      _id: 'gal-4',
      id: 'gal-4',
      title: 'Coorg Coffee Estates',
      category: 'WELLNESS',
      specs: 'Misty Estate Sanctuary',
      aspect: 'aspect-[16/10]',
      gridSpan: 'lg:col-span-8',
      url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1400&q=85',
      guestName: 'Devika Sharma',
      location: 'Coorg Coffee Estates',
      rating: 5,
      date: 'Family Retreat',
      quote: 'Slow mornings, misty estate walks, and the warmest concierge team we have ever met.',
      featured: true,
    },
  ],
  inquiries: [],
  customers: [],
  bookings: [],
  notifications: [],
  supportTickets: [],
  customerActivities: [],
  passwordResetOtps: [],
  settings: {
    key: 'global_site_settings',
    siteConfig: {
      name: 'Country Holidays Hotels & Resorts',
      tagline: 'Sanctuaries of Distinction & Wonder',
      description:
        'An international collection of world-class architectural resorts, tranquil nature escapes, and boutique hotels.',
    },
    contactInfo: {
      legalEntityName: 'COUNTRY HOLIDAYS HOTELS & RESORTS PRIVATE LIMITED',
      companyName: 'COUNTRY HOLIDAYS HOTELS & RESORTS PRIVATE LIMITED',
      phone: '+91 98991 08543',
      phoneRaw: '+919899108543',
      whatsapp: '+919899108543',
      whatsappMessage:
        'Hello Country Holidays Concierge, I would like to enquire about your luxury stays.',
      email: 'dharmendra@countryholidaysresorts.com',
      enquiriesEmail: 'dharmendra@countryholidaysresorts.com',
      registeredAddress: 'F-10, SECOND FLOOR KALKAJI, NEAR UNION BANK, Delhi, Delhi, PIN: 110019',
      operationalAddress: 'F-10, SECOND FLOOR KALKAJI, NEAR UNION BANK, Delhi, Delhi, PIN: 110019',
      address: 'F-10, SECOND FLOOR KALKAJI, NEAR UNION BANK, Delhi, Delhi, PIN: 110019',
      hours: '24/7 Global Luxury Concierge',
    },
  },
};

function readDB() {
  try {
    if (!fs.existsSync(DB_FILE)) {
      fs.writeFileSync(DB_FILE, JSON.stringify(DEFAULT_DATA, null, 2), 'utf8');
      return JSON.parse(JSON.stringify(DEFAULT_DATA));
    }
    const raw = fs.readFileSync(DB_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    const settings = { ...DEFAULT_DATA.settings, ...(parsed.settings || {}) };
    delete settings.tickerOffers;
    return {
      ...DEFAULT_DATA,
      ...parsed,
      customers: parsed.customers || [],
      bookings: parsed.bookings || [],
      notifications: parsed.notifications || [],
      supportTickets: parsed.supportTickets || [],
      customerActivities: parsed.customerActivities || [],
      passwordResetOtps: parsed.passwordResetOtps || [],
      settings,
    };
  } catch {
    return JSON.parse(JSON.stringify(DEFAULT_DATA));
  }
}

function writeDB(data) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf8');
  } catch (err) {
    console.error('[localStore] Failed to persist db.json:', err.message);
  }
}

function isMongoReady() {
  return mongoose.connection.readyState === 1;
}

module.exports = {
  readDB,
  writeDB,
  isMongoReady,
};
