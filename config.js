// =========================================================================
// GYM_CONFIG — Rebranded for Titan Fitness (Central Illinois — 5 Locations)
// Safe Demo Mode: phoneTel and smsNumber/whatsappNumber are blank so
// preview clicks never dial or text anyone accidentally.
// =========================================================================

window.GYM_CONFIG = {
  locale: {
    numberFormat: "en-US",
    units: "imperial", // "imperial" (in / lbs)
    ctaMode: "sms",    // US-style inquiry / consult booking
  },

  brand: {
    name: "TITAN FITNESS",
    shortName: "TITAN",
    tagline: "Central Illinois' Premier 24/7, 365 Gym",
    city: "5 Locations · Peoria · Washington · Pekin · Morton · Rantoul",
    heroHeadline: "Train for\nExcellence.",
    heroSubheadline:
      "One keytag opens all 5 Central Illinois 24/7 clubs. Free weights, live Les Mills & boxing classes, childcare, smoothie bar, saunas, and a free 1-hour fitness consultation to start.",
    primaryCta: "Free 1-Hr Consultation",
    secondaryCta: "View Memberships",
  },

  contact: {
    phoneDisplay: "(309) 000-0000",
    phoneTel: "",       // Leave blank in safe demo mode
    smsNumber: "",      // Leave blank in safe demo mode
    whatsappNumber: "", // Optional
    email: "hello@titanfitness24.example",
    address: "HQ: 2924 W Townline Rd, Peoria, IL 61615 (plus 4 IL clubs)",
    hoursWeekday: "Members: Open 24/7, 365 Days (All 5 Locations)",
    hoursWeekend: "Peoria / Pekin / Morton Staffed: Mon–Fri 7a–8p · Sat 8a–4p · Sun 10a–4p",
    mapQuery: "2924 W Townline Rd Peoria IL 61615",
    instagram: "Locally Owned by Chris Cupi · Since 2010",
  },

  stats: [
    { value: "5", label: "24/7 Central IL Clubs" },
    { value: "4.7★", label: "Avg Rating (440+ Reviews)" },
    { value: "365", label: "Days / Year Access" },
    { value: "Free", label: "1-Hr CPT Consultation" },
  ],

  zones: [
    {
      eyebrow: "01 — One Keytag, Five 24/7 Clubs",
      title: "Full strength floor, cardio, and recovery under one roof.",
      description:
        "Train anytime—holidays and weekends included—across Peoria (HQ on Townline Rd), Washington, Pekin, Morton, and Rantoul. Every membership starts with a free 1-hour consultation with a certified personal trainer.",
      highlights: [
        "All-location 24/7 keytag access across Central Illinois",
        "Free weights, machines, cardio & functional training turf",
        "Infrared sauna, tanning, smoothie bar & childcare (select clubs)",
      ],
      image: "assets/training.jpg",
      imageAlt: "Athlete preparing to deadlift a matte black barbell on the strength floor",
    },
    {
      eyebrow: "02 — Live Classes, Boxing & On-Demand",
      title: "More than open gym—classes for every age and pace.",
      description:
        "Drop into live instructor-led Les Mills, boxing, HIIT, yoga, or Fit Over 50 classes—or launch a workout anytime with Fitness on Demand virtual screens. Seniors qualify FREE through SilverSneakers, Renew Active & Tivity.",
      highlights: [
        "Les Mills, Titan Boxing, HIIT & Yoga live formats",
        "Fit Over 50 & free SilverSneakers / Renew Active / Tivity",
        "Military, Firefighter, Law Enforcement & Student rates",
      ],
      image: "assets/studio.jpg",
      imageAlt: "Modern conditioning and group fitness zone with rowing machines, bikes, and kettlebells",
    },
  ],

  // Filterable Locations (corrected addresses!), Classes & Amenities
  // Categories: "Locations", "Classes", "Amenities"
  schedule: [
    { day: "Flagship HQ", time: "4.6★ (202)", name: "Peoria — 2924 W Townline Rd, Peoria, IL 61615", coach: "Sauna · Childcare · Smoothie", category: "Locations", spots: "24/7" },
    { day: "Club #2", time: "4.8★ (164)", name: "Washington — 52 Sunnyland Plaza, Washington, IL 61571", coach: "7,000 sq ft · 24/7 Access", category: "Locations", spots: "24/7" },
    { day: "Club #4 (2023)", time: "4.9★ (65)", name: "Pekin — 3406 Griffin Ave, Pekin, IL 61554", coach: "Infrared Sauna · Childcare", category: "Locations", spots: "24/7" },
    { day: "Club #5", time: "4.6★ (11)", name: "Morton — 1630 N Main St, Morton, IL 61550", coach: "Full Floor · Classes", category: "Locations", spots: "24/7" },
    { day: "Original (2010)", time: "24/7 Club", name: "Rantoul — 1712 E Grove Ave, Rantoul, IL 61866", coach: "Strength · Cardio · Turf", category: "Locations", spots: "24/7" },
    { day: "Group Fitness", time: "Live", name: "Les Mills, HIIT & Yoga Classes", coach: "Included in Silver Plan", category: "Classes", spots: "Schedule" },
    { day: "Combat", time: "Live", name: "Titan Fitness Boxing Classes", coach: "Trainer-Led Conditioning", category: "Classes", spots: "Schedule" },
    { day: "Active Aging", time: "Free w/ Plan", name: "Fit Over 50 · SilverSneakers · Renew Active · Tivity", coach: "Live & Inclusive", category: "Classes", spots: "All Ages" },
    { day: "Virtual", time: "On-Demand", name: "Fitness on Demand & Les Mills Virtual", coach: "Screen-Guided Anytime", category: "Classes", spots: "24/7" },
    { day: "Recovery", time: "On-Site", name: "Infrared Sauna, Tanning & Smoothie Bar", coach: "Varies by Location", category: "Amenities", spots: "Members" },
    { day: "Family", time: "Staffed Hrs", name: "Childcare Services", coach: "Peoria & Pekin Clubs", category: "Amenities", spots: "Silver Plan" },
  ],

  pricing: {
    currency: "$",
    annualDiscountNote: "Save over $120/yr on 12-mo plan",
    plans: [
      {
        name: "Bronze Plan",
        badge: "",
        description: "Essential 24/7 access across all 5 Central Illinois locations. Ask your local club for exact rate.",
        monthly: "Ask Club",
        annualMonthly: "Save $120/yr",
        periodLabel: "· Month-to-month (+$10/mo)",
        annualPeriodLabel: "· 12-mo paid monthly",
        features: [
          "24/7 keytag access to all 5 IL clubs",
          "Free 1-hour fitness consultation",
          "50% off smoothie coupon",
          "Military, first-responder & student rates",
        ],
        cta: "Get Bronze Rate",
      },
      {
        name: "Silver Plan",
        badge: "Most Popular",
        description: "Full access to 24/7 gyms, every live class, childcare (select clubs), and smoothie savings.",
        monthly: "Ask Club",
        annualMonthly: "Save $120/yr",
        periodLabel: "· Flexible term options",
        annualPeriodLabel: "· 12-mo paid monthly",
        features: [
          "Everything in Bronze (all 5 locations)",
          "All Les Mills, Boxing, HIIT & Yoga classes",
          "Childcare (Peoria & Pekin during staffed hrs)",
          "50% off coupon + 10% off future smoothies",
        ],
        cta: "Get Silver Rate",
      },
      {
        name: "Quick Start PT",
        badge: "",
        description: "Jumpstart your routine with three 30-minute, 1-on-1 personal training sessions.",
        monthly: 110,
        annualMonthly: 110,
        periodLabel: "for 3 sessions",
        annualPeriodLabel: "for 3 sessions",
        features: [
          "Three 30-min private 1-on-1 sessions",
          "Learn safe machine & free-weight basics",
          "No payment required until your first day",
          "$10/day guest passes also available",
        ],
        cta: "Claim $110 Quick Start",
      },
    ],
  },

  coaches: [
    {
      initials: "CC",
      name: "Chris Cupi",
      role: "Owner & Founder",
      bio: "Bradley University grad and 20+ year Peoria community member. Started Titan Fitness to build a supportive, excellence-driven 24/7 culture across Central Illinois.",
    },
    {
      initials: "PT",
      name: "Certified Trainers",
      role: "1-on-1 & Small Group",
      bio: "Every new member gets a free 1-hour fitness consultation—plus our $110 Quick Start package (3 private sessions) to kick off with confidence.",
    },
    {
      initials: "50+",
      name: "Inclusive Programs",
      role: "SilverSneakers · Heroes",
      bio: "Free access for eligible SilverSneakers, Renew Active & Tivity members, plus discounts for military, firefighters, law enforcement, and college students.",
    },
  ],

  // Published member quotes from titanfitness24.com
  reviews: [
    {
      quote: "Titan Fitness is the best gym I've ever worked out at.",
      author: "Matt",
      meta: "Titan Fitness Member Since 2018",
    },
    {
      quote: "Titan Fitness is the Premier Gym in Peoria.",
      author: "Basil Wilfong",
      meta: "Titan Fitness Member",
    },
    {
      quote: "I love Fit Over 50 class.",
      author: "Tara",
      meta: "Titan Fitness Peoria · Member Since 2019",
    },
  ],

  footerNote: "© 2026 Titan Fitness · Central Illinois (Peoria, Washington, Pekin, Morton & Rantoul) · Redesign preview.",
};
