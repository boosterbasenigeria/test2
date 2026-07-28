import React, { useState } from 'react';
import { PageView, PortfolioItem } from '../types';
import { PORTFOLIO_ITEMS, INFRASTRUCTURE_HIGHLIGHTS, ACHIEVEMENTS } from '../data/schoolData';
import {
  Award,
  Sparkles,
  Search,
  X,
  ExternalLink,
  CheckCircle2,
  BookOpen,
  Calendar,
  Building2,
  ChevronRight,
} from 'lucide-react';

interface PortfolioViewProps {
  setCurrentView: (view: PageView) => void;
  onOpenApplyModal: () => void;
}

export const PortfolioView: React.FC<PortfolioViewProps> = ({
  setCurrentView,
  onOpenApplyModal,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeModalItem, setActiveModalItem] = useState<PortfolioItem | null>(null);

  const categories = ['All', 'STEM & Tech', 'Creative Arts', 'Humanities & Social', 'Athletics & Leadership'];

  const filteredItems = PORTFOLIO_ITEMS.filter((item) => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-16 pb-16">
      {/* PORTFOLIO HERO */}
      <section className="bg-slate-950 text-white py-16 border-b border-amber-500/20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-4">
            <div className="inline-block text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
              Student Success & Innovation Showcase
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-white leading-tight">
              Innovation Portfolios & Academic Achievements
            </h1>
            <p className="text-base text-slate-300 leading-relaxed">
              Explore real student-led engineering applications, brand media studios, green energy research labs, and international competitive accolades developed at APJAS.
            </p>
          </div>
        </div>
      </section>

      {/* FILTER & SEARCH BAR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-4 rounded-2xl shadow-md">
          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-amber-500 text-slate-950 shadow-md'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search portfolios or tags..."
              className="w-full pl-9 pr-3 py-1.5 bg-slate-950 border border-slate-700 focus:border-amber-500 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-2.5 text-slate-400 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* INNOVATION BENTO GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {filteredItems.length === 0 ? (
          <div className="text-center py-12 bg-slate-900/50 border border-slate-800 rounded-xl">
            <p className="text-sm text-slate-400">No innovation portfolios found matching your search filter.</p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="mt-3 text-xs text-amber-400 hover:underline font-semibold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                onClick={() => setActiveModalItem(item)}
                className="bg-slate-900 border border-slate-800 hover:border-amber-500/50 rounded-2xl overflow-hidden shadow-xl group cursor-pointer transition-all duration-300 flex flex-col justify-between hover:-translate-y-1"
              >
                <div>
                  {/* Image banner */}
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md px-2.5 py-1 rounded-md text-[10px] font-bold text-amber-300 border border-amber-500/30">
                      {item.category}
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 space-y-3">
                    <div>
                      <span className="text-[10px] text-amber-400 font-semibold uppercase tracking-wider block">
                        {item.subtitle}
                      </span>
                      <h3 className="font-serif font-bold text-lg text-white group-hover:text-amber-300 transition-colors">
                        {item.title}
                      </h3>
                    </div>

                    <p className="text-xs text-slate-300 leading-relaxed line-clamp-3">
                      {item.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {item.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded border border-slate-700"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Metrics */}
                <div className="px-6 py-3.5 bg-slate-950/80 border-t border-slate-800 flex items-center justify-between text-xs">
                  <div className="text-slate-400">
                    <span className="text-amber-400 font-bold">{item.metrics[0]?.value}</span>
                  </div>
                  <div className="text-amber-400 font-semibold text-xs flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    <span>View Project</span>
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* WORLD CLASS INFRASTRUCTURE SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 border border-amber-500/20 rounded-2xl p-8 lg:p-12 shadow-2xl">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">
              Campus Facilities
            </span>
            <h2 className="font-serif text-3xl font-bold text-white">
              World-Class Learning Infrastructure
            </h2>
            <p className="text-xs text-slate-400">
              Where innovation portfolios come to life with cutting-edge hardware, Gigabit fiber networks, and research libraries.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {INFRASTRUCTURE_HIGHLIGHTS.map((infra) => (
              <div
                key={infra.id}
                className="bg-slate-950 border border-slate-800 rounded-xl p-6 space-y-4 hover:border-amber-500/40 transition-all"
              >
                <img
                  src={infra.image}
                  alt={infra.title}
                  className="w-full h-44 object-cover rounded-lg border border-slate-800"
                />
                <h3 className="font-serif font-bold text-lg text-white">{infra.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{infra.description}</p>
                <div className="space-y-1.5 pt-2">
                  {infra.specs.map((spec, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-[11px] text-amber-200">
                      <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span>{spec}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RECORD OF ACHIEVEMENT TIMELINE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">
            Milestones of Merit
          </span>
          <h2 className="font-serif text-3xl font-bold text-white">Our Record of Achievement</h2>
          <p className="text-xs text-slate-400">
            A testament to student grit, faculty mentorship, and competitive excellence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {ACHIEVEMENTS.map((ach) => (
            <div
              key={ach.id}
              className="bg-slate-900 border border-slate-800 p-6 rounded-xl space-y-3 relative overflow-hidden"
            >
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded bg-amber-500/20 text-amber-300 text-xs font-mono font-bold border border-amber-500/30">
                  {ach.year}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 bg-slate-800 px-2 py-0.5 rounded">
                  {ach.awardLevel} Level
                </span>
              </div>
              <h3 className="font-serif font-bold text-lg text-white">{ach.title}</h3>
              <p className="text-xs text-slate-300 leading-relaxed">{ach.description}</p>
              <div className="text-[11px] text-amber-400 font-medium">Category: {ach.category}</div>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECT DETAILS MODAL */}
      {activeModalItem && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-amber-500/40 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 shadow-2xl relative">
            <button
              onClick={() => setActiveModalItem(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-2">
              <span className="text-xs font-bold uppercase text-amber-400 tracking-wider">
                {activeModalItem.category} • {activeModalItem.subtitle}
              </span>
              <h2 className="font-serif font-bold text-2xl text-white">{activeModalItem.title}</h2>
            </div>

            <img
              src={activeModalItem.image}
              alt={activeModalItem.title}
              className="w-full h-64 object-cover rounded-xl border border-slate-800"
            />

            <div className="space-y-3">
              <h3 className="font-serif font-semibold text-white text-base">Project Deep Dive</h3>
              <p className="text-xs text-slate-300 leading-relaxed">{activeModalItem.fullDetails}</p>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-3 gap-4 bg-slate-950 border border-slate-800 p-4 rounded-xl text-center">
              {activeModalItem.metrics.map((m, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="font-serif font-bold text-amber-400 text-sm">{m.value}</div>
                  <div className="text-[10px] text-slate-400">{m.label}</div>
                </div>
              ))}
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
              <button
                onClick={() => setActiveModalItem(null)}
                className="px-4 py-2 bg-slate-800 text-slate-300 rounded-lg text-xs font-semibold"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setActiveModalItem(null);
                  onOpenApplyModal();
                }}
                className="px-5 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-lg text-xs font-bold"
              >
                Enroll in APJAS Tech Stream
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
