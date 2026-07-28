import React, { useState } from 'react';
import { PageView } from '../types';
import { SCHOOL_INFO } from '../data/schoolData';
import {
  GraduationCap,
  MapPin,
  Phone,
  Mail,
  Send,
  CheckCircle2,
  Award,
  BookOpen,
  Sparkles,
  FileText,
} from 'lucide-react';

interface FooterProps {
  setCurrentView: (view: PageView) => void;
  onOpenAiModal: () => void;
  onOpenTourModal: () => void;
  onOpenApplyModal: () => void;
  onOpenResumeModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  setCurrentView,
  onOpenAiModal,
  onOpenTourModal,
  onOpenApplyModal,
  onOpenResumeModal,
}) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 5000);
      setNewsletterEmail('');
    }
  };

  const navTo = (view: PageView) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-amber-500/20 pt-16 pb-8 relative overflow-hidden">
      {/* Background Subtle Accent Glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          {/* Col 1 & 2: School Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 p-0.5 shadow-md">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                  <GraduationCap className="w-7 h-7 text-amber-400" />
                </div>
              </div>
              <div>
                <h3 className="font-serif font-bold text-lg text-white">
                  Adegbole Precious-Jewel
                </h3>
                <p className="text-xs text-amber-400 uppercase tracking-wider font-semibold">
                  Academy & High School (APJAS)
                </p>
              </div>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
              Established in {SCHOOL_INFO.established}, Adegbole Precious-Jewel Academy is a premier co-educational institution committed to academic rigor, character development, STEM leadership, and producing global visionaries.
            </p>

            <div className="space-y-2 text-xs text-slate-300 pt-2">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{SCHOOL_INFO.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{SCHOOL_INFO.phonePrimary} | {SCHOOL_INFO.phoneSecondary}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{SCHOOL_INFO.emailAdmissions}</span>
              </div>
            </div>
          </div>

          {/* Col 3: Quick Navigation */}
          <div>
            <h4 className="font-serif font-semibold text-white text-base mb-4 border-l-2 border-amber-500 pl-2">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => navTo('home')} className="hover:text-amber-400 transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => navTo('about')} className="hover:text-amber-400 transition-colors">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => navTo('portfolio')} className="hover:text-amber-400 transition-colors">
                  Portfolio
                </button>
              </li>
              <li>
                <button onClick={() => navTo('calculator')} className="hover:text-amber-400 transition-colors">
                  Tuition Calculator
                </button>
              </li>
              <li>
                <button onClick={() => navTo('contact')} className="hover:text-amber-400 transition-colors">
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Portfolios & Actions */}
          <div>
            <h4 className="font-serif font-semibold text-white text-base mb-4 border-l-2 border-amber-500 pl-2">
              Quick Actions
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <button onClick={onOpenResumeModal} className="text-amber-400 hover:underline font-medium text-xs block flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5" />
                  <span>View My Resume</span>
                </button>
              </li>
              <li>
                <button onClick={onOpenTourModal} className="text-amber-400 hover:underline font-medium text-xs mt-1 block">
                  → Schedule Campus Tour
                </button>
              </li>
              <li>
                <button onClick={onOpenAiModal} className="text-amber-300 hover:underline font-medium text-xs block">
                  → Ask Jewel AI Counselor
                </button>
              </li>
              <li>
                <button onClick={onOpenApplyModal} className="text-amber-400 hover:underline font-semibold text-xs block mt-1">
                  → Admission Application
                </button>
              </li>
            </ul>
          </div>

          {/* Col 5: Newsletter & Updates */}
          <div>
            <h4 className="font-serif font-semibold text-white text-base mb-4 border-l-2 border-amber-500 pl-2">
              Admissions Newsletter
            </h4>
            <p className="text-xs text-slate-400 mb-3">
              Subscribe for entrance exam dates, scholarship bulletins, and campus innovation news.
            </p>

            {subscribed ? (
              <div className="bg-emerald-950/80 border border-emerald-500/40 rounded-lg p-3 text-xs text-emerald-300 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Thank you! You are now subscribed to APJAS admissions updates.</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="space-y-2">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter email address..."
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-700 focus:border-amber-500 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none"
                />
                <button
                  type="submit"
                  className="w-full py-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-xs rounded-lg transition-all flex items-center justify-center gap-1.5"
                >
                  <Send className="w-3 h-3" />
                  <span>Subscribe Bulletin</span>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Credits & Copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p className="text-amber-300 font-serif font-medium">
            &copy; <i>APJAS 2026</i> — Adegbole Precious-Jewel Academy And High School
          </p>
          <div className="flex items-center space-x-6">
            <span className="text-slate-400 font-medium">Approved by Ministry of Education</span>
            <span>•</span>
            <span className="text-slate-400 font-medium">Cambridge & WASSCE Accredited</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
