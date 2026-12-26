export const ADDRESS = '145/1, Kalipada Mukherjee Rd, Behala, Kolkata, West Bengal 700008';
export const DIRECTIONS_URL = 'https://www.google.com/maps/dir/?api=1&destination=A+Reevive+Fitness+Studio+145/1+Kalipada+Mukherjee+Rd+Behala+Kolkata+700008';
export const WHATSAPP_NUMBER = '917044086740';
export const WHATSAPP_CHAT_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hi A Reevive Fitness Studio! I'd like to know more about memberships & a free trial."
)}`;
export const INSTAGRAM_URL = 'https://www.instagram.com/areevivefitness04?utm_source=ig_web_button_share_sheet&jplx=ZDNlZDc0MzIxNw==';
export const FACEBOOK_URL = 'https://www.facebook.com/profile.php?id=61594449223042';
export const GOOGLE_MAPS_URL = 'https://maps.app.goo.gl/kjV61i77omsCfR4d7';
export const STUDIO_RATING = '5.0';
export const STUDIO_REVIEW_COUNT = 19;
// To auto-sync live Google Reviews: set this to '/api/google-reviews' (using api/google-reviews.js + Google Places API key)
// or a live JSON feed URL (e.g. Featurable). When empty, verified reviews below are displayed.
export const REVIEWS_FEED_URL = '';

export const PROGRAM_GROUPS = [
  {
    id: 'equipment',
    code: '01',
    title: 'Modern Equipment Floor',
    services: [
      {
        name: 'Modern Strength & Equipment',
        intensity: 100,
        intensityLabel: 'High · Progressive Overload',
        ideal: 'Strength & Muscle Building',
        desc: 'Modern, well-maintained strength machines and free weights across a very efficient gym floor built for steady, safe progression.',
        image: '/images/Modern-Strength-Equipment.webp'
      },
      {
        name: 'Advanced Conditioning Floor',
        intensity: 100,
        intensityLabel: 'High · Total-Body Power',
        ideal: 'Next-Level Goals',
        desc: 'Advanced workout equipment and structured conditioning blocks for members taking their fitness performance to the next level.',
        image: '/images/Advanced-Conditioning-Floor.webp'
      },
      {
        name: 'Cardio & Stamina Training',
        intensity: 100,
        intensityLabel: 'Moderate–High · Endurance',
        ideal: 'Heart Health & Stamina',
        desc: 'Consistent cardiovascular conditioning routines tailored to your pace to elevate daily stamina, energy, and overall health.',
        image: '/images/Cardio-Stamina-Training.webp'
      }
    ]
  },
  {
    id: 'training',
    code: '02',
    title: 'Personalized Coaching',
    services: [
      {
        name: 'Personalized Routine Design',
        intensity: 100,
        intensityLabel: 'Tailored · Lifestyle Matched',
        ideal: 'Every Individual',
        desc: 'Because your fitness journey deserves more than just a crowd, our trainers build customized routines around your body, schedule, and goals.',
        image: '/images/Personal-Training.webp'
      },
      {
        name: 'Certified Trainer Guidance',
        intensity: 100,
        intensityLabel: 'Guided · Form & Safety',
        ideal: 'Consistent Results',
        desc: 'Work alongside certified, experienced trainers who teach proper posture, monitor progression, and celebrate every milestone with you.',
        image: '/images/Certified-Trainer-Guidance.webp'
      },
      {
        name: 'Active Fitness (All Ages Welcome)',
        intensity: 100,
        intensityLabel: 'Dynamic · Strength & Energy',
        ideal: 'Working Adults',
        desc: 'Energizing strength, conditioning, and posture-focused sessions designed to counter busy workdays and build sustainable fitness.',
        image: '/images/Active-Fitness-All-Ages.webp'
      },
    ]
  },
  {
    id: 'comfort',
    code: '03',
    title: 'Amenities & Membership',
    services: [
      {
        name: 'Individual Locker Facilities',
        intensity: 100,
        intensityLabel: 'Convenience · Organised Storage',
        ideal: 'Before & After Every Workout',
        desc: 'Keep your personal belongings organised in individual, numbered lockers while you train. Enjoy a dedicated space to store your gym essentials, bags and clothing, so you can focus on your workout without worrying about your belongings.',
        image: '/images/locker-room.webp'
      },
      {
        name: 'Reasonable Membership Rates',
        intensity: 100,
        intensityLabel: 'Value · Accessible Fitness',
        ideal: 'Behala Locals',
        desc: 'Modern equipment and certified, experienced trainers delivered at a very reasonable rate—praised directly in our Google reviews.',
        image: '/images/Reasonable-Membership-Rates.webp'
      },
      {
        name: 'Well-Maintained Ambience',
        intensity: 100,
        intensityLabel: 'Welcoming · Courteous Vibe',
        ideal: 'Motivating Atmosphere',
        desc: 'A clean, beautiful ambience paired with good behaviour and supportive staff that celebrates every step toward better health.',
        image: '/images/Well-Maintained-Ambience.webp'
      }
    ]
  }
];

export const ALL_SERVICES = PROGRAM_GROUPS.flatMap(g =>
  g.services.map(s => ({ ...s, groupId: g.id, groupCode: g.code, groupTitle: g.title }))
);

export const BLUEPRINT_GOALS = [
  {
    id: 'starter',
    label: 'Start Your Fitness Journey',
    days: [
      { day: 'MON', primary: 'Beginner Onboarding', sub: 'Machine Setup & Form Basics' },
      { day: 'TUE', primary: 'Cardio & Stamina', sub: 'Guided Pace Endurance' },
      { day: 'WED', primary: 'Modern Strength', sub: 'Upper Body Fundamentals' },
      { day: 'THU', primary: 'Active Recovery', sub: 'Light Mobility & Stretch' },
      { day: 'FRI', primary: 'Modern Strength', sub: 'Lower Body & Core Base' },
      { day: 'SAT', primary: 'Trainer Check-In', sub: 'Routine Review & Progress' },
      { day: 'SUN', primary: 'Rest & Recharge', sub: 'Lifestyle Recovery Day' }
    ]
  },
  {
    id: 'nextlevel',
    label: 'Next-Level Strength & Goals',
    days: [
      { day: 'MON', primary: 'Modern Strength', sub: 'Push Day (Chest & Shoulders)' },
      { day: 'TUE', primary: 'Modern Strength', sub: 'Pull Day (Back & Biceps)' },
      { day: 'WED', primary: 'Certified Trainer', sub: 'Leg Power & Form Check' },
      { day: 'THU', primary: 'Advanced Conditioning', sub: 'Core & Metabolic Output' },
      { day: 'FRI', primary: 'Next-Level Progression', sub: 'Upper Hypertrophy Split' },
      { day: 'SAT', primary: 'Full-Body Circuit', sub: 'Stamina & Goal Tracking' },
      { day: 'SUN', primary: 'Rest & Recharge', sub: 'Recovery & Mobility' }
    ]
  },
  {
    id: 'couple',
    label: 'Couple Training Routine',
    days: [
      { day: 'MON', primary: 'Couple Training', sub: 'Synchronized Full-Body Start' },
      { day: 'TUE', primary: 'Cardio & Stamina', sub: 'Partner Pace Intervals' },
      { day: 'WED', primary: 'Modern Strength', sub: 'Tailored Partner Splits' },
      { day: 'THU', primary: 'Efficiency Circuit', sub: 'Core & Conditioning' },
      { day: 'FRI', primary: 'Couple Training', sub: 'Strength & Motivation Day' },
      { day: 'SAT', primary: 'Certified Trainer', sub: 'Weekly Couple Goal Check' },
      { day: 'SUN', primary: 'Rest & Recharge', sub: 'Active Walk & Recovery' }
    ]
  },
  {
    id: 'longevity',
    label: 'Active Longevity (All Ages Welcome)',
    days: [
      { day: 'MON', primary: 'Longevity & Mobility', sub: 'Joint-Friendly Strength' },
      { day: 'TUE', primary: 'Cardio & Stamina', sub: 'Low-Impact Heart Health' },
      { day: 'WED', primary: 'Personalized Routine', sub: 'Posture & Core Stability' },
      { day: 'THU', primary: 'Active Recovery', sub: 'Flexibility & Balance' },
      { day: 'FRI', primary: 'Longevity & Mobility', sub: 'Functional Everyday Strength' },
      { day: 'SAT', primary: 'Certified Trainer', sub: 'Guided Pace Progression' },
      { day: 'SUN', primary: 'Rest & Recharge', sub: 'Restorative Day' }
    ]
  },
  {
    id: 'lifestyle',
    label: 'Efficient Lifestyle Fitness',
    days: [
      { day: 'MON', primary: 'Efficiency Circuit', sub: 'Full-Body Modern Machines' },
      { day: 'TUE', primary: 'Cardio & Stamina', sub: 'Energizing Endurance Block' },
      { day: 'WED', primary: 'Personalized Routine', sub: 'Targeted Strength Session' },
      { day: 'THU', primary: 'Active Recovery', sub: 'Core & Mobility Reset' },
      { day: 'FRI', primary: 'Advanced Conditioning', sub: 'High-Efficiency Finish' },
      { day: 'SAT', primary: 'Solo Workout', sub: 'Flexible Weekend Session' },
      { day: 'SUN', primary: 'Rest & Recharge', sub: 'Clean Recovery' }
    ]
  }
];

export const BLUEPRINT_TIMES = [
  { id: 'morning', label: 'Morning (From 6 AM)', modalVal: 'Morning (From 6:00 AM)', note: 'Start fresh at 6:00 AM and refresh in our clean shower facilities before your workday.' },
  { id: 'midday', label: 'Midday / Afternoon', modalVal: 'Midday / Afternoon', note: 'Relaxed daytime pacing with plenty of space and attentive coaching.' },
  { id: 'evening', label: 'Evening Session', modalVal: 'Evening Session', note: 'Unwind after work in a motivating ambience with personalized trainer support.' }
];

export const BLUEPRINT_LEVELS = [
  { id: 'Beginner', desc: 'Welcoming onboarding, clear form coaching & comfortable pacing.' },
  { id: 'Intermediate', desc: 'Structured progression across modern equipment & tailored routines.' },
  { id: 'Next-Level', desc: 'Goal-driven splits, advanced conditioning & certified trainer tracking.' }
];

export const VERIFIED_REVIEWS = [
  {
    tag: 'Certified Trainers & Reasonable Rate',
    quote: '“A very efficient gym center with all the modern equipments and certified, experienced trainers at a very reasonable rate.”',
    author: 'Subir Sarkar · Local Guide (137 reviews · 304 photos)',
    context: '3 weeks ago · 5.0 ★ Google Review · Owner Replied',
    shortPreview: '“A very efficient gym center with all the modern equipments and certified, experienced trainers…”'
  },
  {
    tag: 'Beginner to Next-Level Goals',
    quote: '“A perfect place for anyone looking to start their fitness journey or take their fitness goals to the next level.... Highly recommended...Keep up the great work. 💪”',
    author: 'Ankush Peterson · 5 reviews',
    context: '2 weeks ago · 5.0 ★ Google Review · Owner Replied',
    shortPreview: '“A perfect place for anyone looking to start their fitness journey or take their fitness goals to the next level…”'
  },
  {
    tag: 'Well-Maintained & Advanced Equipment',
    quote: '“Amazing gym we\'ll maintained and advanced equipments. Very good experience ☺️”',
    author: 'SUKHENDU PRAMANICK · 1 review',
    context: '3 weeks ago · 5.0 ★ Google Review · Owner Replied',
    shortPreview: '“Amazing gym we\'ll maintained and advanced equipments. Very good experience ☺️”'
  }
];

export const WAVE_DATA = {
  Mon: [40, 62, 72, 50, 32, 24, 20, 22, 26, 34, 48, 66, 78, 82, 68, 50, 34],
  Tue: [38, 58, 68, 46, 30, 22, 20, 22, 26, 32, 46, 62, 76, 80, 66, 48, 32],
  Wed: [42, 64, 74, 52, 32, 24, 20, 22, 28, 34, 50, 68, 80, 84, 70, 52, 34],
  Thu: [36, 56, 66, 44, 28, 22, 20, 22, 26, 32, 44, 60, 74, 78, 64, 46, 30],
  Fri: [40, 60, 70, 48, 30, 24, 22, 24, 28, 36, 48, 66, 78, 82, 68, 48, 30],
  Sat: [44, 66, 76, 64, 48, 36, 28, 26, 30, 36, 48, 62, 72, 68, 54, 40, 28],
  Sun: [34, 54, 66, 58, 42, 30, 24, 22, 24, 28, 36, 48, 56, 50, 38, 28, 20]
};

export const WAVE_HOURS = [
  '6 AM', '7 AM', '8 AM', '9 AM', '10 AM', '11 AM',
  '12 PM', '1 PM', '2 PM', '3 PM', '4 PM', '5 PM',
  '6 PM', '7 PM', '8 PM', '9 PM', '10 PM'
];

export const FULL_DAY_NAMES = {
  Mon: 'Monday', Tue: 'Tuesday', Wed: 'Wednesday',
  Thu: 'Thursday', Fri: 'Friday', Sat: 'Saturday', Sun: 'Sunday'
};

export function getWaveStatus(val) {
  if (val >= 75) return 'Active evening energy · Motivating floor';
  if (val >= 50) return 'Steady rhythm · Personalized trainer support';
  if (val >= 30) return 'Fresh & uncrowded · Ideal for solo or couple sessions';
  return 'Calmest window · Zero wait on advanced equipment';
}

export function buildSmoothPath(points) {
  if (!points.length) return '';
  let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i === 0 ? i : i - 1];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2 < points.length ? i + 2 : i + 1];

    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = Math.min(205, Math.max(20, p1.y + (p2.y - p0.y) / 6));
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = Math.min(205, Math.max(20, p2.y - (p3.y - p1.y) / 6));

    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }
  return d;
}

export const OFFERS = [
  {
    id: 'membership',
    tag: 'Membership Plans',
    discount: 15,
    headline: 'Flat 15% Off',
    target: 'On all membership plans',
    desc: 'Make A Reevive Fitness Studio your regular routine and save on every membership plan — modern equipment, clean shower facilities and flexible payment options included.',
    perks: [
      'Applies to all membership plans',
      'Modern, well-maintained equipment floor',
      'Clean shower facilities',
      'Flexible payment options',
    ],
    cta: 'Claim 15% Off Membership',
    service: 'Membership Plan – 15% Off',
  },
  {
    id: 'personal-training',
    tag: 'Personal Training',
    discount: 20,
    headline: 'Flat 20% Off',
    target: 'On personal training packages',
    desc: 'Train one-on-one with certified trainers who build a routine around your goal, your pace and your experience level — and pay less for the whole package.',
    perks: [
      'Applies to personal training packages',
      'Certified trainer attention',
      'Routine designed around your goal',
      'Beginner-friendly, at any age',
    ],
    cta: 'Claim 20% Off Training',
    service: 'Personal Training Package – 20% Off',
  },
];

export const OFFERS_NOTE = 'Book a free trial pass or visit the studio to confirm current offer details.';


// ---------------------------------------------------------------------------
// Services section (shown right after Offers)
// Cards appear left → right in this order. To add photos for each service:
//   1. Put each photo inside  public/images/services/
//   2. Use lightweight .webp images (run `python scripts/optimize-images.py` if
//      you drop raw .png or .jpg files) matching the `image` field below.
// Landscape photos (around 1000 x 625 px, 16:10 or 4:3) fit the cards best.
// Until a photo exists, the card automatically shows a themed studio visual.
// ---------------------------------------------------------------------------
export const SERVICES = [
  {
    id: 'hyrox',
    code: '01',
    category: 'performance',
    tag: 'Hybrid Endurance',
    name: 'Hyrox',
    image: '/images/services/hyrox.webp',
    intensity: 100,
    focusLabel: 'Race Pace · Sled & Erg',
    desc: 'Race-ready functional conditioning combining running intervals with sled pushes, rowing, ski ergs, and loaded carries.',
    highlights: ['Functional Stations', 'Endurance & Pacing'],
  },
  {
    id: 'crossfit',
    code: '02',
    category: 'performance',
    tag: 'Functional Fitness',
    name: 'CrossFit',
    image: '/images/services/crossfit.webp',
    intensity: 100,
    focusLabel: 'High Output · Functional',
    desc: 'Constantly varied, high-energy workouts blending barbell strength, bodyweight movement, and metabolic conditioning.',
    highlights: ['Barbell & Conditioning', 'Scaled to All Levels'],
  },
  {
    id: 'strength-conditioning',
    code: '03',
    category: 'performance',
    tag: 'Power & Physique',
    name: 'Strength Conditioning',
    image: '/images/services/strength-conditioning.webp',
    intensity: 100,
    focusLabel: 'Progressive · Overload',
    desc: 'Structured progressive overload, compound lifts, and conditioning blocks built for durable strength and lean muscle.',
    highlights: ['Progressive Overload', 'Certified Form Coaching'],
  },
  {
    id: 'hiit',
    code: '04',
    category: 'performance',
    tag: 'Metabolic Burn',
    name: 'HIIT',
    image: '/images/services/hiit.webp',
    intensity: 100,
    focusLabel: 'Max Burn · Intervals',
    desc: 'High-intensity interval training sessions engineered to accelerate fat loss, cardiovascular stamina, and daily energy.',
    highlights: ['High Calorie Output', 'Time-Efficient Blocks'],
  },
  {
    id: 'athlete-skill-upgrade',
    code: '05',
    category: 'skill',
    tag: 'Sports Performance',
    name: 'Athlete Skill Upgrade',
    image: '/images/services/athlete-skill-upgrade.webp',
    intensity: 100,
    focusLabel: 'Speed · Agility · Skill',
    desc: 'Targeted agility, speed, explosiveness, footwork, and movement mechanics to elevate competitive athletic performance.',
    highlights: ['Agility & Footwork', 'Explosive Power'],
  },
  {
    id: 'couple-membership',
    code: '06',
    category: 'skill',
    tag: 'Couple Membership',
    name: 'Couple-Friendly Membership Plan',
    image: '/images/services/couple-membership.webp',
    intensity: 100,
    focusLabel: 'Together · Fitness & Wellness',
    desc: 'Enjoy your fitness journey together with exclusive couple-friendly membership plans designed to keep both partners motivated, active, and consistent.',
    highlights: ['Exclusive Couple Benefits', 'Train Together & Stay Motivated'],
  },
  {
    id: 'personalised-nutrition',
    code: '07',
    category: 'recovery',
    tag: 'Custom Diet Plan',
    name: 'Personalised Nutrition Chart',
    image: '/images/services/personalised-nutrition.webp',
    intensity: 100,
    focusLabel: 'Tailored · Macro Strategy',
    desc: 'Practical, personalised meal charts and macro guidance aligned to your body goals, routine, and dietary preferences.',
    highlights: ['Goal-Matched Macros', 'Sustainable Routine'],
  },
  {
    id: 'zumba',
    code: '08',
    category: 'mind-rhythm',
    tag: 'Dance Cardio',
    name: 'Zumba',
    image: '/images/services/zumba.webp',
    intensity: 100,
    focusLabel: 'Rhythm · Cardio Flow',
    desc: 'Upbeat, rhythm-driven dance fitness sessions that boost cardiovascular endurance, burn calories, and lift your mood.',
    highlights: ['Full-Body Cardio', 'Energizing Group Vibe'],
  },
  {
    id: 'yoga-meditation',
    code: '09',
    category: 'mind-rhythm',
    tag: 'Mind & Mobility',
    name: 'Yoga with Meditation',
    image: '/images/services/yoga-meditation.webp',
    intensity: 100,
    focusLabel: 'Mobility · Breath & Calm',
    desc: 'Guided asanas, posture flow, breathwork, and meditation to restore flexibility, joint ease, and mental clarity.',
    highlights: ['Breathwork & Calm', 'Flexibility & Posture'],
  },
];


// ---------------------------------------------------------------------------
// Trainers section (shown right after the Programs section)
// Cards appear left → right in this order. Every card uses the same layout.
// ---------------------------------------------------------------------------
export const TRAINERS = [
  {
    id: 'subhojyoti-das',
    name: 'Subhojyoti Das',
    role: 'Trainer',
    image: '/images/subhojyoti-das.webp',
    badge: { value: '4+', label: 'Years' },
    expertise: ['Weight Loss Management', 'Fat Loss Management'],
    service: 'Training with Subhojyoti Das',
  },
  {
    id: 'ayan-karmokar',
    name: 'Ayan Karmokar',
    role: 'Coach',
    image: '/images/ayan-karmokar.webp',
    badge: { value: '13+', label: 'Years' },
    expertise: ['CPR & First Aid', 'Medical Supervision'],
    service: 'Coaching with Ayan Karmokar',
  },
  {
    id: 'tonmoy-biswas',
    name: 'Tonmoy Biswas',
    role: 'K11 Certified APT-Pro',
    image: '/images/tonmoy-biswas.webp',
    badge: { value: 'K11', label: 'Certified' },
    expertise: ['Biomechanics', 'Exercise Science', 'Nutrition Strategy', 'First Aid · CPR · AED'],
    service: 'Personal Training with Tonmoy Biswas',
  },
];