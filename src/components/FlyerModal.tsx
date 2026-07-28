import React from 'react';
import { X, Download, Printer, ExternalLink, GraduationCap, Sparkles } from 'lucide-react';
import flyerImage from '../assets/images/apjahs_flyer_1785243645299.jpg';

interface FlyerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenApplyModal: () => void;
}

export const FlyerModal: React.FC<FlyerModalProps> = ({
  isOpen,
  onClose,
  onOpenApplyModal,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-amber-500/40 rounded-2xl max-w-xl w-full my-6 p-6 space-y-4 relative shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-1">
          <span className="text-[10px] uppercase tracking-widest text-amber-400 font-extrabold bg-amber-500/10 px-2.5 py-0.5 rounded border border-amber-500/30">
            Official Poster & Brochure
          </span>
          <h3 className="font-serif font-bold text-xl text-white">
            APJAHS 2026 Official Admission Flyer
          </h3>
          <p className="text-xs text-slate-400">
            Adegbole Precious-Jewel Academy And High School
          </p>
        </div>

        {/* Flyer Image Preview Card */}
        <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden p-2 relative group shadow-inner">
          <img
            src={flyerImage}
            alt="APJAHS Official Admission Flyer"
            className="w-full max-h-[500px] object-contain rounded-lg mx-auto"
          />
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3 pt-2">
          <button
            onClick={() => {
              const link = document.createElement('a');
              link.href = flyerImage;
              link.download = 'APJAHS_2026_Flyer.jpg';
              link.click();
            }}
            className="py-2.5 bg-slate-800 hover:bg-slate-700 text-amber-200 border border-amber-500/30 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5"
          >
            <Download className="w-4 h-4 text-amber-400" />
            <span>Save High-Res Flyer</span>
          </button>

          <button
            onClick={() => {
              onClose();
              onOpenApplyModal();
            }}
            className="py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-xs rounded-xl shadow-lg transition-all flex items-center justify-center gap-1.5"
          >
            <GraduationCap className="w-4 h-4" />
            <span>Apply For Admission</span>
          </button>
        </div>
      </div>
    </div>
  );
};
