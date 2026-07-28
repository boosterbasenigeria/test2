import React, { useState } from 'react';
import { GraduationCap, CheckCircle2, X, Send, User, FileText, Award } from 'lucide-react';

interface ApplyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ApplyModal: React.FC<ApplyModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [studentInfo, setStudentInfo] = useState({
    studentName: '',
    dob: '',
    gender: 'Male',
    gradeApplying: 'Junior High School (Grade 7)',
    prevSchool: '',
    parentName: '',
    parentEmail: '',
    parentPhone: '',
    residentialAddress: '',
  });

  const [applicationRef, setApplicationRef] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmitApplication = (e: React.FormEvent) => {
    e.preventDefault();
    const appRef = 'APJ-2025-' + Math.floor(100000 + Math.random() * 900000);
    setApplicationRef(appRef);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-amber-500/40 rounded-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 relative shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-1">
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">
            2025/2026 Academic Portal
          </span>
          <h3 className="font-serif font-bold text-2xl text-white">Student Admission Application</h3>
          <p className="text-xs text-slate-400">
            Adegbole Precious-Jewel Academy And High School Entrance Registration
          </p>
        </div>

        {applicationRef ? (
          <div className="bg-emerald-950/90 border border-emerald-500/40 rounded-xl p-6 space-y-4 text-emerald-200 text-xs">
            <div className="flex items-center gap-2 font-serif font-bold text-lg text-emerald-400">
              <CheckCircle2 className="w-6 h-6" />
              <span>Application Submitted Successfully!</span>
            </div>

            <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl space-y-2 text-xs">
              <div className="flex justify-between border-b border-slate-800 pb-2">
                <span className="text-slate-400">Application Reference ID:</span>
                <span className="font-mono font-bold text-amber-400">#{applicationRef}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Applicant Student:</span>
                <span className="font-bold text-white">{studentInfo.studentName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Grade Level:</span>
                <span className="text-amber-300">{studentInfo.gradeApplying}</span>
              </div>
            </div>

            <p className="leading-relaxed text-slate-300">
              An official admission processing packet, entrance examination syllabus, and date schedule have been sent to <strong className="text-white">{studentInfo.parentEmail}</strong>.
            </p>

            <button
              onClick={() => {
                setApplicationRef(null);
                onClose();
              }}
              className="w-full py-3 bg-emerald-800 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs transition-all"
            >
              Return to School Portal
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmitApplication} className="space-y-4">
            {step === 1 && (
              <div className="space-y-4">
                <div className="text-xs font-bold text-amber-400 uppercase border-b border-slate-800 pb-2">
                  Step 1: Student Information
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Student Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={studentInfo.studentName}
                    onChange={(e) => setStudentInfo({ ...studentInfo, studentName: e.target.value })}
                    placeholder="e.g. Jewel Precious Olawale"
                    className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 focus:border-amber-500 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Date of Birth *
                    </label>
                    <input
                      type="date"
                      required
                      value={studentInfo.dob}
                      onChange={(e) => setStudentInfo({ ...studentInfo, dob: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 focus:border-amber-500 rounded-lg text-xs text-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Gender
                    </label>
                    <select
                      value={studentInfo.gender}
                      onChange={(e) => setStudentInfo({ ...studentInfo, gender: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 focus:border-amber-500 rounded-lg text-xs text-white focus:outline-none"
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Grade Applying For *
                  </label>
                  <select
                    value={studentInfo.gradeApplying}
                    onChange={(e) => setStudentInfo({ ...studentInfo, gradeApplying: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 focus:border-amber-500 rounded-lg text-xs text-white focus:outline-none"
                  >
                    <option value="Early Years & Pre-School">Early Years & Pre-School</option>
                    <option value="Primary School (Grade 1-6)">Primary School (Grade 1-6)</option>
                    <option value="Junior High School (Grade 7-9)">Junior High School (Grade 7-9)</option>
                    <option value="Senior High - Science & Tech Track">Senior High - Science & Tech Track</option>
                    <option value="Senior High - Commercial Track">Senior High - Commercial Track</option>
                    <option value="Senior High - Arts Track">Senior High - Arts Track</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Previous School Attended
                  </label>
                  <input
                    type="text"
                    value={studentInfo.prevSchool}
                    onChange={(e) => setStudentInfo({ ...studentInfo, prevSchool: e.target.value })}
                    placeholder="e.g. St. Jude International Academy"
                    className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 focus:border-amber-500 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="w-full py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl shadow-lg transition-all"
                >
                  Continue to Parent Details →
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <div className="text-xs font-bold text-amber-400 uppercase border-b border-slate-800 pb-2">
                  Step 2: Parent / Guardian Details
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Parent/Guardian Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={studentInfo.parentName}
                    onChange={(e) => setStudentInfo({ ...studentInfo, parentName: e.target.value })}
                    placeholder="e.g. Dr. & Mrs. Olawale"
                    className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 focus:border-amber-500 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Parent Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={studentInfo.parentEmail}
                      onChange={(e) => setStudentInfo({ ...studentInfo, parentEmail: e.target.value })}
                      placeholder="parent@example.com"
                      className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 focus:border-amber-500 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Parent Phone *
                    </label>
                    <input
                      type="tel"
                      required
                      value={studentInfo.parentPhone}
                      onChange={(e) => setStudentInfo({ ...studentInfo, parentPhone: e.target.value })}
                      placeholder="+234 812 345 6789"
                      className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 focus:border-amber-500 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Residential Address
                  </label>
                  <input
                    type="text"
                    value={studentInfo.residentialAddress}
                    onChange={(e) => setStudentInfo({ ...studentInfo, residentialAddress: e.target.value })}
                    placeholder="Residential address in Lagos or state of origin"
                    className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 focus:border-amber-500 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none"
                  />
                </div>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="w-1/3 py-3 bg-slate-800 text-slate-300 font-bold text-xs rounded-xl"
                  >
                    ← Back
                  </button>
                  <button
                    type="submit"
                    className="w-2/3 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
                  >
                    <GraduationCap className="w-4 h-4" />
                    <span>Submit Student Application</span>
                  </button>
                </div>
              </div>
            )}
          </form>
        )}
      </div>
    </div>
  );
};
