import React, { useState } from 'react';
import { PageView } from '../types';
import { SCHOOL_INFO, SCHOOL_STATS, PORTFOLIO_ITEMS, INFRASTRUCTURE_HIGHLIGHTS } from '../data/schoolData';
import {
  GraduationCap,
  Sparkles,
  ArrowRight,
  Award,
  CheckCircle2,
  Calendar,
  Calculator,
  BookOpen,
  Users,
  ShieldCheck,
  Compass,
  Building2,
  Lightbulb,
  Code,
  Megaphone,
  Camera,
  FileText,
  PhoneCall,
  ExternalLink,
  Eye,
  Download,
} from 'lucide-react';
import flyerImage from '../assets/images/apjahs_flyer_1785243645299.jpg';

interface HomeViewProps {
  setCurrentView: (view: PageView) => void;
  onOpenTourModal: () => void;
  onOpenApplyModal: () => void;
  onOpenAiModal: () => void;
  onOpenResumeModal: () => void;
  onOpenFlyerModal: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  setCurrentView,
  onOpenTourModal,
  onOpenApplyModal,
  onOpenAiModal,
  onOpenResumeModal,
  onOpenFlyerModal,
}) => {
  const [selectedSkill, setSelectedSkill] = useState<'web' | 'marketing' | 'drone'>('web');
  const featuredPortfolios = PORTFOLIO_ITEMS.slice(0, 4);

  return (
    <div className="space-y-20 pb-16">
      {/* HERO / WELCOME SECTION */}
      <section className="relative bg-slate-950 text-white overflow-hidden pt-10 pb-16 lg:py-24 border-b border-amber-500/20">
        {/* Ambient Glow Backgrounds */}
        <div className="absolute top-1/4 left-10 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Welcome Heading & Paragraphs */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold tracking-wide">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>APJAS Official Web Portal • Est. 1994</span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
                Welcome to APJAS <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-amber-200">
                  Adegbole Precious-Jewel Academy & High School
                </span>
              </h1>

              <div className="space-y-4 text-base sm:text-lg text-slate-300 leading-relaxed font-sans max-w-2xl">
                <p>
                  Welcome to our official website! At Adegbole Precious-Jewel Academy And High School (APJAS), we are dedicated to providing a world-class academic environment where intellectual curiosity, technological innovation, and strong moral principles converge.
                </p>
                <p>
                  Our institution nurtures students from early childhood to senior high school, equipping them with cutting-edge skills in software engineering, digital media, robotics, and creative arts, preparing them to excel in top global universities and future industries.
                </p>
              </div>

              {/* Action Buttons Row */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={() => setCurrentView('contact')}
                  className="px-6 py-3.5 rounded-xl font-bold text-sm bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 shadow-xl shadow-amber-500/20 transition-all flex items-center gap-2 transform hover:-translate-y-0.5"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Contact Us</span>
                </button>

                <button
                  onClick={onOpenResumeModal}
                  className="px-6 py-3.5 rounded-xl font-semibold text-sm bg-slate-900 hover:bg-slate-800 text-amber-300 border border-amber-500/40 transition-all flex items-center gap-2"
                >
                  <FileText className="w-4 h-4 text-amber-400" />
                  <span>View My Resume</span>
                </button>

                <button
                  onClick={() => setCurrentView('portfolio')}
                  className="px-5 py-3.5 rounded-xl font-semibold text-sm bg-slate-900/80 hover:bg-slate-800 text-slate-200 border border-slate-700 hover:border-slate-500 transition-all flex items-center gap-2"
                >
                  <Award className="w-4 h-4 text-amber-400" />
                  <span>View Portfolio</span>
                </button>
              </div>

              {/* Trust Badges */}
              <div className="pt-6 border-t border-slate-800/80 grid grid-cols-3 gap-4 text-xs text-slate-400">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>WAEC & Cambridge Dual Accreditation</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>12:1 Student-Faculty Ratio</span>
                </div>
                <div className="flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>25-Acres Green Eco Campus</span>
                </div>
              </div>
            </div>

            {/* Right Column: APJAHS Flyer Card Preview (`APJAHS.png`) */}
            <div className="lg:col-span-5 relative">
              <div className="bg-slate-900/90 border-2 border-amber-500/40 rounded-2xl p-4 shadow-2xl shadow-amber-950/40 space-y-3 relative group">
                <div className="flex items-center justify-between border-b border-amber-500/20 pb-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse"></span>
                    <span className="font-serif font-bold text-xs text-white uppercase tracking-wider">
                      APJAHS Official Admission Flyer
                    </span>
                  </div>
                  <span className="text-[10px] bg-amber-500/20 text-amber-300 font-mono px-2 py-0.5 rounded border border-amber-500/30">
                    APJAHS.png
                  </span>
                </div>

                {/* Flyer Image Container */}
                <div
                  onClick={onOpenFlyerModal}
                  className="relative rounded-xl overflow-hidden border border-slate-800 cursor-pointer group-hover:border-amber-500/60 transition-all"
                >
                  <img
                    src={flyerImage}
                    alt="APJAHS Flyer"
                    className="w-full h-[360px] object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 backdrop-blur-[2px]">
                    <span className="px-3 py-2 bg-amber-500 text-slate-950 font-bold text-xs rounded-lg shadow-lg flex items-center gap-1.5">
                      <Eye className="w-4 h-4" />
                      <span>Click to Zoom & View Flyer</span>
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1 text-xs">
                  <button
                    onClick={onOpenFlyerModal}
                    className="text-amber-400 font-semibold hover:underline flex items-center gap-1"
                  >
                    <span>Full Flyer Details</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                  <button
                    onClick={onOpenApplyModal}
                    className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-lg text-[11px] transition-all"
                  >
                    Apply Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MY SKILLS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900/90 border border-amber-500/20 rounded-2xl p-8 lg:p-12 shadow-2xl space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-block text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3.5 py-1 rounded-full border border-amber-500/20">
              Institutional Specializations & Student Training
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-white">
              My Skills & Core Technical Academies
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto">
              At APJAS, we empower every student with high-demand digital and technical skills through hands-on studio work, real-world project portfolios, and expert industry mentorship.
            </p>
          </div>

          {/* Skill Tabs */}
          <div className="grid sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
            <button
              onClick={() => setSelectedSkill('web')}
              className={`p-4 rounded-xl border text-left transition-all duration-300 flex items-center gap-3 ${
                selectedSkill === 'web'
                  ? 'bg-amber-500/20 border-amber-500 text-amber-300 shadow-lg shadow-amber-500/10'
                  : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
            >
              <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
                <Code className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-sm text-white">Web Design</div>
                <div className="text-[11px] opacity-80">Full-Stack & UI/UX</div>
              </div>
            </button>

            <button
              onClick={() => setSelectedSkill('marketing')}
              className={`p-4 rounded-xl border text-left transition-all duration-300 flex items-center gap-3 ${
                selectedSkill === 'marketing'
                  ? 'bg-amber-500/20 border-amber-500 text-amber-300 shadow-lg shadow-amber-500/10'
                  : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
            >
              <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
                <Megaphone className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-sm text-white">Digital Marketing</div>
                <div className="text-[11px] opacity-80">Branding & Strategy</div>
              </div>
            </button>

            <button
              onClick={() => setSelectedSkill('drone')}
              className={`p-4 rounded-xl border text-left transition-all duration-300 flex items-center gap-3 ${
                selectedSkill === 'drone'
                  ? 'bg-amber-500/20 border-amber-500 text-amber-300 shadow-lg shadow-amber-500/10'
                  : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
            >
              <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
                <Camera className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-sm text-white">Drone Photography</div>
                <div className="text-[11px] opacity-80">Aerial & GIS Survey</div>
              </div>
            </button>
          </div>

          {/* Active Skill Details Display */}
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 lg:p-8 grid md:grid-cols-12 gap-8 items-center">
            {selectedSkill === 'web' && (
              <>
                <div className="md:col-span-7 space-y-4">
                  <span className="text-xs font-bold text-amber-400 uppercase tracking-widest bg-amber-500/10 px-3 py-1 rounded border border-amber-500/30">
                    Skill #1: Modern Web Design & Software Engineering
                  </span>
                  <h3 className="font-serif font-bold text-2xl text-white">
                    Crafting Responsive, High-Performance Web Applications
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Our Web Design academy trains students in HTML5, CSS3, Tailwind CSS, JavaScript, React, and UI/UX design thinking. Students construct live responsive websites, web portals, and web tools for school projects and global competitions.
                  </p>
                  <ul className="grid sm:grid-cols-2 gap-2 text-xs text-amber-200">
                    <li className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-amber-400" /> HTML5, CSS3 & Modern Tailwind</li>
                    <li className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-amber-400" /> React.js & TypeScript Systems</li>
                    <li className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-amber-400" /> Responsive Mobile-First Layouts</li>
                    <li className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-amber-400" /> UI/UX Wireframing & Prototyping</li>
                  </ul>
                  <div className="pt-2">
                    <button
                      onClick={() => setCurrentView('portfolio')}
                      className="px-4 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl transition-all flex items-center gap-2"
                    >
                      <span>Explore Web Design Portfolio Projects</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="md:col-span-5">
                  <img
                    src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80"
                    alt="Web Design Lab"
                    className="w-full h-64 object-cover rounded-xl border border-amber-500/30 shadow-lg"
                  />
                </div>
              </>
            )}

            {selectedSkill === 'marketing' && (
              <>
                <div className="md:col-span-7 space-y-4">
                  <span className="text-xs font-bold text-amber-400 uppercase tracking-widest bg-amber-500/10 px-3 py-1 rounded border border-amber-500/30">
                    Skill #2: Digital Marketing & Strategic Media
                  </span>
                  <h3 className="font-serif font-bold text-2xl text-white">
                    Brand Storytelling, SEO & Social Media Excellence
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Our Digital Marketing program equips students with modern digital communication tools, SEO copywriting, graphic branding, campaign analytics, and broadcast studio skills for modern digital entrepreneurship.
                  </p>
                  <ul className="grid sm:grid-cols-2 gap-2 text-xs text-amber-200">
                    <li className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-amber-400" /> Search Engine Optimization (SEO)</li>
                    <li className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-amber-400" /> Content Creation & Video Media</li>
                    <li className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-amber-400" /> Social Media Strategy & Growth</li>
                    <li className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-amber-400" /> Analytics & Digital Campaigning</li>
                  </ul>
                  <div className="pt-2">
                    <button
                      onClick={() => setCurrentView('portfolio')}
                      className="px-4 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl transition-all flex items-center gap-2"
                    >
                      <span>Explore Media & Marketing Projects</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="md:col-span-5">
                  <img
                    src="https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=800&q=80"
                    alt="Digital Marketing Studio"
                    className="w-full h-64 object-cover rounded-xl border border-amber-500/30 shadow-lg"
                  />
                </div>
              </>
            )}

            {selectedSkill === 'drone' && (
              <>
                <div className="md:col-span-7 space-y-4">
                  <span className="text-xs font-bold text-amber-400 uppercase tracking-widest bg-amber-500/10 px-3 py-1 rounded border border-amber-500/30">
                    Skill #3: Aerial Drone Photography & Spatial Mapping
                  </span>
                  <h3 className="font-serif font-bold text-2xl text-white">
                    Autonomous Drone Flight, 4K Videography & Mapping
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    APJAS operates a dedicated Drone & Aerial Photography Club where students master quadcopter flight physics, 4K aerial cinematography, GIS environmental mapping, and drone maintenance engineering.
                  </p>
                  <ul className="grid sm:grid-cols-2 gap-2 text-xs text-amber-200">
                    <li className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-amber-400" /> 4K Ultra-HD Aerial Videography</li>
                    <li className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-amber-400" /> GIS Terrain & Campus Mapping</li>
                    <li className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-amber-400" /> Quadcopter Maintenance & Flight</li>
                    <li className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-amber-400" /> Spatial Data Analysis & Modeling</li>
                  </ul>
                  <div className="pt-2">
                    <button
                      onClick={() => setCurrentView('portfolio')}
                      className="px-4 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl transition-all flex items-center gap-2"
                    >
                      <span>Explore Drone & Aerial Projects</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="md:col-span-5">
                  <img
                    src="https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=800&q=80"
                    alt="Drone Photography Club"
                    className="w-full h-64 object-cover rounded-xl border border-amber-500/30 shadow-lg"
                  />
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* KEY STATS COUNTER BAR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 border border-amber-500/30 rounded-2xl p-6 sm:p-8 shadow-2xl grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 divide-y md:divide-y-0 md:divide-x divide-slate-800">
          {SCHOOL_STATS.map((stat, idx) => (
            <div key={idx} className={`space-y-1 ${idx > 0 ? 'md:pl-4 pt-4 md:pt-0' : ''}`}>
              <div className="font-serif font-extrabold text-2xl sm:text-3xl text-amber-400">
                {stat.value}
              </div>
              <div className="text-xs font-bold text-white leading-tight">
                {stat.label}
              </div>
              <div className="text-[11px] text-slate-400">
                {stat.detail}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PRINCIPAL'S WELCOME MESSAGE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-slate-900 to-slate-950 border border-amber-500/20 rounded-2xl p-8 lg:p-12 shadow-xl">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 text-center">
              <div className="relative inline-block">
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80"
                  alt="Dr. Elena Adegbole"
                  className="w-48 h-48 sm:w-56 sm:h-56 rounded-full object-cover border-4 border-amber-500/40 shadow-xl mx-auto"
                />
                <div className="absolute bottom-2 right-2 bg-amber-500 text-slate-950 p-2 rounded-full shadow-md">
                  <Award className="w-5 h-5" />
                </div>
              </div>
              <div className="mt-4">
                <h3 className="font-serif font-bold text-xl text-white">Dr. Elena Adegbole</h3>
                <p className="text-xs text-amber-400 font-medium">Founder & Executive Principal</p>
                <p className="text-[11px] text-slate-400 mt-0.5">Ph.D. Harvard • M.Ed. Oxford</p>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-4">
              <div className="inline-block text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-500/10 px-3 py-1 rounded-md border border-amber-500/20">
                Principal's Address
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                "Welcome to a Place Where Potential Meets Purpose"
              </h2>

              <p className="text-sm text-slate-300 leading-relaxed italic border-l-2 border-amber-500 pl-4 py-1">
                "For over three decades, Adegbole Precious-Jewel Academy And High School has operated on a foundational belief: that every child possesses innate genius waiting to be refined like a precious jewel. Our academic environment blends timeless moral values with cutting-edge STEM innovation, preparing our students not just to enter top global universities, but to lead and solve humanity's greatest challenges."
              </p>

              <div className="pt-2 flex items-center justify-between text-xs text-slate-400">
                <span>- Dr. Elena Adegbole, Founder & Executive Principal</span>
                <button
                  onClick={() => setCurrentView('about')}
                  className="text-amber-400 font-semibold hover:underline flex items-center gap-1"
                >
                  <span>Read Full History</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED INNOVATION PORTFOLIO BENTO GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-block text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20 mb-2">
              Student Achievements & Lab Projects
            </div>
            <h2 className="font-serif text-3xl font-bold text-white">
              Student Innovation Portfolios
            </h2>
          </div>

          <button
            onClick={() => setCurrentView('portfolio')}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-amber-300 border border-amber-500/30 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all"
          >
            <span>View All Innovation Portfolios</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredPortfolios.map((item) => (
            <div
              key={item.id}
              onClick={() => setCurrentView('portfolio')}
              className="bg-slate-900 border border-slate-800 hover:border-amber-500/40 rounded-xl overflow-hidden shadow-lg group cursor-pointer transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md px-2.5 py-1 rounded-md text-[10px] font-bold text-amber-300 border border-amber-500/30">
                    {item.category}
                  </div>
                </div>

                <div className="p-5 space-y-2">
                  <h3 className="font-serif font-bold text-base text-white group-hover:text-amber-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-400 line-clamp-2">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-amber-300/80">
                <span>{item.metrics[0]?.label}: <strong className="text-white">{item.metrics[0]?.value}</strong></span>
                <span className="text-amber-400 font-semibold group-hover:translate-x-1 transition-transform">Explore →</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* WORLD CLASS INFRASTRUCTURE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900/80 border border-amber-500/20 rounded-2xl p-8 lg:p-12">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
              World-Class Infrastructure & Learning Hubs
            </h2>
            <p className="text-xs text-slate-400">
              Purpose-built spaces designed to ignite curiosity, enable deep research, and promote wellbeing.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {INFRASTRUCTURE_HIGHLIGHTS.map((infra) => (
              <div key={infra.id} className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-3">
                <img
                  src={infra.image}
                  alt={infra.title}
                  className="w-full h-40 object-cover rounded-lg border border-slate-800"
                />
                <h3 className="font-serif font-bold text-base text-white">{infra.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{infra.description}</p>
                <div className="pt-2 flex flex-wrap gap-1.5">
                  {infra.specs.map((spec, sIdx) => (
                    <span key={sIdx} className="text-[10px] bg-amber-500/10 text-amber-300 border border-amber-500/20 px-2 py-0.5 rounded">
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CALL TO ACTION BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-amber-600 via-amber-700 to-amber-900 rounded-2xl p-8 sm:p-12 shadow-2xl text-slate-950 relative overflow-hidden">
          <div className="max-w-3xl space-y-4 relative z-10">
            <span className="bg-slate-950 text-amber-300 text-xs font-bold px-3 py-1 rounded-full border border-amber-400/40 uppercase tracking-wider">
              Join the APJAS Family
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-white leading-tight">
              Begin Your Child's Journey to Academic & Leadership Distinction
            </h2>
            <p className="text-sm text-amber-100 font-medium leading-relaxed">
              Admissions for the 2025/2026 Academic Session are now open across Pre-School, Primary, Junior High, and Senior High School streams.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={onOpenApplyModal}
                className="px-6 py-3.5 bg-slate-950 hover:bg-slate-900 text-amber-300 font-extrabold text-xs rounded-xl shadow-lg transition-all flex items-center gap-2"
              >
                <GraduationCap className="w-4 h-4 text-amber-400" />
                <span>Submit Student Application</span>
              </button>

              <button
                onClick={onOpenTourModal}
                className="px-6 py-3.5 bg-amber-500/20 hover:bg-amber-500/30 text-white font-bold text-xs rounded-xl border border-amber-300/40 transition-all flex items-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Schedule Campus Visit</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
