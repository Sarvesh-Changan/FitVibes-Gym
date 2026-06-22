// Structured data for FitVibes Gym website to keep React code clean and maintainable.

export const GYM_CONTACT = {
  phone: "+91 90824 90649",
  whatsappNumber: "919082490649",
  email: "info@fitvibesgym.com",
  instagramUrl: "https://www.instagram.com/fitvibesgym_official", // Premium-looking Instagram link
  mapsUrl: "https://maps.google.com/?q=FitVibes+Gym+Gaondevi+Maidan+Near+Fish+Market+Opposite+Station+Road+Kalwa+West+Thane+Maharashtra+400605",
  address: {
    line1: "FitVibes Gym",
    line2: "Gaondevi Maidan, Near Fish Market",
    line3: "Opposite Station Road, Kalwa West",
    line4: "Thane, Maharashtra - 400605",
  },
  hours: "Open Daily: 6:00 AM – 11:00 PM",
};

export const GYM_STATS = [
  { value: "500+", label: "Happy Members", detail: "And growing daily" },
  { value: "4.5★", label: "Google Rating", detail: "Highest in Kalwa" },
  { value: "149+", label: "Google Reviews", detail: "100% verified experiences" },
  { value: "Open Daily", label: "6 AM - 11 PM", detail: "Workouts on your schedule" },
];

export interface AboutCard {
  title: string;
  description: string;
  iconName: string; // Used to pick corresponding Lucide icon dynamically
}

export const ABOUT_FEATURES: AboutCard[] = [
  {
    title: "Premium BodyShape Machines",
    description: "Train on state-of-the-art BodyShape line engineered for flawless biomechanics and smooth resistance curves.",
    iconName: "Cpu",
  },
  {
    title: "Experienced Trainers",
    description: "Get guided by industry-certified personal coaches dedicated to accelerating your growth safely.",
    iconName: "Award",
  },
  {
    title: "Muscle Building",
    description: "Advanced heavy dumbbell zones, rigid barbells, and structural racks to pack on solid high-density muscle mass.",
    iconName: "Flame",
  },
  {
    title: "Fat Loss Programs",
    description: "Highly rigorous, scientifically calculated caloric and physical programs targeting cellular fat reduction.",
    iconName: "TrendingDown",
  },
  {
    title: "Weight Gain Programs",
    description: "Strategic hypertrophy training combined with mass construction nutrition blueprints for concrete size.",
    iconName: "TrendingUp",
  },
  {
    title: "Cardio Zone",
    description: "HIIT treadmills, premium elliptical cross-trainers, and sensory feedback bikes to maximize VO2 Max levels.",
    iconName: "HeartPulse",
  },
  {
    title: "Functional Training",
    description: "Kettlebell protocols, dynamic battle ropes, and agility matrices to build real-world physical output.",
    iconName: "Zap",
  },
  {
    title: "Strength Training",
    description: "Calibrated plates, heavy deadlift platforms, and competition-grade bars to maximize absolute CNS output.",
    iconName: "Activity",
  },
  {
    title: "Affordable Membership",
    description: "Elite premium fitness facilities and luxury equipment without the astronomical price premium.",
    iconName: "Coins",
  },
  {
    title: "Friendly Environment",
    description: "Join an exceptionally supportive, driven fitness brotherhood where everyone pushes you to win.",
    iconName: "Users",
  },
];

export interface EquipmentFeature {
  title: string;
  description: string;
  benefits: string[];
  image: string;
  badge: string;
}

export const PREMIUM_EQUIPMENT: EquipmentFeature[] = [
  {
    title: "Premium Cardio Zone with BodyShape Treadmills",
    description: "Our cardio sanctuary features an immaculate row of high-tech black BodyShape treadmills facing a glossy mirrored wall, enhanced by warm, stylish LED under-mirror amber light strips and pristine, active cooling.",
    benefits: [
      "Ergonomic shock-absorption to minimize joint impact",
      "Interactive status feeds and direct heart-rate monitors",
      "Pristine-grade ventilation and active cooling systems",
      "Side safety panels and robust emergency-stop systems",
    ],
    image: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=1200",
    badge: "CARDIO ZONE",
  },
  {
    title: "Professional-Grade BodyShape Strength Range",
    description: "The crown jewel of FitVibes. Every system is ergonomically contour-mapped to match human body joint axes precisely.",
    benefits: [
      "Smooth uninterrupted physiological movement vectors",
      "Superior joint biomechanics to isolate target muscles",
      "Minimized shear-force on ligaments for maximum safety",
      "Perfect load progression matching real strength curves",
    ],
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=1200",
    badge: "BIOMECHANICS",
  },
];

export interface MembershipPlan {
  id: string;
  duration: string;
  price: string;
  priceNum: number;
  trainerIncluded: boolean;
  highlightText?: string;
  features: string[];
  popular?: boolean;
}

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: "3_months",
    duration: "3 Months",
    price: "₹2,500",
    priceNum: 2500,
    trainerIncluded: false,
    features: [
      "Full Gym Access (All Zones)",
      "Premium BodyShape Machines Access",
      "Free General Trainer Guidance",
      "Modern Shower & Locker Access",
      "Custom Weight Tracking Checks",
    ],
  },
  {
    id: "6_months",
    duration: "6 Months",
    price: "₹4,800",
    priceNum: 4800,
    trainerIncluded: false,
    features: [
      "Full Gym Access (All Zones)",
      "Premium BodyShape Machines Access",
      "Free General Trainer Guidance",
      "Modern Shower & Locker Access",
      "Custom Weight Tracking Checks",
      "In-Body Fat/Muscle Assessment",
    ],
  },
  {
    id: "12_months_regular",
    duration: "12 Months",
    price: "₹9,000",
    priceNum: 9000,
    trainerIncluded: false,
    popular: true,
    highlightText: "MOST POPULAR",
    features: [
      "Full Gym Access (All Zones)",
      "Premium BodyShape Machines Access",
      "Free General Trainer Guidance",
      "Modern Shower & Locker Access",
      "Dedicated Custom Exercise Blueprints",
      "Complimentary Guest Pass (1 / Month)",
      "Bi-Weekly Progress Diagnostics",
    ],
  },
  {
    id: "12_months_pt",
    duration: "12 Months Elite",
    price: "₹12,000",
    priceNum: 12000,
    trainerIncluded: true,
    highlightText: "BEST VALUE PACKAGE",
    features: [
      "Full Gym Access (All Zones)",
      "Premium BodyShape Equipment Priority",
      "1 Month FREE Dedicated Personal Training",
      "100% Customized Nutritional Blueprints",
      "Dedicated Coach Support on WhatsApp",
      "Shower, Steam & Locker Privilege",
      "Premium Body Composition Analysis",
    ],
  },
];

export const CORE_FEATURES_GRID = [
  {
    title: "Premium Equipment",
    description: "Exclusive access to international BodyShape machines designed for flawless resistance curves.",
    detail: "Smooth & Safe Weight Stack",
  },
  {
    title: "Certified Trainers",
    description: "Our elite elite coaches hold international fitness, anatomy, and hyper-custom diet certifications.",
    detail: "Scientific Guidance",
  },
  {
    title: "Affordable Packages",
    description: "Top-tier premium luxury fitness facilities and layout at incredibly fair regional prices.",
    detail: "No Secret Costs",
  },
  {
    title: "Hygienic Environment",
    description: "Continuous disinfection, active air purifiers, organized racks, and pristine private steam/shower areas.",
    detail: "Cleaned Every hour",
  },
  {
    title: "Transformation Programs",
    description: "Goal-specific, result-oriented physical schedules designed to target stubborn visceral fat layer.",
    detail: "Measurable Milestones",
  },
  {
    title: "Supportive Community",
    description: "Train among dedicated athletes, respectful lifters, and a healthy community that fires you up.",
    detail: "Zero Toxic Gym culture",
  },
];

export const GALLERY_PHOTOS = [
  {
    id: 1,
    title: "Strength & Power Zone",
    category: "Equipment",
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 2,
    title: "Dumbbell Assembly Station",
    category: "Equipment",
    image: "https://images.unsplash.com/photo-1637666062717-1c6bcab4a4ed?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 3,
    title: "BodyShape Premium Treadmills",
    category: "BodyShape",
    image: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 4,
    title: "Luxury Gym Floor Vibe",
    category: "Atmosphere",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 5,
    title: "Premium Lat Pulldowns",
    category: "BodyShape",
    image: "https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 6,
    title: "Certified Strength Coaches",
    category: "Atmosphere",
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=800",
  },
];

export interface TransformationItem {
  id: string;
  name: string;
  duration: string;
  weightBefore: string;
  weightAfter: string;
  goalAchieved: string;
  // High quality Unsplash placeholder images representing beautiful fitness progressions
  beforeImage: string;
  afterImage: string;
}

export const TRANSFORMATIONS: TransformationItem[] = [
  {
    id: "trans_1",
    name: "Akash Sharma",
    duration: "4 Months",
    weightBefore: "92 kg",
    weightAfter: "78 kg",
    goalAchieved: "Fat Loss & Core Definition",
    beforeImage: "https://images.unsplash.com/photo-1507398941214-572c25f4b1dc?auto=format&fit=crop&q=80&w=600", // Lean beginning / slight body fat
    afterImage: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=600", // extremely shredded shape
  },
  {
    id: "trans_2",
    name: "Rohan Patil",
    duration: "6 Months",
    weightBefore: "61 kg",
    weightAfter: "75 kg",
    goalAchieved: "Hypertrophy & Heavy Bulk",
    beforeImage: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=600", // Lean tall profile
    afterImage: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=600", // Muscular trainer in blue activewear in front of mirror
  },
  {
    id: "trans_3",
    name: "Priyanka Naik",
    duration: "3 Months",
    weightBefore: "74 kg",
    weightAfter: "60 kg",
    goalAchieved: "Leaning & Athletic Toning",
    beforeImage: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&q=80&w=600", // Female start state
    afterImage: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=600", // female athletic shape
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Aditya Deshmukh",
    rating: 5,
    text: "The BodyShape machines here are absolutely incredible. You literally don't feel any painful friction or joint stress that happens with low-quality equipment in older Kalwa gyms. Plus, the coaches are so professional. 5 stars all the way!",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150",
    role: "Verified Local Reviewer",
  },
  {
    id: 2,
    name: "Saurabh Mhatre",
    rating: 5,
    text: "Transformed myself in 6 months from 84kg to 71kg under the dedicated coaching blueprint. The workout atmosphere is intense and highly motivational. The WhatsApp enquiry was fast to respond, and fees are very affordable for this layout.",
    photo: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=150",
    role: "Elite Member",
  },
  {
    id: 3,
    name: "Sneha Ghadge",
    rating: 5,
    text: "FitVibes offers an exceptionally clean, well-sanitized floor with amazing cardio and functional zones. Love the premium lighting and cinematic vibes here—super safe and highly supportive for women!",
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150",
    role: "Regular Member",
  },
  {
    id: 4,
    name: "Karan Johar",
    rating: 5,
    text: "Best gym near Kalwa Station Road. Superb location, friendly trainer, and highly precise machines. The 12-Month plan is a total steal, with free personal training. I highly recommend FitVibes!",
    photo: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=150",
    role: "Strength Trainer Enthusiast",
  },
];

export interface CoachProfile {
  name: string;
  role: string;
  specialization: string;
  experience: string;
  image: string;
  bio: string;
}

export const GYM_COACHES: CoachProfile[] = [
  {
    name: "Trainer Suraj Mhatre",
    role: "Head Biomechanics & Strength Coach",
    specialization: "Hypertrophy Programming, Macronutrient Customization",
    experience: "7+ Years Certified",
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=600", // Smiling coach in black polo shirt with crossed arms in front of hex dumbbells
    bio: "Suraj is a certified biomechanics specialist who guides athletes with targeted mechanical load configurations on our premium BodyShape lines.",
  },
  {
    name: "Trainer Rohan Patil",
    role: "Hypertrophy & Physique Consultant",
    specialization: "High-Density Muscle Construction, Rigid Progression Guides",
    experience: "5+ Years Certified",
    image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=600", // Muscular trainer in blue t-shirt posing in front of mirror
    bio: "Rohan applies extreme physical coaching protocols, guiding high-intensity sets and calibrating diet structures to construct athletic frames.",
  },
];
