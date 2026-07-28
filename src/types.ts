export type PageView = 'home' | 'about' | 'portfolio' | 'calculator' | 'contact';

export interface PortfolioItem {
  id: string;
  title: string;
  category: 'STEM & Tech' | 'Creative Arts' | 'Humanities & Social' | 'Athletics & Leadership';
  subtitle: string;
  description: string;
  fullDetails: string;
  image: string;
  tags: string[];
  metrics: { label: string; value: string }[];
  featured?: boolean;
}

export interface FacultyMember {
  id: string;
  name: string;
  role: string;
  degree: string;
  image: string;
  bio: string;
  quote?: string;
}

export interface AchievementItem {
  id: string;
  year: string;
  title: string;
  category: string;
  description: string;
  awardLevel: 'International' | 'National' | 'Regional';
}

export interface InquiryFormState {
  fullName: string;
  email: string;
  phone: string;
  gradeLevel: string;
  department: string;
  subject: string;
  message: string;
}

export interface TourBookingState {
  visitorName: string;
  email: string;
  phone: string;
  preferredDate: string;
  preferredTime: string;
  tourType: 'In-Person' | 'Virtual 3D';
  numberOfAttendees: number;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  content: string;
  timestamp: string;
}

export interface FeeCalculationInput {
  gradeLevel: 'preschool' | 'primary' | 'junior' | 'senior_science' | 'senior_arts' | 'senior_commercial';
  isBoarder: boolean;
  numberOfChildren: number;
  addShuttle: boolean;
  addRobotics: boolean;
  addMusicAcademy: boolean;
  addOlympiadPrep: boolean;
  paymentFrequency: 'termly' | 'annually';
}

export interface FAQItem {
  question: string;
  answer: string;
  category: 'Admissions' | 'Academics' | 'Boarding & Life' | 'Fees & Scholarships';
}
