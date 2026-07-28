import { PortfolioItem, FacultyMember, AchievementItem, FAQItem } from '../types';

export const SCHOOL_INFO = {
  name: "Adegbole Precious-Jewel Academy And High School",
  shortName: "APJAS",
  tagline: "Empowering Minds, Shaping Tomorrow's Leaders",
  established: 1994,
  yearsOfExcellence: 30,
  motto: "Knowledge, Character, and Global Leadership",
  address: "12 Precious Jewel Drive, Educational Zone, Victoria Island Annex, Lagos State, Nigeria",
  phonePrimary: "+234 (0) 800-APJAS-SCH",
  phoneSecondary: "+234 812 345 6789",
  emailAdmissions: "admissions@apjas-academy.edu.ng",
  emailGeneral: "info@apjas-academy.edu.ng",
  workingHours: "Monday - Friday: 8:00 AM - 4:00 PM | Saturday: 9:00 AM - 1:00 PM",
  principal: "Dr. Elena Adegbole",
  socials: {
    facebook: "https://facebook.com/apjasacademy",
    instagram: "https://instagram.com/apjasacademy",
    twitter: "https://twitter.com/apjasacademy",
    linkedin: "https://linkedin.com/school/apjasacademy",
    youtube: "https://youtube.com/apjasacademy",
  }
};

export const SCHOOL_STATS = [
  { label: "University Placement", value: "98%", detail: "Top Ivy League & African Universities" },
  { label: "Regional & National Trophies", value: "150+", detail: "In STEM, Debate, Arts & Athletics" },
  { label: "National Academic Titles", value: "42", detail: "Olympiad & National Science Competition Champions" },
  { label: "Global Awards & Honors", value: "12", detail: "International Robotics & Innovation Laureates" },
  { label: "Student-Faculty Ratio", value: "12:1", detail: "Personalized Academic Mentorship" },
  { label: "Campus Footprint", value: "25 Acres", detail: "State-of-the-art Green Eco-Campus" },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "port-1",
    title: "The Digital Campus Portal",
    subtitle: "Student-Led AI School Operating System",
    category: "STEM & Tech",
    description: "Designed and engineered entirely by APJAS Senior High Computer Science scholars, this portal synthesizes attendance, AI-driven study schedules, and instant academic analytics.",
    fullDetails: "The Digital Campus Portal represents the pinnacle of APJAS's practical tech curriculum. Built over 12 months in our Gigabit Innovation Lab under the guidance of industry mentors, students developed a full-stack platform featuring serverless architecture, encrypted student grade records, interactive assignment submitters, and an AI-based study counselor. Used daily by over 1,400 students and 120 faculty members.",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1000&q=80",
    tags: ["React & TypeScript", "AI Assistant", "Cloud System", "Student UX"],
    metrics: [
      { label: "Daily Active Users", value: "1,500+" },
      { label: "Award Level", value: "1st Place National Tech Expo" },
      { label: "Built By", value: "Grade 11 & 12 Tech Squad" },
    ],
    featured: true,
  },
  {
    id: "port-2",
    title: "Brand Identity Lab & Media Guild",
    subtitle: "Visual Design & Creative Media Publication",
    category: "Creative Arts",
    description: "A student-operated creative studio producing the annual 'Jewel Horizon' publication, school UI designs, video documentaries, and brand identities for local non-profits.",
    fullDetails: "At APJAS, art is not merely passive; it is active problem-solving. The Brand Identity Lab gives student artists and writers hands-on experience with industrial graphic suites, 3D modeling, typography, and video editing tools. The lab annually designs full brand collateral for 5 community micro-enterprises as part of our social responsibility program.",
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=1000&q=80",
    tags: ["Branding", "UI/UX Design", "Editorial Publication", "Graphic Arts"],
    metrics: [
      { label: "Publications Issued", value: "18 Editions" },
      { label: "Community Clients", value: "35+ Non-Profits" },
      { label: "Design Excellence", value: "Gold Medalist Arts Fest" },
    ],
    featured: true,
  },
  {
    id: "port-3",
    title: "Horizon Perspectives (Solar & Eco-Energy)",
    subtitle: "Clean Energy Renewable Power Station Prototype",
    category: "STEM & Tech",
    description: "An environmental research project powering our campus library annex using a student-constructed tracking solar array and rainwater purification filter system.",
    fullDetails: "Senior High Science scholars built a 5kW solar tracking array using recycled photovoltaic cells and microcontroller sensors. The installation tracks the sun's position across Lagos coordinates to maximize energy capture by 28%. The power harvested supplies uninterrupted electricity to the campus quiet-reading library and climate laboratory.",
    image: "https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=1000&q=80",
    tags: ["Solar Energy", "Microcontrollers", "Sustainability", "Clean Water"],
    metrics: [
      { label: "Power Output", value: "5.2 kW Continuous" },
      { label: "CO2 Offset", value: "4.8 Tons/Year" },
      { label: "Global Summit", value: "African Youth Eco Award" },
    ],
    featured: true,
  },
  {
    id: "port-4",
    title: "Smart Classroom UI & IoT Automation",
    subtitle: "Next-Gen Interactive Learning Environment",
    category: "STEM & Tech",
    description: "An Internet-of-Things automation suite featuring smart ambient lighting, automated air quality regulation, and touch-screen interactive whiteboards engineered by the Robotics Club.",
    fullDetails: "Combining sensor arrays, occupancy algorithms, and intuitive glass-panel UI controllers, the Smart Classroom UI reduces energy consumption across APJAS lecture halls while optimizing ambient oxygen levels and acoustic clarity for maximum student focus.",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1000&q=80",
    tags: ["IoT Hardware", "Micro-Sensors", "Automation", "Smart Campus"],
    metrics: [
      { label: "Energy Reduction", value: "32% Campus-Wide" },
      { label: "Rooms Retrofitted", value: "28 Smart Labs" },
      { label: "Patents Pending", value: "2 Student Designs" },
    ],
    featured: true,
  },
  {
    id: "port-5",
    title: "Pan-African Debate & Model UN Delegation",
    subtitle: "Global Leadership & Oratory Mastery",
    category: "Humanities & Social",
    description: "APJAS Oratory Guild delegates represent the school at international MUN summits, drafting policy papers on climate migration, economic stability, and youth education.",
    fullDetails: "Our debate and diplomacy scholars undergo rigorous training in parliamentary procedure, critical reasoning, economic policy, and impromptu rhetoric. APJAS has secured 'Best Outstanding Delegation' at international assemblies across Ghana, Kenya, the UK, and the USA.",
    image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1000&q=80",
    tags: ["Model UN", "Diplomacy", "Global Policy", "Public Speaking"],
    metrics: [
      { label: "Gavel Awards", value: "24 Best Delegate" },
      { label: "Summits Attended", value: "14 Countries" },
      { label: "Alumni Network", value: "500+ Diplomats & Scholars" },
    ],
  },
  {
    id: "port-6",
    title: "Jewel Symphony & Cultural Ensemble",
    subtitle: "Orchestral Performance & Heritage Preservation",
    category: "Creative Arts",
    description: "A 60-piece student orchestra blending classical European symphonic arrangements with traditional African percussive rhythms and vocal polyphony.",
    fullDetails: "The Jewel Symphony performs biannual galas at the National Theatre and international classical music festivals. Students master violin, cello, trumpet, traditional Talking Drum, Kora, and piano, producing original compositions that celebrate African heritage.",
    image: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=1000&q=80",
    tags: ["Symphony", "Traditional Drums", "Acoustics", "Stage Performance"],
    metrics: [
      { label: "Orchestra Members", value: "65 Musicians" },
      { label: "Original Albums", value: "4 Audio Albums" },
      { label: "Concert Audiences", value: "10,000+ Attendees" },
    ],
  }
];

export const INFRASTRUCTURE_HIGHLIGHTS = [
  {
    id: "infra-1",
    title: "Modern IT Innovation Hub",
    description: "Equipped with gigabit fiber-optic connectivity, high-performance workstation clusters, 3D printing stations, virtual reality testing pods, and dedicated server racks for student coding research.",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
    specs: ["60 High-End Workstations", "Gigabit Fiber Pipeline", "VR & AI Prototyping"],
  },
  {
    id: "infra-2",
    title: "50,000 Volume Research Library",
    description: "Features individual quiet study pods, digital archives connected to global academic journals, climate-controlled rare book vaults, and ergonomic collaborative discussion rooms.",
    image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=800&q=80",
    specs: ["50,000+ Print & Digital Texts", "EBSCOhost & JSTOR Access", "Silent & Pod Zones"],
  },
  {
    id: "infra-3",
    title: "State-of-the-Art Architecture",
    description: "A 25-acre green eco-campus featuring solar-powered lecture halls, climate-controlled science laboratories, multi-sport indoor arenas, and serene outdoor amphitheatres.",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=800&q=80",
    specs: ["Solar Energy Micro-grid", "Olympic-Size Sports Arena", "24/7 Monitored Security"],
  },
];

export const FACULTY_LEADERSHIP: FacultyMember[] = [
  {
    id: "fac-1",
    name: "Dr. Elena Adegbole",
    role: "Founder & Executive Principal",
    degree: "Ph.D. in Educational Leadership (Harvard University), M.Ed. (Oxford)",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
    bio: "Founded APJAS in 1994 with a transformative vision to redefine secondary education in West Africa. Under her stewardship, APJAS has produced thousands of global scholars, doctors, engineers, and civic leaders.",
    quote: "Education is not merely preparing for life; education is life itself raised to the highest moral and intellectual exponent.",
  },
  {
    id: "fac-2",
    name: "Prof. Samuel Olawale",
    role: "Director of Academic Excellence & Research",
    degree: "Ph.D. in Applied Mathematics (University of Lagos), B.Sc. (First Class Honors)",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80",
    bio: "Over 22 years supervising curriculum design, Olympiad STEM pipelines, and teacher mastery programs. Recognized as National Educator of the Year in 2021.",
    quote: "When rigor meets passionate curiosity, academic breakthrough becomes the standard expectation.",
  },
  {
    id: "fac-3",
    name: "Mrs. Beatrice Jewel",
    role: "Dean of Student Life & Global Partnerships",
    degree: "M.A. in International Relations (London School of Economics)",
    image: "https://images.unsplash.com/photo-1580894732413-806671239c82?auto=format&fit=crop&w=600&q=80",
    bio: "Oversees boarding pastoral care, international university exchange programs, leadership academies, and character building initiatives.",
    quote: "Every student who passes through APJAS leaves with an unshakeable moral compass and a conviction that they can shape the world.",
  },
  {
    id: "fac-4",
    name: "Mr. David Okafor",
    role: "Chief Technology & Innovation Officer",
    degree: "M.Sc. in Computer Science (MIT), B.Eng. in Robotics",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
    bio: "Pioneered the APJAS Digital Campus ecosystem, AI-powered individualized learning pathways, and our champion Robotics competition team.",
    quote: "We don't teach technology as a subject; we use technology as a lever to amplify human imagination.",
  }
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "ach-1",
    year: "2024",
    title: "1st Place Global Youth Robotics Olympiad",
    category: "STEM & Robotics",
    description: "APJAS Robotics Squad captured Gold in Tokyo, competing against 84 international high schools with an autonomous disaster-recovery rover.",
    awardLevel: "International",
  },
  {
    id: "ach-2",
    year: "2023",
    title: "National Mathematics Competition Champions",
    category: "Academic Olympiad",
    description: "Scored highest overall in Senior High Mathematics, producing both 1st and 2nd individual national prize winners.",
    awardLevel: "National",
  },
  {
    id: "ach-3",
    year: "2023",
    title: "Pan-African MUN Best High School Delegation",
    category: "Leadership & Debate",
    description: "Awarded Best Overall Delegation at the Model United Nations Summit in Nairobi for policy drafting on environmental resilience.",
    awardLevel: "International",
  },
  {
    id: "ach-4",
    year: "2022",
    title: "West African Secondary Schools Excellence Trophy",
    category: "Institutional Quality",
    description: "Recognized by the Ministry of Education for achieving 100% distinction pass rate in WAEC & Cambridge IGCSE examinations.",
    awardLevel: "Regional",
  },
];

export const FAQS: FAQItem[] = [
  {
    question: "What is the entry procedure for new students?",
    answer: "Admissions begin with submitting an online or physical inquiry. Applicants complete an entrance assessment in Mathematics, English, and General Science, followed by a friendly student-parent interaction with our Admissions Panel.",
    category: "Admissions",
  },
  {
    question: "Do you offer international examination pathways?",
    answer: "Yes! APJAS offers dual-curriculum options. Students can sit for the West African WASSCE/NECO as well as international Cambridge IGCSE, SAT, and IELTS exams with dedicated prep tracks.",
    category: "Academics",
  },
  {
    question: "What boarding facilities are available for high schoolers?",
    answer: "Our boarding house offers air-conditioned dormitories, 24/7 security and medical supervision, structured study halls with resident tutors, recreational lounges, and wholesome nutritious meal plans.",
    category: "Boarding & Life",
  },
  {
    question: "Are there scholarship opportunities for outstanding scholars?",
    answer: "APJAS awards Merit-Based Academic Scholarships, STEM Excellence Grants, and Athletic Leadership Bursaries covering 25% to 100% of tuition fees for high-performing applicants.",
    category: "Fees & Scholarships",
  },
  {
    question: "Is there a sibling discount available?",
    answer: "Yes, we offer a 10% tuition discount for the second child enrolled from the same family, and 15% for the third and subsequent siblings.",
    category: "Fees & Scholarships",
  },
  {
    question: "What security measures are implemented on campus?",
    answer: "Our 25-acre campus features perimeter access control, 24/7 CCTV surveillance, biometric gate pass systems for visitors, trained campus security officers, and an on-site emergency medical bay.",
    category: "Boarding & Life",
  }
];
