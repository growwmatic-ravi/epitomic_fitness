export interface NavLinkConfig {
  label: string;
  href: string;
}

export interface CertificationItem {
  acronym: string;
  fullName: string;
}

export interface FiveMPillar {
  number: string;
  title: string;
  description: string;
}

export interface ProgrammeTrack {
  id: string;
  tabLabel: string;
  eyebrow: string;
  title: string;
  description: string;
  bullets: string[];
  ctaLabel: string;
  whatsappMessage: string;
}

export interface CoachingFormat {
  id: 'ahmedabad' | 'online';
  regionLabel: string;
  title: string;
  descriptionDesktop: string;
  descriptionMobile: string;
  bulletsDesktop: string[];
  bulletsMobile: string[];
  ctaLabel: string;
  whatsappMessage: string;
}

export interface FocusTrack {
  eyebrow: string;
  title: string;
  descriptionDesktop: string;
  descriptionMobile: string;
}

export interface ClientTransformation {
  caseNumber: string;
  badge: string;
  quote: string;
  attribution: string;
  image: string;
  alt: string;
}

export const SUYESH_WHATSAPP_NUMBER = '917618008795';

export const siteConfig = {
  brand: {
    name: 'EPITOMIC FITNESS',
    founder: 'Suyesh Gupta',
    tagline: 'THE PRIVATE PERFORMANCE CLUB',
    copyrightDesktop: '© 2026 Epitomic Fitness by Suyesh Gupta. Ahmedabad & Online Coaching.',
    copyrightMobile: '© 2026 Epitomic Fitness by Suyesh Gupta.',
  },
  contact: {
    whatsappNumber: SUYESH_WHATSAPP_NUMBER,
    instagramUrl: 'https://www.instagram.com/epitomicfitness/',
    audioTrack: '/audio/bg-track.mp3',
    defaultWhatsappMessage:
      'Hi Suyesh, I visited Epitomic Fitness and would like to know more about coaching.',
    assessmentCtaMessage:
      "Hi Suyesh, I'd like to book a 1-on-1 Fitness Assessment.",
    starterPlanMessage:
      'Hi Suyesh, please send me the Free 7-Day Fitness Plan.',
  },
  navLinks: [
    { label: 'About', href: '#about' },
    { label: '5M Method', href: '#five-m-method' },
    { label: 'Programmes', href: '#programmes' },
  ] as NavLinkConfig[],
  headerCtaLabel: 'Book Assessment',
  hero: {
    metaDesktop: ['00 // PRIVATE PERFORMANCE COACHING', 'AHMEDABAD • ONLINE', 'EST. 15+ YRS'] as const,
    metaMobile: ['00 // PERFORMANCE', 'AHMEDABAD • ONLINE', '15+ YRS'] as const,
    headlineLine1: 'CUT THE NOISE.',
    headlineLine2Prefix: 'BUILD WHAT LASTS',
    headlineLine2Punctuation: '.',
    subtitle:
      'Structured strength, metabolic conditioning, and sustainable nutrition for busy working adults aged 26–45—engineered around real careers without crash diets.',
    primaryCtaLabel: 'BOOK FITNESS ASSESSMENT',
    secondaryCtaLabel: 'Explore the 5M Method',
    credentials: 'ACE • ACSM • NASM • ISSA',
    cutoutImage: '/images/suyesh-cutout.webp',
    cutoutAlt: 'Suyesh Gupta, Founder of Epitomic Fitness',
    figcaption: 'SUYESH GUPTA // FOUNDER',
  },
  marquee: {
    phrase: 'YOU WILL BECOME THE GOAT IF YOU TRAIN WITH THE GOAT',
    divider: '✦',
  },
  realityCheck: {
    label: 'THE PHILOSOPHY',
    headline: 'CRASH DIETS AND GENERIC PDF WORKOUTS FAIL THE MOMENT REAL LIFE SPEEDS UP.',
    bodyDesktop:
      'Most programmes are built for people with unlimited free time. At Epitomic Fitness, coaching is engineered around your actual workweek, travel calendar, and Indian home-cooked meals—so consistency becomes automatic and results stay permanent.',
    bodyMobile:
      'Most programmes are built for people with unlimited free time. At Epitomic Fitness, coaching is engineered around your actual workweek, travel calendar, and Indian home-cooked meals—so consistency becomes automatic.',
  },
  about: {
    label: 'ABOUT THE COACH',
    name: 'SUYESH GUPTA',
    image: '/images/suyesh-about.webp',
    imageAlt: 'Suyesh Gupta coaching in a minimalist strength training facility',
    bioLead:
      "I'm Suyesh Gupta, founder of Epitomic Fitness. Over the last 15+ years in Ahmedabad and online, I've helped working adults build real strength, transform their body composition, and lock in habits that actually stick.",
    bioDetail:
      'My coaching strips away guesswork—combining hands-on experience, evidence-based education, and direct 1-on-1 attention so every session and meal plan is built around your goals, current ability, lifestyle, and real schedule.',
    expertiseLabel: 'CORE EXPERTISE',
    expertiseItems: [
      'Fat loss',
      'Body recomposition',
      'Strength training',
      "Women's fitness",
      'Older-adult strength',
      'Home and gym workouts',
      'Online coaching',
    ],
    certifications: [
      { acronym: 'ACE', fullName: 'American Council on Exercise' },
      { acronym: 'ACSM', fullName: 'American College of Sports Medicine' },
      { acronym: 'NASM', fullName: 'National Academy of Sports Medicine' },
      { acronym: 'ISSA', fullName: 'International Sports Sciences Association' },
    ] as CertificationItem[],
  },
  fiveMMethod: {
    label: 'COACHING ARCHITECTURE',
    title: 'THE 5M METHOD',
    subtitle: 'Five pillars engineered around your real schedule.',
    pillars: [
      {
        number: '01',
        title: 'Meals',
        description:
          'Build balanced, practical eating habits that support your goals without unnecessary restriction.',
      },
      {
        number: '02',
        title: 'muscle',
        description:
          'Develop strength and muscle through appropriate, progressive resistance training.',
      },
      {
        number: '03',
        title: 'movement',
        description:
          'Improve mobility, movement quality, cardiovascular fitness and everyday activity.',
      },
      {
        number: '04',
        title: 'metrics',
        description:
          'Review relevant indicators such as strength, consistency, body measurements and performance.',
      },
      {
        number: '05',
        title: 'mindset',
        description:
          'Develop consistency, confidence and practical behaviours that support long-term progress.',
      },
    ] as FiveMPillar[],
  },
  programmes: {
    label: 'COACHING PROGRAMMES',
    title: 'BUILT FOR YOUR STAGE OF LIFE.',
    subtitle:
      'Four focused coaching tracks tailored to your schedule, ability, and goals. Custom schedules and fees are finalized during your 1-on-1 assessment.',
    tracks: [
      {
        id: '01',
        tabLabel: '01 GROUP',
        eyebrow: '01 // GROUP',
        title: 'GROUP LIVE COACHING',
        description:
          'Structured small-group sessions that bring real coaching, energy, and fixed-hour accountability to your week.',
        bullets: [
          'Coach-led live workouts',
          'Built-in peer accountability',
          'Scaled to your fitness level',
        ],
        ctaLabel: 'Join Group Live →',
        whatsappMessage:
          "Hi Suyesh, I'm interested in the 01 Group Live Coaching track. Can you share batch timings and next steps?",
      },
      {
        id: '02',
        tabLabel: '02 WOMEN',
        eyebrow: '02 // WOMEN',
        title: "WOMEN'S FAT LOSS",
        description:
          'Sustainable fat loss and lean strength engineered around hormonal health, busy home/work routines, and real Indian meals.',
        bullets: [
          'Strength-first fat loss',
          'Practical kitchen-friendly nutrition',
          'Bi-weekly body & habit reviews',
        ],
        ctaLabel: "Explore Women's Track →",
        whatsappMessage:
          "Hi Suyesh, I'd like to explore the 02 Women's Fat Loss coaching track.",
      },
      {
        id: '03',
        tabLabel: '03 SENIORS',
        eyebrow: '03 // LONGEVITY',
        title: 'OLDER-ADULT STRENGTH',
        description:
          'Joint-friendly resistance and balance training designed to protect bone density, posture, and pain-free independence.',
        bullets: [
          'Safe, progressive load management',
          'Mobility, balance & joint care',
          'Adapted to medical history',
        ],
        ctaLabel: 'Start Strength Track →',
        whatsappMessage:
          "Hi Suyesh, I'd like to know more about the 03 Older-Adult Strength track.",
      },
      {
        id: '04',
        tabLabel: '04 1:1',
        eyebrow: '04 // 1:1',
        title: '1:1 TRANSFORMATION',
        description:
          'Complete private coaching with bespoke programming, nutrition calibration, and direct weekly adjustments from Suyesh.',
        bullets: [
          'Full movement & lifestyle audit',
          'Custom workout & macro roadmap',
          'Direct 1-on-1 weekly check-ins',
        ],
        ctaLabel: 'Apply for 1:1 →',
        whatsappMessage:
          "Hi Suyesh, I'd like to apply for 04 1:1 Transformation coaching.",
      },
    ] as ProgrammeTrack[],
  },
  formats: {
    label: 'formats',
    title: 'COACHING FORMATS & FOCUS TRACKS',
    cards: [
      {
        id: 'ahmedabad',
        regionLabel: 'AHMEDABAD',
        title: 'IN-PERSON COACHING',
        descriptionDesktop:
          'Hands-on 1-on-1 training in Ahmedabad with real-time biomechanics cueing, load progression, and direct accountability.',
        descriptionMobile:
          'Hands-on 1-on-1 training in Ahmedabad with real-time biomechanics cueing and direct accountability.',
        bulletsDesktop: [
          'Live technique correction and tempo control every session',
          'Customised nutrition structure built around your home meals',
          'Bi-weekly body composition and strength benchmark reviews',
        ],
        bulletsMobile: [
          'Live technique correction every session',
          'Customised nutrition for home meals',
          'Bi-weekly composition & strength reviews',
        ],
        ctaLabel: 'Apply for Ahmedabad coaching',
        whatsappMessage:
          "Hi Suyesh, I'd like to apply for In-Person Coaching in Ahmedabad.",
      },
      {
        id: 'online',
        regionLabel: 'WORLDWIDE',
        title: '1-ON-1 ONLINE COACHING',
        descriptionDesktop:
          'Full-access structured coaching for busy professionals anywhere—train at your preferred gym or home setup on your schedule.',
        descriptionMobile:
          'Structured coaching for busy professionals anywhere—train at your preferred gym or home setup.',
        bulletsDesktop: [
          'Periodised training blocks tailored to your available equipment',
          'Video lift analysis and direct WhatsApp feedback from Suyesh',
          'Travel-ready workout & dining protocols for work trips',
        ],
        bulletsMobile: [
          'Periodised blocks for your equipment',
          'Video lift analysis & WhatsApp feedback',
          'Travel-ready workout & dining protocols',
        ],
        ctaLabel: 'Apply for online coaching',
        whatsappMessage:
          "Hi Suyesh, I'd like to apply for 1-on-1 Online Coaching.",
      },
    ] as CoachingFormat[],
    focusTracks: [
      {
        eyebrow: 'TRACK 01',
        title: 'FAT LOSS & RECOMPOSITION',
        descriptionDesktop:
          'Reduce waist circumference and stubborn visceral fat while protecting lean muscle tissue through sustainable calorie and protein targets.',
        descriptionMobile:
          'Reduce waist circumference and stubborn fat while protecting lean muscle through sustainable nutrition targets.',
      },
      {
        eyebrow: 'TRACK 02',
        title: 'STRENGTH & LONGEVITY',
        descriptionDesktop:
          'Build measurable lower-body and upper-body strength, fix desk-posture stiffness, and future-proof your joints for your 40s and beyond.',
        descriptionMobile:
          'Build measurable strength, fix desk-posture stiffness, and future-proof your joints for your 40s and beyond.',
      },
      {
        eyebrow: 'TRACK 03',
        title: '7-DAY STARTER ASSESSMENT',
        descriptionDesktop:
          'A focused 7-day diagnostic week covering movement screening, baseline nutrition audit, and a clear 90-day roadmap before committing long-term.',
        descriptionMobile:
          'A focused 7-day diagnostic week covering movement screening, nutrition audit, and a clear 90-day roadmap.',
      },
    ] as FocusTrack[],
  },
  transformations: {
    label: 'CLIENT PROOF // REAL OUTCOMES',
    title: 'BUILT IN THE TRENCHES.',
    subtitle:
      'Real working professionals from Ahmedabad and online—documented results, sustainable habits, zero shortcuts.',
    cases: [
      {
        caseNumber: 'CASE 01',
        badge: '-11.5 KG // 16 WEEKS',
        quote:
          '“Dropped 11.5 kg without giving up home-cooked Gujarati meals. Suyesh built my 4-day strength split around 10-hour workdays so I actually stayed consistent.”',
        attribution: 'ROHAN M., 34 • 1:1 TRANSFORMATION',
        image: '/images/client-rohan.webp',
        alt: 'Rohan M., 34, 1:1 Transformation client after coaching',
      },
      {
        caseNumber: 'CASE 02',
        badge: 'RECOMP // 20 WEEKS',
        quote:
          "“Two years of crash diets left me exhausted. Four months into the Women's Fat Loss track, my energy is up, my clothes fit better, and lifting feels effortless.”",
        attribution: "PRIYA S., 31 • WOMEN'S FAT LOSS",
        image: '/images/client-priya.webp',
        alt: "Priya S., 31, Women's Fat Loss client after coaching",
      },
      {
        caseNumber: 'CASE 03',
        badge: '+STRENGTH // PAIN-FREE',
        quote:
          "“At 42, lower-back stiffness held me back from training. Suyesh rebuilt my core and squat mechanics step by step—I'm stronger now than in my twenties.”",
        attribution: 'VIKRAM D., 42 • IN-PERSON AHMEDABAD',
        image: '/images/client-vikram.webp',
        alt: 'Vikram D., 42, In-Person Ahmedabad client after coaching',
      },
    ] as ClientTransformation[],
  },
  starterPlan: {
    label: 'ZERO COST // PRACTICAL FIRST STEP',
    title: 'GET YOUR FREE 7-DAY FITNESS PLAN.',
    description:
      "Not ready for 1-on-1 coaching yet? Start with Suyesh's 7-day movement, meal-habit, and recovery blueprint—sent straight to your WhatsApp.",
    pillars: ['BASELINE', 'MEAL HABITS', 'STRENGTH BASICS', 'RECOVERY'],
    ctaLabelDesktop: 'Get your plan now→',
    ctaLabelMobile: 'Get your plan now →',
  },
  assessment: {
    label: 'NEXT STEP',
    title: 'START WITH A 1-ON-1 ASSESSMENT',
    descriptionDesktop:
      'Share your details and primary goal. Suyesh will personally review your submission and reach out on WhatsApp within 24 hours to schedule a focused 20-minute diagnostic call.',
    descriptionMobile:
      'Suyesh will personally review your submission and message you on WhatsApp within 24 hours to schedule a 20-minute diagnostic call.',
    bullets: [
      'Zero obligation or high-pressure sales pitch',
      'Clear training & nutrition roadmap from day one',
    ],
    goals: [
      { value: 'Fat loss', label: 'Fat loss' },
      { value: 'Strength gain', label: 'Strength gain' },
      { value: 'Body recomposition', label: 'Body recomposition' },
      { value: "Women's fitness", label: "Women's fitness" },
      { value: 'Strength for older adults', label: 'Strength for older adults' },
      { value: 'General fitness', label: 'General fitness' },
      { value: 'Group live coaching', label: 'Group live coaching' },
    ],
    formats: [
      { value: 'ahmedabad', desktopLabel: 'In-Person Ahmedabad', mobileLabel: 'Ahmedabad' },
      { value: 'online', desktopLabel: '1-on-1 Online', mobileLabel: 'Online' },
    ] as const,
    submitLabel: 'Continue',
    confirmationText:
      'Assessment request received. Redirecting to WhatsApp — Suyesh will respond within 24 hours.',
  },
  mobileStickyBar: {
    title: '1-ON-1 COACHING',
    subtitle: 'Ahmedabad & Online',
    ctaLabel: 'Book Assessment',
  },
};
