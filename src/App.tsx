import React, { useState } from 'react';
import { PageView } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { AboutView } from './components/AboutView';
import { PortfolioView } from './components/PortfolioView';
import { ContactView } from './components/ContactView';
import { FeeCalculatorView } from './components/FeeCalculatorView';
import { AiAssistantModal } from './components/AiAssistantModal';
import { TourModal } from './components/TourModal';
import { ApplyModal } from './components/ApplyModal';
import { ResumeModal } from './components/ResumeModal';
import { FlyerModal } from './components/FlyerModal';
import { Sparkles } from 'lucide-react';

export default function App() {
  const [currentView, setCurrentView] = useState<PageView>('home');
  const [tourModalOpen, setTourModalOpen] = useState(false);
  const [applyModalOpen, setApplyModalOpen] = useState(false);
  const [aiModalOpen, setAiModalOpen] = useState(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [flyerModalOpen, setFlyerModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-amber-500 selection:text-slate-950 flex flex-col justify-between">
      <div>
        {/* Navigation Header */}
        <Header
          currentView={currentView}
          setCurrentView={setCurrentView}
          onOpenTourModal={() => setTourModalOpen(true)}
          onOpenApplyModal={() => setApplyModalOpen(true)}
          onOpenAiModal={() => setAiModalOpen(true)}
          onOpenResumeModal={() => setResumeModalOpen(true)}
        />

        {/* View Router */}
        <main className="transition-all duration-300">
          {currentView === 'home' && (
            <HomeView
              setCurrentView={setCurrentView}
              onOpenTourModal={() => setTourModalOpen(true)}
              onOpenApplyModal={() => setApplyModalOpen(true)}
              onOpenAiModal={() => setAiModalOpen(true)}
              onOpenResumeModal={() => setResumeModalOpen(true)}
              onOpenFlyerModal={() => setFlyerModalOpen(true)}
            />
          )}

          {currentView === 'about' && (
            <AboutView
              setCurrentView={setCurrentView}
              onOpenApplyModal={() => setApplyModalOpen(true)}
            />
          )}

          {currentView === 'portfolio' && (
            <PortfolioView
              setCurrentView={setCurrentView}
              onOpenApplyModal={() => setApplyModalOpen(true)}
            />
          )}

          {currentView === 'calculator' && (
            <FeeCalculatorView
              setCurrentView={setCurrentView}
              onOpenApplyModal={() => setApplyModalOpen(true)}
            />
          )}

          {currentView === 'contact' && (
            <ContactView
              setCurrentView={setCurrentView}
              onOpenTourModal={() => setTourModalOpen(true)}
              onOpenAiModal={() => setAiModalOpen(true)}
            />
          )}
        </main>
      </div>

      {/* Floating Jewel AI Quick Launcher */}
      <button
        onClick={() => setAiModalOpen(true)}
        className="fixed bottom-6 right-6 z-40 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold px-4 py-3 rounded-full shadow-2xl shadow-amber-500/40 border border-amber-300 flex items-center gap-2 transform hover:scale-105 transition-all"
        title="Ask Jewel AI Admissions Counselor"
      >
        <div className="relative">
          <Sparkles className="w-5 h-5 text-slate-950" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
        </div>
        <span className="text-xs tracking-tight hidden sm:inline">Jewel AI Counselor</span>
      </button>

      {/* Footer */}
      <Footer
        setCurrentView={setCurrentView}
        onOpenAiModal={() => setAiModalOpen(true)}
        onOpenTourModal={() => setTourModalOpen(true)}
        onOpenApplyModal={() => setApplyModalOpen(true)}
        onOpenResumeModal={() => setResumeModalOpen(true)}
      />

      {/* Interactive Modals */}
      <AiAssistantModal
        isOpen={aiModalOpen}
        onClose={() => setAiModalOpen(false)}
        onOpenApplyModal={() => setApplyModalOpen(true)}
      />

      <TourModal
        isOpen={tourModalOpen}
        onClose={() => setTourModalOpen(false)}
      />

      <ApplyModal
        isOpen={applyModalOpen}
        onClose={() => setApplyModalOpen(false)}
      />

      <ResumeModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
        onOpenApplyModal={() => setApplyModalOpen(true)}
      />

      <FlyerModal
        isOpen={flyerModalOpen}
        onClose={() => setFlyerModalOpen(false)}
        onOpenApplyModal={() => setApplyModalOpen(true)}
      />
    </div>
  );
}
