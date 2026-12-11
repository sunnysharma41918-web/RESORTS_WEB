import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  MapPin,
  ChevronLeft,
  ChevronRight,
  Star,
  ArrowUpRight,
  X,
  Navigation,
  MessageCircle,
  Mountain,
  Thermometer,
} from 'lucide-react';
import { getWhatsAppBookingUrl } from '../../../data/contact';

export const NORTH_INDIA_ROUTE = [
  {
    id: 1,
    name: 'MANALI',
    state: 'Himachal Pradesh',
    region: 'Himalayas',
    tagline: 'Chase the Mountains',
    stars: 5,
    elevation: '2,050 m',
    temp: '14°C',
    lat: 32.24,
    lng: 77.19,
    highlights: 'Solang Valley • Rohtang Pass • Pine Chalets',
    nearby: ['Solang Valley (14 km)', 'Rohtang Pass (51 km)', 'Kasol & Parvati Valley (75 km)', 'Kullu (40 km)'],
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=85',
    description: 'Breathtaking cedar valleys surrounded by towering snow peaks, mountain stream trails, and cozy stone-and-wood chalets.',
  },
  {
    id: 2,
    name: 'RISHIKESH',
    state: 'Uttarakhand',
    region: 'Spiritual',
    tagline: 'Find Your Inner Peace',
    stars: 5,
    elevation: '372 m',
    temp: '24°C',
    lat: 30.09,
    lng: 78.27,
    highlights: 'Triveni Ghat • Lakshman Jhula • Ganga Aarti',
    nearby: ['Haridwar (25 km)', 'Shivpuri Rafting (16 km)', 'Neelkanth Mahadev (30 km)', 'Dehradun (45 km)'],
    image: 'https://images.unsplash.com/photo-1650341259809-9314b0de9268?auto=format&fit=crop&w=800&q=90',
    description: 'World-renowned yoga haven nestled on sacred Ganges riverbanks, offering private ghat meditation and mountain wellness.',
  },
  {
    id: 3,
    name: 'SHIMLA',
    state: 'Himachal Pradesh',
    region: 'Himalayas',
    tagline: 'Colonial Charm in the Hills',
    stars: 4,
    elevation: '2,276 m',
    temp: '16°C',
    lat: 31.10,
    lng: 77.17,
    highlights: 'Christ Church • The Ridge • Mall Road Vista',
    nearby: ['Kufri (16 km)', 'Chail Palace (45 km)', 'Mashobra (10 km)', 'Narkanda (60 km)'],
    image: 'https://images.unsplash.com/photo-1562670652-e5947bddb335?auto=format&fit=crop&w=800&q=85',
    description: 'Timeless British colonial heritage, pine-scented promenades, and panoramic Himalayan mountain horizons.',
  },
  {
    id: 4,
    name: 'SRINAGAR',
    state: 'Jammu & Kashmir',
    region: 'Himalayas',
    tagline: 'Heaven on Earth',
    stars: 5,
    elevation: '1,585 m',
    temp: '18°C',
    lat: 34.08,
    lng: 74.80,
    highlights: 'Dal Lake Shikara • Mughal Gardens • Chinar Trees',
    nearby: ['Gulmarg (50 km)', 'Pahalgam (90 km)', 'Sonamarg (80 km)', 'Doodhpathri (42 km)'],
    image: 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=800&q=85',
    description: 'Floating cedar houseboats on mirror-like Dal Lake surrounded by snow-dusted Pir Panjal ranges and royal gardens.',
  },
  {
    id: 5,
    name: 'JAIPUR',
    state: 'Rajasthan',
    region: 'Heritage',
    tagline: 'Royal Heritage Awaits',
    stars: 5,
    elevation: '431 m',
    temp: '31°C',
    lat: 26.91,
    lng: 75.79,
    highlights: 'Hawa Mahal • Amber Fort • Pink City Bazaars',
    nearby: ['Amber Fort (11 km)', 'Nahargarh (15 km)', 'Pushkar (145 km)', 'Samode Palace (42 km)'],
    image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=85',
    description: 'Pink sandstone havelis, monumental hilltop forts, vibrant textile bazaars, and opulent royal Rajasthani courtyards.',
  },
  {
    id: 6,
    name: 'UDAIPUR',
    state: 'Rajasthan',
    region: 'Heritage',
    tagline: 'City of Lakes',
    stars: 5,
    elevation: '598 m',
    temp: '29°C',
    lat: 24.58,
    lng: 73.71,
    highlights: 'Lake Pichola • City Palace • Jag Mandir',
    nearby: ['Kumbhalgarh Fort (85 km)', 'Ranakpur Temples (93 km)', 'Mount Abu (160 km)', 'Chittorgarh (115 km)'],
    image: 'https://images.unsplash.com/photo-1615836245337-f5b9b2303f10?auto=format&fit=crop&w=800&q=85',
    description: 'Romantic marble palaces floating on shimmering lakes, sunset boat cruises, and aristocratic Rajput hospitality.',
  },
  {
    id: 7,
    name: 'MUSSOORIE',
    state: 'Uttarakhand',
    region: 'Himalayas',
    tagline: 'The Queen of Hills',
    stars: 4,
    elevation: '2,005 m',
    temp: '15°C',
    lat: 30.45,
    lng: 78.07,
    highlights: 'Gun Hill • Kempty Falls • Camel Back Road',
    nearby: ['Dhanaulti (32 km)', 'Landour (4 km)', 'George Everest Peak (6 km)', 'Kempty Falls (15 km)'],
    image: 'https://images.unsplash.com/photo-1605809798547-5374823db815?auto=format&fit=crop&w=800&q=85',
    description: 'Misty green ridges overlooking the Doon Valley, quiet forest trails, and heritage colonial estate stays.',
  },
  {
    id: 8,
    name: 'AMRITSAR',
    state: 'Punjab',
    region: 'Spiritual',
    tagline: 'A Divine Experience',
    stars: 5,
    elevation: '234 m',
    temp: '27°C',
    lat: 31.63,
    lng: 74.87,
    highlights: 'Golden Temple • Harmandir Sahib • Heritage Street',
    nearby: ['Wagah Border (28 km)', 'Tarn Taran Sahib (25 km)', 'Gobindgarh Fort (3 km)', 'Harike Wetland (55 km)'],
    image: 'https://images.unsplash.com/photo-1588096344356-9a4f6cfba4b8?auto=format&fit=crop&w=800&q=85',
    description: 'The golden jewel of Sikh spiritual devotion, illuminated holy sarovar waters, and rich Punjabi culinary heritage.',
  },
  {
    id: 9,
    name: 'AGRA',
    state: 'Uttar Pradesh',
    region: 'Heritage',
    tagline: 'Home to Timeless Love',
    stars: 5,
    elevation: '171 m',
    temp: '30°C',
    lat: 27.18,
    lng: 78.02,
    highlights: 'Taj Mahal • Agra Fort • Yamuna Riverfront',
    nearby: ['Fatehpur Sikri (36 km)', 'Mathura (55 km)', 'Vrindavan (70 km)', 'Bharatpur Bird Park (55 km)'],
    image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=800&q=85',
    description: 'The world-famous white marble Taj Mahal, Mughal imperial architecture, and royal heritage gardens.',
  },
  {
    id: 10,
    name: 'VRINDAVAN',
    state: 'Uttar Pradesh',
    region: 'Spiritual',
    tagline: 'Where Devotion Comes Alive',
    stars: 5,
    elevation: '170 m',
    temp: '28°C',
    lat: 27.58,
    lng: 77.70,
    highlights: 'Prem Mandir • Bankey Bihari • Yamuna Ghats',
    nearby: ['Mathura (12 km)', 'Govardhan Hill (25 km)', 'Barsana (45 km)', 'Gokul (20 km)'],
    image: 'https://cdn.pixabay.com/photo/2020/01/21/08/09/indian-temple-4782304_1280.jpg',
    description: 'Sacred holy groves, celestial temple aartis, and serene spiritual retreats along the Yamuna river.',
  },
  {
    id: 11,
    name: 'NAINITAL',
    state: 'Uttarakhand',
    region: 'Himalayas',
    tagline: 'Lakes & Lasting Memories',
    stars: 4,
    elevation: '2,084 m',
    temp: '17°C',
    lat: 29.39,
    lng: 79.46,
    highlights: 'Naini Lake Boating • Snow View Point • Mallital',
    nearby: ['Bhimtal (22 km)', 'Mukteshwar (50 km)', 'Pangot (15 km)', 'Jim Corbett Park (65 km)'],
    image: 'https://images.unsplash.com/photo-1588698504022-79e5257cb90c?auto=format&fit=crop&w=800&q=85',
    description: 'Emerald eye-shaped alpine lake enclosed by steep pine slopes, cozy lakeside promenade, and cool mountain breezes.',
  },
  {
    id: 12,
    name: 'GULMARG',
    state: 'Jammu & Kashmir',
    region: 'Himalayas',
    tagline: 'Snowy Escapes',
    stars: 5,
    elevation: '2,650 m',
    temp: '11°C',
    lat: 34.05,
    lng: 74.38,
    highlights: 'Gulmarg Gondola • Apharwat Peak • Powder Snow',
    nearby: ['Apharwat Peak (6 km)', 'Tangmarg (13 km)', 'Drung Waterfall (16 km)', 'Baba Reshi (5 km)'],
    image: 'https://images.unsplash.com/photo-1628172906109-1a76b92f7ea0?auto=format&fit=crop&w=800&q=85',
    description: 'Premier Asian powder ski paradise, world’s highest cable car gondola, and pristine alpine meadows.',
  },
  {
    id: 13,
    name: 'HARIDWAR',
    state: 'Uttarakhand',
    region: 'Spiritual',
    tagline: 'Faith Flows Here',
    stars: 4,
    elevation: '314 m',
    temp: '26°C',
    lat: 29.94,
    lng: 78.16,
    highlights: 'Har Ki Pauri • Mansa Devi • Evening Ganga Aarti',
    nearby: ['Rishikesh (25 km)', 'Rajaji National Park (18 km)', 'Mansa Devi (3 km)', 'Chandi Devi (4 km)'],
    image: 'https://images.unsplash.com/photo-1600100397608-f010f443a91e?auto=format&fit=crop&w=800&q=85',
    description: 'Ancient sacred gateway where the holy Ganges emerges from the Himalayas, renowned for vibrant evening lamp ceremonies.',
  },
  {
    id: 14,
    name: 'LEH',
    state: 'Ladakh',
    region: 'Himalayas',
    tagline: 'Land of High Passes',
    stars: 5,
    elevation: '3,500 m',
    temp: '9°C',
    lat: 34.15,
    lng: 77.58,
    highlights: 'Pangong Tso • Khardung La • Shanti Stupa',
    nearby: ['Pangong Tso (150 km)', 'Nubra Valley & Hunder (120 km)', 'Khardung La (40 km)', 'Magnetic Hill (30 km)'],
    image: 'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=800&q=85',
    description: 'Dramatic high-altitude moonscapes, pristine cobalt lakes, and cliffside ancient Tibetan Buddhist monasteries.',
  },
  {
    id: 15,
    name: 'VARANASI',
    state: 'Uttar Pradesh',
    region: 'Spiritual',
    tagline: 'Where Life Meets Divinity',
    stars: 5,
    elevation: '81 m',
    temp: '29°C',
    lat: 25.31,
    lng: 82.97,
    highlights: 'Dashashwamedh Ghat • Kashi Vishwanath • Sunrise Boats',
    nearby: ['Sarnath (10 km)', 'Ramnagar Fort (14 km)', 'Chunar Fort (40 km)', 'Vindhyachal (70 km)'],
    image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=800&q=85',
    description: 'The eternal spiritual capital of India with historic stone river steps, mystical evening aarti, and timeless culture.',
  },
];

// 2. SOUTH INDIA GRAND CIRCUIT (15 Destinations)
export const SOUTH_INDIA_ROUTE = [
  {
    id: 1,
    name: 'MUNNAR',
    state: 'Kerala',
    region: 'Hills',
    tagline: 'Misty Tea Hills & Green Valleys',
    stars: 5,
    elevation: '1,532 m',
    temp: '19°C',
    lat: 10.09,
    lng: 77.06,
    highlights: 'Eravikulam National Park • Mattupetty Dam • Tea Estates',
    nearby: ['Anamudi Peak (15 km)', 'Chinnar Wildlife (48 km)', 'Thekkady (85 km)', 'Kolukkumalai (32 km)'],
    image: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=800&q=85',
    description: 'Rolling carpet of emerald tea plantations shrouded in morning mist, cool mountain waterfalls, and private forest villas.',
  },
  {
    id: 2,
    name: 'ALLEPPEY',
    state: 'Kerala',
    region: 'Backwaters',
    tagline: 'Venice of the East & Backwaters',
    stars: 5,
    elevation: '1 m',
    temp: '29°C',
    lat: 9.49,
    lng: 76.33,
    highlights: 'Vembanad Lake • Houseboat Cruises • Marari Beach',
    nearby: ['Kumarakom (32 km)', 'Kochi Fort (53 km)', 'Mararikulam (14 km)', 'Pathiramanal (16 km)'],
    image: 'https://images.unsplash.com/photo-1593693411515-c20261bcad6e?auto=format&fit=crop&w=800&q=85',
    description: 'Serene palm-fringed backwaters, traditional luxury thatched houseboats, and gentle tropical canal waterways.',
  },
  {
    id: 3,
    name: 'OOTY',
    state: 'Tamil Nadu',
    region: 'Hills',
    tagline: 'Queen of Nilgiri Hillstations',
    stars: 4,
    elevation: '2,240 m',
    temp: '15°C',
    lat: 11.41,
    lng: 76.70,
    highlights: 'Botanical Gardens • Nilgiri Toy Train • Doddabetta Peak',
    nearby: ['Coonoor (19 km)', 'Kotagiri (29 km)', 'Pykara Lake (21 km)', 'Avalanche Lake (26 km)'],
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=85',
    description: 'Cool blue Nilgiri eucalyptus hills, heritage mountain toy train journeys, and lush botanical gardens.',
  },
  {
    id: 4,
    name: 'COORG (KODAGU)',
    state: 'Karnataka',
    region: 'Hills',
    tagline: 'Scotland of India & Coffee Country',
    stars: 5,
    elevation: '1,150 m',
    temp: '21°C',
    lat: 12.42,
    lng: 75.74,
    highlights: 'Abbey Falls • Coffee Plantations • Raja’s Seat',
    nearby: ['Dubare Elephant Camp (28 km)', 'Madikeri Fort (2 km)', 'Talakaveri (44 km)', 'Iruppu Falls (75 km)'],
    image: 'https://images.unsplash.com/photo-1600100397608-f010f443a91e?auto=format&fit=crop&w=800&q=85',
    description: 'Aromatic coffee and spice estates, cascading jungle waterfalls, and warm Kodava hospitality in misty hills.',
  },
  {
    id: 5,
    name: 'WAYANAD',
    state: 'Kerala',
    region: 'Hills',
    tagline: 'Pristine Waterfalls & Spice Forests',
    stars: 5,
    elevation: '700 m',
    temp: '23°C',
    lat: 11.68,
    lng: 76.13,
    highlights: 'Banasura Sagar Dam • Chembra Peak • Edakkal Caves',
    nearby: ['Kuruva Island (30 km)', 'Muthanga Wildlife (38 km)', 'Meenmutty Falls (29 km)', 'Pookode Lake (15 km)'],
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=85',
    description: 'Lush Western Ghats rainforests, heart-shaped alpine lakes, pre-historic rock caves, and luxury treetop retreats.',
  },
  {
    id: 6,
    name: 'HAMPI',
    state: 'Karnataka',
    region: 'Heritage',
    tagline: 'UNESCO Boulders & Vijayanagara Ruins',
    stars: 5,
    elevation: '467 m',
    temp: '31°C',
    lat: 15.34,
    lng: 76.46,
    highlights: 'Virupaksha Temple • Stone Chariot • Tungabhadra River',
    nearby: ['Anegundi (5 km)', 'Sanapur Lake (12 km)', 'Badami Caves (140 km)', 'Pattadakal (135 km)'],
    image: 'https://images.unsplash.com/photo-1600100397608-f010f443a91e?auto=format&fit=crop&w=800&q=85',
    description: 'Surreal granite boulder landscapes, magnificent carved temple pavilions, and sunset vistas over the Tungabhadra river.',
  },
  {
    id: 7,
    name: 'PONDICHERRY',
    state: 'Puducherry',
    region: 'Coastal',
    tagline: 'French Quarters & Promenade Waves',
    stars: 4,
    elevation: '3 m',
    temp: '30°C',
    lat: 11.94,
    lng: 79.81,
    highlights: 'White Town Villas • Promenade Beach • Auroville',
    nearby: ['Auroville (12 km)', 'Paradise Beach (8 km)', 'Mahabalipuram (95 km)', 'Chidambaram (65 km)'],
    image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=85',
    description: 'Pastel French colonial boulevards, bougainvillea-framed cafes, serene ashrams, and refreshing Bay of Bengal shorelines.',
  },
  {
    id: 8,
    name: 'GOKARNA',
    state: 'Karnataka',
    region: 'Coastal',
    tagline: 'Om Beach & Sacred Coastal Cliffs',
    stars: 4,
    elevation: '10 m',
    temp: '28°C',
    lat: 14.55,
    lng: 74.32,
    highlights: 'Om Beach • Kudle Beach • Mahabaleshwar Temple',
    nearby: ['Yana Rocks (50 km)', 'Mirjan Fort (22 km)', 'Murudeshwar (78 km)', 'Karwar (60 km)'],
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=85',
    description: 'Untouched golden crescent beaches nestled beneath rocky cliffs, sacred coastal Shiva shrines, and oceanfront peace.',
  },
  {
    id: 9,
    name: 'KODAIKANAL',
    state: 'Tamil Nadu',
    region: 'Hills',
    tagline: 'Princess of Hill Stations',
    stars: 4,
    elevation: '2,133 m',
    temp: '16°C',
    lat: 10.23,
    lng: 77.48,
    highlights: 'Kodai Lake • Coaker’s Walk • Pillar Rocks',
    nearby: ['Berijam Lake (21 km)', 'Vattakanal (4 km)', 'Mannavanur (34 km)', 'Silver Cascade (8 km)'],
    image: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=800&q=85',
    description: 'Star-shaped alpine lake, forested hiking trails, misty precipice viewpoints, and crisp mountain eucalyptus air.',
  },
  {
    id: 10,
    name: 'KANYAKUMARI',
    state: 'Tamil Nadu',
    region: 'Coastal',
    tagline: 'Where Three Oceans Converge',
    stars: 5,
    elevation: '0 m',
    temp: '29°C',
    lat: 8.08,
    lng: 77.54,
    highlights: 'Vivekananda Rock • Thiruvalluvar Statue • Sunset Point',
    nearby: ['Padmanabhapuram Palace (37 km)', 'Kovalam Beach (75 km)', 'Vattakottai Fort (7 km)', 'Suchindram (12 km)'],
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=85',
    description: 'India’s southernmost cape where the Arabian Sea, Bay of Bengal, and Indian Ocean meet under dramatic sunrise skies.',
  },
  {
    id: 11,
    name: 'MADURAI',
    state: 'Tamil Nadu',
    region: 'Heritage',
    tagline: 'City of Temples & Sacred Towers',
    stars: 5,
    elevation: '101 m',
    temp: '32°C',
    lat: 9.92,
    lng: 78.11,
    highlights: 'Meenakshi Amman Temple • Thirumalai Nayak Palace • Jasmine Bazaars',
    nearby: ['Rameshwaram (170 km)', 'Kodaikanal (115 km)', 'Alagar Koyil (21 km)', 'Chettinad (90 km)'],
    image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=85',
    description: 'One of the world’s oldest continuously inhabited cities, crowned by the soaring sculpted gopurams of Meenakshi Temple.',
  },
  {
    id: 12,
    name: 'MYSORE',
    state: 'Karnataka',
    region: 'Heritage',
    tagline: 'Palace City & Royal Heritage',
    stars: 5,
    elevation: '763 m',
    temp: '27°C',
    lat: 12.30,
    lng: 76.64,
    highlights: 'Mysore Palace • Chamundi Hill • Brindavan Gardens',
    nearby: ['Srirangapatna (16 km)', 'Kabini Wildlife (60 km)', 'Bandipur Park (75 km)', 'Somnathpur (35 km)'],
    image: 'https://images.unsplash.com/photo-1600100397608-f010f443a91e?auto=format&fit=crop&w=800&q=85',
    description: 'Illuminated golden royal palace, fragrant sandalwood markets, silk looms, and majestic historical charm.',
  },
  {
    id: 13,
    name: 'RAMESHWARAM',
    state: 'Tamil Nadu',
    region: 'Coastal',
    tagline: 'Dhanushkodi & Sacred Sea Temple',
    stars: 4,
    elevation: '10 m',
    temp: '30°C',
    lat: 9.28,
    lng: 79.31,
    highlights: 'Ramanathaswamy Temple • Dhanushkodi Beach • Pamban Sea Bridge',
    nearby: ['Dhanushkodi Ghost Town (18 km)', 'Pamban Island (12 km)', 'Devipattinam (70 km)', 'Mandapam (15 km)'],
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=85',
    description: 'Sacred island temple with 1,000-pillar corridors, historic ocean railway bridge, and pristine turquoise sea edges.',
  },
  {
    id: 14,
    name: 'KABINI & NAGARHOLE',
    state: 'Karnataka',
    region: 'Wilderness',
    tagline: 'Jungle Wilderness & River Safaris',
    stars: 5,
    elevation: '700 m',
    temp: '26°C',
    lat: 11.95,
    lng: 76.27,
    highlights: 'Kabini River Safari • Black Panther Corridor • Wild Elephant Herds',
    nearby: ['Bandipur Tiger Reserve (55 km)', 'Wayanad (60 km)', 'Iruppu Falls (70 km)', 'Bylakuppe (65 km)'],
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=85',
    description: 'Exclusive wildlife riverfront resorts along Kabini reservoir, famed for leopards, tigers, and magnificent elephant herds.',
  },
  {
    id: 15,
    name: 'CHIKMAGALUR',
    state: 'Karnataka',
    region: 'Hills',
    tagline: 'Mullayanagiri & Coffee Country',
    stars: 5,
    elevation: '1,090 m',
    temp: '22°C',
    lat: 13.31,
    lng: 75.77,
    highlights: 'Mullayanagiri Peak • Baba Budangiri • Hebbe Falls',
    nearby: ['Belur Temples (38 km)', 'Halebidu Hoysala (50 km)', 'Kudremukh (100 km)', 'Kemmangundi (55 km)'],
    image: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=800&q=85',
    description: 'Birthplace of Indian coffee, highest mountain peak of Karnataka, and lush private estate heritage stays.',
  },
];



// Removed imports (no longer used by this design):
// ScrollReveal, EditorialBackgroundElements, RoyalOrnamentDivider,
// IndianJaaliBorder, RoyalBackgroundCurves, IndianArtBackground

/* Design tokens (Havanza palette) */
const CREAM = '#FBF1E1';
const ESPRESSO = '#43322D';
const ORANGE = '#E8651A';
const CARD_COLORS = ['#A8E86B', '#FF9F5A', '#FFD966', '#6CCBF5'];

const FONT_DISPLAY = "'Playfair Display', Georgia, serif";
const FONT_SCRIPT = "'Yellowtail', cursive";
const FONT_BODY = "'DM Sans', system-ui, sans-serif";

const NORTH_FILTERS = [
  { key: 'all', label: 'All north' },
  { key: 'Himalayas', label: 'Himalayas & valleys' },
  { key: 'Heritage', label: 'Royal heritage' },
  { key: 'Spiritual', label: 'Spiritual ghats' },
];

const SOUTH_FILTERS = [
  { key: 'all', label: 'All south' },
  { key: 'Hills', label: 'Western Ghats & hills' },
  { key: 'Backwaters', label: 'Backwaters' },
  { key: 'Coastal', label: 'Beaches' },
  { key: 'Heritage', label: 'Temples & palaces' },
];

function CircleButton({ onClick, label, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="w-9 h-9 rounded-full border flex items-center justify-center transition-colors hover:text-[#FBF1E1] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
      style={{ borderColor: ESPRESSO, color: ESPRESSO, outlineColor: ORANGE }}
      onMouseEnter={(e) => (e.currentTarget.style.background = ESPRESSO)}
      onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
    >
      {children}
    </button>
  );
}

export default function DestinationSection() {
  const [selectedCircuit, setSelectedCircuit] = useState('north');
  const [activeFilter, setActiveFilter] = useState('all');
  const [activeModalPlace, setActiveModalPlace] = useState(null);
  const carouselRef = useRef(null);

  const currentCircuitList =
    selectedCircuit === 'north' ? NORTH_INDIA_ROUTE : SOUTH_INDIA_ROUTE;

  const filters = selectedCircuit === 'north' ? NORTH_FILTERS : SOUTH_FILTERS;

  const filteredPlaces = currentCircuitList.filter((place) => {
    if (activeFilter === 'all') return true;
    return place.region.toLowerCase() === activeFilter.toLowerCase();
  });

  const scrollBy = (dir) => {
    carouselRef.current?.scrollBy({ left: dir * 330, behavior: 'smooth' });
  };

  const handleCircuitChange = (circuit) => {
    setSelectedCircuit(circuit);
    setActiveFilter('all');
    carouselRef.current?.scrollTo({ left: 0 });
  };

  return (
    <section
      className="relative px-4 sm:px-8 lg:px-14 py-16 sm:py-24 overflow-hidden"
      style={{ background: CREAM, color: ESPRESSO, fontFamily: FONT_BODY }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Playfair+Display:ital,wght@0,500;1,400;1,500&family=Yellowtail&display=swap');
      `}</style>

      <div className="max-w-7xl mx-auto">
        {/* ------------------------------------------------------------- */}
        {/* HEADER                                                         */}
        {/* ------------------------------------------------------------- */}
        <p
          className="text-2xl sm:text-3xl -mb-1"
          style={{ fontFamily: FONT_SCRIPT, color: ORANGE }}
        >
          Rich &amp; Cozy
        </p>

        <div className="flex items-center gap-4 sm:gap-6">
          <h2
            className="italic text-4xl sm:text-5xl lg:text-6xl leading-tight shrink-0"
            style={{ fontFamily: FONT_DISPLAY, fontWeight: 500 }}
          >
            Our Top destinations
          </h2>
          <span
            className="hidden sm:block flex-1 h-px"
            style={{ background: `${ESPRESSO}55` }}
          />
          <div className="hidden sm:flex items-center gap-2 ml-auto sm:ml-0">
            <CircleButton onClick={() => scrollBy(-1)} label="Scroll left">
              <ChevronLeft className="w-4 h-4" />
            </CircleButton>
            <CircleButton onClick={() => scrollBy(1)} label="Scroll right">
              <ChevronRight className="w-4 h-4" />
            </CircleButton>
          </div>
        </div>

        <p className="mt-4 max-w-xl text-sm sm:text-[15px] leading-relaxed opacity-80">
          Himalayan summits, desert palaces and quiet southern backwaters.
          Thirty handpicked stays, ready to be booked.
        </p>

        {/* Circuit switcher + directory link */}
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <div
            className="p-1 rounded-full border flex items-center gap-1"
            style={{ borderColor: ESPRESSO }}
          >
            {[
              { key: 'north', label: 'North circuit' },
              { key: 'south', label: 'South circuit' },
            ].map((c) => {
              const active = selectedCircuit === c.key;
              return (
                <button
                  key={c.key}
                  type="button"
                  onClick={() => handleCircuitChange(c.key)}
                  className="px-5 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer"
                  style={{
                    background: active ? ESPRESSO : 'transparent',
                    color: active ? CREAM : ESPRESSO,
                  }}
                >
                  {c.label}
                </button>
              );
            })}
          </div>

          <Link
            to="/destinations"
            className="group inline-flex items-center gap-2 pl-5 pr-4 py-2.5 rounded-full text-sm font-medium transition-transform hover:-translate-y-0.5"
            style={{ background: ESPRESSO, color: CREAM }}
          >
            View full directory
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>

          {/* mobile arrows */}
          <div className="flex sm:hidden items-center gap-2 ml-auto">
            <CircleButton onClick={() => scrollBy(-1)} label="Scroll left">
              <ChevronLeft className="w-4 h-4" />
            </CircleButton>
            <CircleButton onClick={() => scrollBy(1)} label="Scroll right">
              <ChevronRight className="w-4 h-4" />
            </CircleButton>
          </div>
        </div>

        {/* ------------------------------------------------------------- */}
        {/* FILTERS                                                        */}
        {/* ------------------------------------------------------------- */}
        <div className="mt-8 flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {filters.map((tab) => {
            const active = activeFilter.toLowerCase() === tab.key.toLowerCase();
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveFilter(tab.key)}
                className="shrink-0 px-4 py-1.5 rounded-full text-sm border transition-colors cursor-pointer"
                style={{
                  background: active ? ORANGE : 'transparent',
                  color: active ? '#fff' : ESPRESSO,
                  borderColor: active ? ORANGE : `${ESPRESSO}66`,
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* ------------------------------------------------------------- */}
        {/* CARDS                                                          */}
        {/* ------------------------------------------------------------- */}
        <div
          ref={carouselRef}
          className="mt-8 flex items-stretch gap-5 overflow-x-auto pb-4 snap-x [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {filteredPlaces.map((place, i) => {
            const bg = CARD_COLORS[i % CARD_COLORS.length];
            return (
              <motion.article
                key={`${selectedCircuit}-${place.id}`}
                whileHover={{ y: -6 }}
                onClick={() => setActiveModalPlace(place)}
                className="snap-start w-[280px] sm:w-[310px] shrink-0 rounded-sm p-3 flex flex-col cursor-pointer"
                style={{ background: bg }}
              >
                {/* Photo */}
                <div className="relative aspect-[4/3.4] overflow-hidden bg-black/10">
                  <img
                    src={place.image}
                    alt={place.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>

                {/* Tag row */}
                <div className="mt-2 flex items-center justify-between text-xs font-medium">
                  <span>{place.region}</span>
                  <span>{place.state}</span>
                </div>

                {/* Title + elevation */}
                <div className="mt-5 flex items-end justify-between gap-3">
                  <h3
                    className="italic text-2xl leading-[1.05] capitalize"
                    style={{ fontFamily: FONT_DISPLAY }}
                  >
                    {place.name.toLowerCase()}
                  </h3>
                  <span className="text-sm whitespace-nowrap">
                    {place.temp}
                    <span className="text-[10px] opacity-70"> Â· {place.elevation}</span>
                  </span>
                </div>

                <p
                  className="mt-1 text-xl leading-none"
                  style={{ fontFamily: FONT_SCRIPT, color: ESPRESSO }}
                >
                  {place.tagline}
                </p>

                {/* Stars */}
                <div className="mt-3 flex items-center gap-0.5">
                  {Array.from({ length: place.stars }).map((_, s) => (
                    <Star key={s} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>

                {/* Nearby */}
                <div className="mt-4 pt-3 border-t" style={{ borderColor: `${ESPRESSO}40` }}>
                  <span className="text-xs font-medium flex items-center gap-1 mb-2">
                    <MapPin className="w-3 h-3" />
                    Nearby
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {place.nearby.slice(0, 3).map((near) => (
                      <span
                        key={near}
                        className="text-[11px] px-2 py-0.5 rounded-full"
                        style={{ background: 'rgba(255,255,255,0.55)' }}
                      >
                        {near}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Inquiry */}
                <a
                  href={getWhatsAppBookingUrl(
                    `Hello Country Holidays Hotels & Resorts, I would like to make an inquiry about booking a stay in ${place.name} (${place.state}). Please share available packages and rates.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="group mt-5 inline-flex items-center justify-between gap-2 pl-5 pr-4 py-2.5 rounded-full text-sm font-medium transition-transform active:scale-95"
                  style={{ background: ESPRESSO, color: CREAM }}
                >
                  <span className="inline-flex items-center gap-2">
                    <MessageCircle className="w-4 h-4" />
                    Inquire on WhatsApp
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </motion.article>
            );
          })}

          {filteredPlaces.length === 0 && (
            <p className="py-10 text-sm opacity-70">
              No stays in this category yet. Pick another filter above.
            </p>
          )}
        </div>
      </div>

      {/* --------------------------------------------------------------- */}
      {/* MODAL                                                            */}
      {/* --------------------------------------------------------------- */}
      <AnimatePresence>
        {activeModalPlace && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 backdrop-blur-sm"
            style={{ background: `${ESPRESSO}d9` }}
            onClick={() => setActiveModalPlace(null)}
          >
            <motion.div
              initial={{ scale: 0.94, y: 24, rotate: -1 }}
              animate={{ scale: 1, y: 0, rotate: 0 }}
              exit={{ scale: 0.94, y: 24 }}
              role="dialog"
              aria-modal="true"
              aria-label={activeModalPlace.name}
              className="relative w-full max-w-2xl overflow-hidden rounded-sm shadow-2xl"
              style={{ background: CREAM, color: ESPRESSO, fontFamily: FONT_BODY }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Image */}
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <img
                  src={activeModalPlace.image}
                  alt={activeModalPlace.name}
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(to top, ${ESPRESSO}e6 0%, ${ESPRESSO}33 45%, transparent 100%)`,
                  }}
                />
                <button
                  type="button"
                  onClick={() => setActiveModalPlace(null)}
                  aria-label="Close"
                  className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center cursor-pointer"
                  style={{ background: CREAM, color: ESPRESSO }}
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="absolute bottom-4 left-6 right-6" style={{ color: CREAM }}>
                  <p className="text-sm opacity-90 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    {activeModalPlace.state}
                  </p>
                  <h3
                    className="italic text-3xl sm:text-4xl capitalize"
                    style={{ fontFamily: FONT_DISPLAY }}
                  >
                    {activeModalPlace.name.toLowerCase()}
                  </h3>
                  <p
                    className="text-2xl leading-none"
                    style={{ fontFamily: FONT_SCRIPT, color: '#FFD966' }}
                  >
                    {activeModalPlace.tagline}
                  </p>
                </div>
              </div>

              {/* Body */}
              <div className="p-6 sm:p-8 space-y-6 max-h-[50vh] overflow-y-auto">
                <p className="text-[15px] leading-relaxed opacity-85">
                  {activeModalPlace.description}
                </p>

                {/* Facts in pastel tiles */}
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: 'Climate', value: activeModalPlace.temp, icon: Thermometer, bg: CARD_COLORS[0] },
                    { label: 'Altitude', value: activeModalPlace.elevation, icon: Mountain, bg: CARD_COLORS[1] },
                    { label: 'Region', value: activeModalPlace.region, icon: MapPin, bg: CARD_COLORS[2] },
                  ].map(({ label, value, icon: Icon, bg }) => (
                    <div
                      key={label}
                      className="p-3 rounded-sm text-center"
                      style={{ background: bg }}
                    >
                      <Icon className="w-4 h-4 mx-auto mb-1" />
                      <span className="block text-[11px] opacity-70">{label}</span>
                      <span
                        className="block italic text-lg leading-tight"
                        style={{ fontFamily: FONT_DISPLAY }}
                      >
                        {value}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Nearby */}
                <div>
                  <h4
                    className="text-2xl mb-2"
                    style={{ fontFamily: FONT_SCRIPT, color: ORANGE }}
                  >
                    Day trips nearby
                  </h4>
                  <ul>
                    {activeModalPlace.nearby.map((near) => (
                      <li
                        key={near}
                        className="flex items-center gap-3 py-2.5 border-t text-sm"
                        style={{ borderColor: `${ESPRESSO}33` }}
                      >
                        <Navigation className="w-3.5 h-3.5 shrink-0" style={{ color: ORANGE }} />
                        {near}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer */}
                <div
                  className="pt-4 border-t flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                  style={{ borderColor: `${ESPRESSO}33` }}
                >
                  <span className="text-xs opacity-70 max-w-xs">
                    Highlights: {activeModalPlace.highlights}
                  </span>
                  <a
                    href={getWhatsAppBookingUrl(
                      `Hello Country Holidays Hotels & Resorts, I would like to enquire about booking a stay in ${activeModalPlace.name} (${activeModalPlace.state}). Please share availability, luxury room options & tariff.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group shrink-0 inline-flex items-center gap-2 pl-6 pr-5 py-3 rounded-full text-sm font-medium transition-transform hover:-translate-y-0.5"
                    style={{ background: ESPRESSO, color: CREAM }}
                  >
                    <MessageCircle className="w-4 h-4" />
                    Inquire on WhatsApp
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}