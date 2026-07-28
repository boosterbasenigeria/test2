import React from 'react';
import { PageView } from '../types';
import { SCHOOL_INFO, FACULTY_LEADERSHIP } from '../data/schoolData';
import {
  GraduationCap,
  Award,
  BookOpen,
  Users,
  ShieldCheck,
  CheckCircle2,
  Heart,
  Globe,
  Lightbulb,
  Compass,
} from 'lucide-react';

interface AboutViewProps {
  setCurrentView: (view: PageView) => void;
  onOpenApplyModal: () => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ setCurrentView, onOpenApplyModal }) => {
  const coreValues = [
    {
      title: "Integrity & Ethics",
      icon: <ShieldCheck className="w-6 h-6 text-amber-400" />,
      description: "Instilling uncompromising moral principles, honesty, and accountability in every action.",
    },
    {
      title: "Academic Excellence",
      icon: <Award className="w-6 h-6 text-amber-400" />,
      description: "Pushing intellectual boundaries through rigorous inquiry, research, and mastery.",
    },
    {
      title: "STEM & Creative Innovation",
      icon: <Lightbulb className="w-6 h-6 text-amber-400" />,
      description: "Empowering students to harness robotics, coding, design, and green energy to solve real challenges.",
    },
    {
      title: "Servant Leadership",
      icon: <Compass className="w-6 h-6 text-amber-400" />,
      description: "Cultivating leaders who serve their communities with empathy, humility, and vision.",
    },
    {
      title: "Global Citizenship",
      icon: <Globe className="w-6 h-6 text-amber-400" />,
      description: "Preparing students for international scholarship, diplomacy, and cross-cultural understanding.",
    },
    {
      title: "Empathy & Community",
      icon: <Heart className="w-6 h-6 text-amber-400" />,
      description: "Fostering an inclusive, caring environment where every voice is valued and nurtured.",
    },
  ];

  return (
    <div className="space-y-16 pb-16">
      {/* ABOUT HERO */}
      <section className="bg-slate-950 text-white py-16 border-b border-amber-500/20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-4">
            <div className="inline-block text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
              Est. 1994 • Our Legacy & Heritage
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-white leading-tight">
              Our Legacy of Academic Excellence & Moral Leadership
            </h1>
            <p className="text-base text-slate-300 leading-relaxed">
              For over 30 years, Adegbole Precious-Jewel Academy And High School (APJAS) has pioneered transformative education, shaping scholars who excel in world universities and champion societal progress.
            </p>
          </div>
        </div>
      </section>

      {/* OUR HISTORY & FOUNDING STORY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
              Three Decades of Growth
            </span>
            <h2 className="font-serif text-3xl font-bold text-white">
              From a Visionary Beginning to Africa's Premier High School
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Founded in 1994 by Dr. Elena Adegbole, APJAS started with a single class of 18 eager students in Lagos. Driven by an unyielding commitment to academic discipline, moral integrity, and practical innovation, the school rapidly expanded into a 25-acre state-of-the-art educational complex serving over 1,400 students across Pre-School, Primary, Junior High, and Senior High School levels.
            </p>
            <p className="text-sm text-slate-300 leading-relaxed">
              Today, APJAS alumni can be found leading biomedical research teams at Oxford, software architecture groups in Silicon Valley, economic policy forums in Geneva, and community development initiatives across West Africa.
            </p>

            <div className="pt-2 grid grid-cols-2 gap-4 text-xs font-medium">
              <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-xl">
                <div className="text-amber-400 font-serif font-extrabold text-xl">1,400+</div>
                <div className="text-slate-300 font-bold">Enrolled Scholars</div>
              </div>
              <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-xl">
                <div className="text-amber-400 font-serif font-extrabold text-xl">5,000+</div>
                <div className="text-slate-300 font-bold">Global Alumni Network</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden border-2 border-amber-500/30 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=80"
                alt="APJAS Students & Faculty"
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4 bg-slate-900/90 backdrop-blur-md p-4 rounded-xl border border-amber-500/30 text-xs text-amber-200">
                <span className="font-serif font-bold text-white block text-sm">30 Years of Character & Knowledge</span>
                Nurturing well-rounded scholars through academic rigor and ethical leadership.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION & VISION BENTO CARDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Mission */}
          <div className="bg-gradient-to-br from-slate-900 to-slate-950 border border-amber-500/30 rounded-2xl p-8 shadow-xl space-y-4">
            <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-300">
              <BookOpen className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-2xl text-white">Our Mission</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              To provide a transformative, holistic educational experience that equips students with academic mastery, critical inquiry skills, technological innovation capabilities, and unshakeable ethical character, preparing them to lead and serve in a dynamic global society.
            </p>
            <ul className="text-xs text-amber-200 space-y-2 pt-2">
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-amber-400" /> Rigorous dual-curriculum academic standard</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-amber-400" /> Hands-on STEM and creative arts practical labs</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-amber-400" /> Character building and community stewardship</li>
            </ul>
          </div>

          {/* Vision */}
          <div className="bg-gradient-to-br from-slate-900 to-slate-950 border border-amber-500/30 rounded-2xl p-8 shadow-xl space-y-4">
            <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-300">
              <Globe className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-2xl text-white">Our Vision</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              To be Africa's premier center of primary and secondary educational distinction—recognized globally for producing visionary thinkers, groundbreaking innovators, and compassionate leaders who shape the future.
            </p>
            <ul className="text-xs text-amber-200 space-y-2 pt-2">
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-amber-400" /> Global university admissions benchmark</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-amber-400" /> Sustainable eco-friendly campus infrastructure</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-amber-400" /> AI & tech-integrated learning pathways</li>
            </ul>
          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">
            The APJAS Standard
          </span>
          <h2 className="font-serif text-3xl font-bold text-white">Our Core Values</h2>
          <p className="text-xs text-slate-400">
            The six pillars that guide our daily interactions, curriculum design, and student growth.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {coreValues.map((val, idx) => (
            <div
              key={idx}
              className="bg-slate-900 border border-slate-800 hover:border-amber-500/40 rounded-xl p-6 transition-all duration-300 shadow-md space-y-3"
            >
              <div className="w-12 h-12 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mb-2">
                {val.icon}
              </div>
              <h3 className="font-serif font-bold text-lg text-white">{val.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{val.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* LEADERSHIP & GOVERNANCE FACULTY GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">
            Expert Governance
          </span>
          <h2 className="font-serif text-3xl font-bold text-white">Leadership & Governance Team</h2>
          <p className="text-xs text-slate-400">
            Guided by world-class educators, researchers, and academic leaders.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {FACULTY_LEADERSHIP.map((fac) => (
            <div
              key={fac.id}
              className="bg-slate-900 border border-slate-800 hover:border-amber-500/40 rounded-xl overflow-hidden shadow-lg p-5 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <img
                  src={fac.image}
                  alt={fac.name}
                  className="w-full h-52 object-cover rounded-lg border border-slate-800"
                />
                <div>
                  <h3 className="font-serif font-bold text-lg text-white">{fac.name}</h3>
                  <p className="text-xs text-amber-400 font-semibold">{fac.role}</p>
                  <p className="text-[11px] text-slate-400 mt-1">{fac.degree}</p>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{fac.bio}</p>
              </div>

              {fac.quote && (
                <div className="pt-3 border-t border-slate-800/80 italic text-[11px] text-amber-200/80">
                  "{fac.quote}"
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CTA FOOTER BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 border border-amber-500/30 rounded-2xl p-8 text-center space-y-4">
          <h2 className="font-serif text-2xl font-bold text-white">Experience the APJAS Difference</h2>
          <p className="text-xs text-slate-400 max-w-xl mx-auto">
            Schedule a visit to tour our 25-acre campus, meet our faculty, and discover how we can partner in your child's education.
          </p>
          <div className="flex justify-center gap-4 pt-2">
            <button
              onClick={onOpenApplyModal}
              className="px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl shadow-lg transition-all"
            >
              Apply Online Now
            </button>
            <button
              onClick={() => setCurrentView('contact')}
              className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-amber-200 font-semibold text-xs rounded-xl border border-amber-500/30 transition-all"
            >
              Contact Admissions
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
