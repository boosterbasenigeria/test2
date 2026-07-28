import React from 'react';
import {
  FileText,
  Award,
  BookOpen,
  GraduationCap,
  X,
  CheckCircle2,
  Download,
  Calendar,
  Building2,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenApplyModal: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({
  isOpen,
  onClose,
  onOpenApplyModal,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-amber-500/40 rounded-2xl max-w-3xl w-full my-8 p-6 sm:p-8 space-y-6 relative shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Resume Header Banner */}
        <div className="border-b border-amber-500/20 pb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-700 p-0.5 shadow-lg shrink-0">
              <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
                <GraduationCap className="w-8 h-8 text-amber-400" />
              </div>
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-widest text-amber-400 font-extrabold bg-amber-500/10 px-2.5 py-0.5 rounded border border-amber-500/30">
                Official Institutional Profile
              </span>
              <h2 className="font-serif font-bold text-2xl text-white mt-1">
                APJAS - Institutional Resume & CV
              </h2>
              <p className="text-xs text-slate-400">
                Adegbole Precious-Jewel Academy And High School • Victoria Island Annex
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              alert('Downloading APJAS Official Resume & Prospectus (PDF)...');
            }}
            className="px-4 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-2 shrink-0"
          >
            <Download className="w-4 h-4" />
            <span>Download PDF Resume</span>
          </button>
        </div>

        {/* Executive Summary */}
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-2">
          <h3 className="font-serif font-bold text-sm text-amber-300 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Executive Overview & Mission Statement</span>
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Founded in 1994, Adegbole Precious-Jewel Academy And High School (APJAS) is an elite co-educational institution specializing in STEAM innovation, dual Cambridge & WAEC accreditation, character building, and digital technology mastery. With 30 years of academic distinction, APJAS produces leaders who consistently rank in the top 1% of national and international examinations.
          </p>
        </div>

        {/* Resume Content Sections Grid */}
        <div className="grid md:grid-cols-2 gap-6 text-xs">
          {/* Key Qualifications & Accreditations */}
          <div className="space-y-4">
            <h4 className="font-serif font-bold text-white text-sm border-l-2 border-amber-500 pl-2.5 flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-400" />
              <span>Accreditations & Certifications</span>
            </h4>
            <ul className="space-y-2.5 text-slate-300">
              <li className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                <div className="font-bold text-white">Cambridge International School (#NG842)</div>
                <div className="text-[11px] text-slate-400">Licensed IGCSE, A-Levels & Primary Checkpoint Center</div>
              </li>
              <li className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                <div className="font-bold text-white">WAEC & NECO Gold Distinction Grade A</div>
                <div className="text-[11px] text-slate-400">Approved Senior Secondary Examination Center</div>
              </li>
              <li className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                <div className="font-bold text-white">Lagos State Ministry of Education Quality Badge</div>
                <div className="text-[11px] text-slate-400">Fully Registered and Accredited Private High School</div>
              </li>
            </ul>
          </div>

          {/* Core Technical & Academic Competencies */}
          <div className="space-y-4">
            <h4 className="font-serif font-bold text-white text-sm border-l-2 border-amber-500 pl-2.5 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-amber-400" />
              <span>Core Institutional Competencies</span>
            </h4>
            <div className="space-y-2">
              <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                <div className="font-bold text-amber-300">Web Design & Software Engineering</div>
                <div className="text-[11px] text-slate-400">Full-stack coding, React, Python, and UI/UX design labs.</div>
              </div>
              <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                <div className="font-bold text-amber-300">Digital Marketing & Media Production</div>
                <div className="text-[11px] text-slate-400">Branding, broadcast journalism, and digital strategy.</div>
              </div>
              <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                <div className="font-bold text-amber-300">Drone Photography & GIS Mapping</div>
                <div className="text-[11px] text-slate-400">Aerial surveying, autonomous flight, and spatial robotics.</div>
              </div>
            </div>
          </div>
        </div>

        {/* Milestone Statistics */}
        <div className="border-t border-slate-800 pt-4 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
            <div className="font-serif font-bold text-lg text-amber-400">100%</div>
            <div className="text-[10px] text-slate-400">WASSCE Pass Rate</div>
          </div>
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
            <div className="font-serif font-bold text-lg text-amber-400">98.4%</div>
            <div className="text-[10px] text-slate-400">University Placement</div>
          </div>
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
            <div className="font-serif font-bold text-lg text-amber-400">1,250+</div>
            <div className="text-[10px] text-slate-400">Alumni Worldwide</div>
          </div>
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
            <div className="font-serif font-bold text-lg text-amber-400">30 Yrs</div>
            <div className="text-[10px] text-slate-400">Academic Excellence</div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="border-t border-slate-800 pt-4 flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 text-slate-300 hover:text-white font-semibold text-xs rounded-xl"
          >
            Close Resume
          </button>
          <button
            onClick={() => {
              onClose();
              onOpenApplyModal();
            }}
            className="px-5 py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-xs rounded-xl shadow-lg transition-all flex items-center gap-1.5"
          >
            <GraduationCap className="w-4 h-4" />
            <span>Apply to APJAS Now</span>
          </button>
        </div>
      </div>
    </div>
  );
};
