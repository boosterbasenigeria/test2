import React, { useState } from 'react';
import { PageView } from '../types';
import { SCHOOL_INFO } from '../data/schoolData';
import {
  GraduationCap,
  Sparkles,
  PhoneCall,
  Menu,
  X,
  Calendar,
  Send,
  Calculator,
  Compass,
  Award,
  BookOpen,
  Info,
  ChevronRight,
  FileText,
} from 'lucide-react';

interface HeaderProps {
  currentView: PageView;
  setCurrentView: (view: PageView) => void;
  onOpenTourModal: () => void;
  onOpenApplyModal: () => void;
  onOpenAiModal: () => void;
  onOpenResumeModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  setCurrentView,
  onOpenTourModal,
  onOpenApplyModal,
  onOpenAiModal,
  onOpenResumeModal,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: PageView; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: 'Home', icon: <Compass className="w-4 h-4" /> },
    { id: 'about', label: 'About Us', icon: <Info className="w-4 h-4" /> },
    { id: 'portfolio', label: 'Portfolio & Innovations', icon: <Award className="w-4 h-4" /> },
    { id: 'calculator', label: 'Tuition Calculator', icon: <Calculator className="w-4 h-4" /> },
    { id: 'contact', label: 'Contact Us', icon: <PhoneCall className="w-4 h-4" /> },
  ];

  const handleNavClick = (view: PageView) => {
    setCurrentView(view);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur-md border-b border-amber-500/20 text-white shadow-xl">
      {/* Top Banner Strip */}
      <div className="bg-gradient-to-r from-amber-900 via-slate-900 to-amber-950 border-b border-amber-500/10 py-1.5 px-4 text-xs font-medium text-amber-200/90 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              APJAS Admissions Open for 2025/2026 Academic Session
            </span>
            <span>•</span>
            <span>Call Desk: {SCHOOL_INFO.phoneSecondary}</span>
            <span>•</span>
            <span>{SCHOOL_INFO.emailAdmissions}</span>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={onOpenAiModal}
              className="flex items-center gap-1 text-amber-300 hover:text-amber-100 transition-colors bg-amber-500/10 hover:bg-amber-500/20 px-2.5 py-0.5 rounded-full border border-amber-500/30 text-[11px]"
            >
              <Sparkles className="w-3 h-3 text-amber-400" />
              <span>Jewel AI Counselor</span>
            </button>
            <span className="text-slate-400">|</span>
            <span className="text-slate-300">Est. 1994</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo Brand */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 group text-left focus:outline-none"
          >
            <div className="relative">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 via-amber-600 to-amber-800 p-0.5 shadow-lg shadow-amber-500/20 group-hover:shadow-amber-500/40 transition-all duration-300">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                  <GraduationCap className="w-7 h-7 text-amber-400 group-hover:scale-110 transition-transform duration-300" />
                </div>
              </div>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-amber-400 rounded-full border-2 border-slate-900 flex items-center justify-center text-[8px] font-bold text-slate-950">
                ★
              </div>
            </div>

            <div>
              <div className="font-extrabold text-base sm:text-lg tracking-tight text-white group-hover:text-amber-300 transition-colors leading-tight font-serif">
                Adegbole Precious-Jewel
              </div>
              <div className="text-xs font-medium text-amber-400/90 tracking-wide uppercase flex items-center gap-2">
                <span>Academy & High School</span>
                <span className="text-[10px] bg-amber-500/20 text-amber-300 px-1.5 py-0.2 rounded font-mono border border-amber-500/30">
                  APJAS
                </span>
              </div>
            </div>
          </button>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => {
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
                  }`}
                >
                  <span className={isActive ? 'text-amber-400' : 'text-slate-400'}>{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Header Action Buttons */}
          <div className="hidden sm:flex items-center space-x-2">
            <button
              onClick={onOpenResumeModal}
              className="px-3 py-2 rounded-lg text-xs font-semibold bg-slate-800/90 hover:bg-slate-800 text-amber-300 border border-amber-500/30 transition-all flex items-center gap-1.5"
            >
              <FileText className="w-3.5 h-3.5 text-amber-400" />
              <span>View Resume</span>
            </button>

            <button
              onClick={onOpenApplyModal}
              className="px-4 py-2 rounded-lg text-xs font-bold bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 shadow-lg shadow-amber-500/25 transition-all flex items-center gap-1.5 transform hover:-translate-y-0.5"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Apply Now</span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex lg:hidden items-center space-x-2">
            <button
              onClick={onOpenAiModal}
              className="p-2 rounded-lg bg-amber-500/10 text-amber-300 border border-amber-500/30"
              title="Jewel AI Assistant"
            >
              <Sparkles className="w-5 h-5 text-amber-400" />
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-950 border-b border-amber-500/20 px-4 pt-3 pb-6 space-y-3">
          <div className="grid gap-1">
            {navItems.map((item) => {
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                      : 'text-slate-300 hover:bg-slate-900 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={isActive ? 'text-amber-400' : 'text-slate-400'}>
                      {item.icon}
                    </span>
                    <span>{item.label}</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-500" />
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t border-slate-800 grid grid-cols-2 gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResumeModal();
              }}
              className="w-full py-2.5 rounded-lg text-xs font-semibold bg-slate-800 text-amber-300 border border-amber-500/30 flex items-center justify-center gap-1.5"
            >
              <FileText className="w-3.5 h-3.5 text-amber-400" />
              <span>View Resume</span>
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenApplyModal();
              }}
              className="w-full py-2.5 rounded-lg text-xs font-bold bg-amber-500 text-slate-950 flex items-center justify-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Apply Now</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
