import React, { useState } from 'react';
import { PageView, FeeCalculationInput } from '../types';
import { SCHOOL_INFO } from '../data/schoolData';
import {
  Calculator,
  CheckCircle2,
  DollarSign,
  Download,
  Mail,
  Send,
  Sparkles,
  Info,
  ChevronRight,
  Printer,
  X,
} from 'lucide-react';

interface FeeCalculatorViewProps {
  setCurrentView: (view: PageView) => void;
  onOpenApplyModal: () => void;
}

export const FeeCalculatorView: React.FC<FeeCalculatorViewProps> = ({
  setCurrentView,
  onOpenApplyModal,
}) => {
  const [calcInput, setCalcInput] = useState<FeeCalculationInput>({
    gradeLevel: 'junior',
    isBoarder: false,
    numberOfChildren: 1,
    addShuttle: true,
    addRobotics: true,
    addMusicAcademy: false,
    addOlympiadPrep: false,
    paymentFrequency: 'termly',
  });

  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [parentName, setParentName] = useState('');
  const [parentEmail, setParentEmail] = useState('');
  const [quoteSent, setQuoteSent] = useState(false);

  // Fee Schedules per term (NGN ₦)
  const baseTuitionMap = {
    preschool: 250000,
    primary: 380000,
    junior: 520000,
    senior_science: 680000,
    senior_commercial: 640000,
    senior_arts: 620000,
  };

  const gradeNameMap = {
    preschool: 'Early Years & Pre-School',
    primary: 'Primary School (Grades 1-6)',
    junior: 'Junior High (Grades 7-9)',
    senior_science: 'Senior High - Science & Tech Track',
    senior_commercial: 'Senior High - Commercial Track',
    senior_arts: 'Senior High - Arts Track',
  };

  const boardingFeePerTerm = 450000;
  const shuttleFeePerTerm = 80000;
  const roboticsFeePerTerm = 45000;
  const musicFeePerTerm = 35000;
  const olympiadFeePerTerm = 60000;

  // Calculation Logic
  const baseTuition = baseTuitionMap[calcInput.gradeLevel];
  const boardingCost = calcInput.isBoarder ? boardingFeePerTerm : 0;
  
  let addOnsTotal = 0;
  if (calcInput.addShuttle) addOnsTotal += shuttleFeePerTerm;
  if (calcInput.addRobotics) addOnsTotal += roboticsFeePerTerm;
  if (calcInput.addMusicAcademy) addOnsTotal += musicFeePerTerm;
  if (calcInput.addOlympiadPrep) addOnsTotal += olympiadFeePerTerm;

  const perChildTermSubtotal = baseTuition + boardingCost + addOnsTotal;

  // Sibling discount logic
  let totalTuitionBeforeDiscount = perChildTermSubtotal * calcInput.numberOfChildren;
  let siblingDiscountAmount = 0;

  if (calcInput.numberOfChildren >= 2) {
    // 10% discount on 2nd child's tuition base
    siblingDiscountAmount += baseTuition * 0.10;
  }
  if (calcInput.numberOfChildren >= 3) {
    // 15% discount on 3rd+ children tuition base
    siblingDiscountAmount += (baseTuition * 0.15) * (calcInput.numberOfChildren - 2);
  }

  let totalAfterSiblingDiscount = totalTuitionBeforeDiscount - siblingDiscountAmount;

  // Payment frequency multiplier & annual prepayment discount (5%)
  let finalCalculatedTotal = totalAfterSiblingDiscount;
  let annualDiscountAmount = 0;

  if (calcInput.paymentFrequency === 'annually') {
    // 3 terms in an academic year
    const fullYearTotal = totalAfterSiblingDiscount * 3;
    annualDiscountAmount = fullYearTotal * 0.05; // 5% discount
    finalCalculatedTotal = fullYearTotal - annualDiscountAmount;
  }

  const formatCurrency = (amount: number) => {
    return '₦' + Math.round(amount).toLocaleString();
  };

  const handleSendQuote = (e: React.FormEvent) => {
    e.preventDefault();
    setQuoteSent(true);
    setTimeout(() => {
      setQuoteSent(false);
      setQuoteModalOpen(false);
    }, 4000);
  };

  return (
    <div className="space-y-16 pb-16">
      {/* HERO SECTION */}
      <section className="bg-slate-950 text-white py-16 border-b border-amber-500/20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-4">
            <div className="inline-block text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
              Interactive Financial Estimator
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-white leading-tight">
              Tuition & Fee Calculator
            </h1>
            <p className="text-base text-slate-300 leading-relaxed">
              Calculate estimated tuition fees, boarding options, extra-curricular academies, sibling discounts, and annual prepayment savings in real time.
            </p>
          </div>
        </div>
      </section>

      {/* CALCULATOR MAIN GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left: Interactive Controls (8 cols) */}
          <div className="lg:col-span-7 bg-slate-900 border border-amber-500/20 rounded-2xl p-6 sm:p-8 shadow-xl space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <h2 className="font-serif font-bold text-xl text-white flex items-center gap-2">
                <Calculator className="w-5 h-5 text-amber-400" />
                <span>Configure Student Plan</span>
              </h2>
              <span className="text-xs text-amber-400 font-mono">2025/2026 Academic Year</span>
            </div>

            {/* 1. Grade Level Selector */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
                1. Select Academic Grade Level
              </label>
              <select
                value={calcInput.gradeLevel}
                onChange={(e) =>
                  setCalcInput({ ...calcInput, gradeLevel: e.target.value as any })
                }
                className="w-full px-4 py-3 bg-slate-950 border border-slate-700 focus:border-amber-500 rounded-xl text-xs text-white focus:outline-none"
              >
                <option value="preschool">Early Years & Pre-School (Ages 2-5)</option>
                <option value="primary">Primary School (Grades 1-6)</option>
                <option value="junior">Junior High School (Grades 7-9)</option>
                <option value="senior_science">Senior High - Science & Tech Track (Grades 10-12)</option>
                <option value="senior_commercial">Senior High - Commercial Track (Grades 10-12)</option>
                <option value="senior_arts">Senior High - Arts & Humanities Track (Grades 10-12)</option>
              </select>
            </div>

            {/* 2. Boarding vs Day Student */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
                2. Residence & Boarding Accommodation
              </label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setCalcInput({ ...calcInput, isBoarder: false })}
                  className={`p-3.5 rounded-xl border text-xs font-semibold text-left transition-all ${
                    !calcInput.isBoarder
                      ? 'bg-amber-500/20 border-amber-500 text-amber-300'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  <div className="font-bold text-sm">Day Student</div>
                  <div className="text-[11px] opacity-80">Attends daily classes only</div>
                </button>

                <button
                  type="button"
                  onClick={() => setCalcInput({ ...calcInput, isBoarder: true })}
                  className={`p-3.5 rounded-xl border text-xs font-semibold text-left transition-all ${
                    calcInput.isBoarder
                      ? 'bg-amber-500/20 border-amber-500 text-amber-300'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  <div className="font-bold text-sm">Boarding House</div>
                  <div className="text-[11px] opacity-80">+₦450,000 / Term (Meals & Lodge)</div>
                </button>
              </div>
            </div>

            {/* 3. Number of Children (Sibling Discount) */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
                  3. Number of Enrolled Children
                </label>
                {calcInput.numberOfChildren >= 2 && (
                  <span className="text-[11px] text-amber-400 font-bold bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30">
                    ★ Sibling Discount Active!
                  </span>
                )}
              </div>
              <div className="flex items-center gap-3">
                {[1, 2, 3, 4].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setCalcInput({ ...calcInput, numberOfChildren: num })}
                    className={`flex-1 py-2.5 rounded-xl font-bold text-xs border transition-all ${
                      calcInput.numberOfChildren === num
                        ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md'
                        : 'bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    {num} {num === 1 ? 'Child' : 'Children'}
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Optional Extra Services */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
                4. Optional Enrichment & Transportation Add-Ons
              </label>
              <div className="grid sm:grid-cols-2 gap-3 text-xs">
                {/* Shuttle */}
                <label className="flex items-center justify-between p-3 bg-slate-950 border border-slate-800 rounded-xl cursor-pointer hover:border-slate-700">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={calcInput.addShuttle}
                      onChange={(e) =>
                        setCalcInput({ ...calcInput, addShuttle: e.target.checked })
                      }
                      className="accent-amber-500 w-4 h-4"
                    />
                    <span className="text-white font-medium">Shuttle Bus Service</span>
                  </div>
                  <span className="text-amber-400 font-mono">+₦80k/term</span>
                </label>

                {/* Robotics */}
                <label className="flex items-center justify-between p-3 bg-slate-950 border border-slate-800 rounded-xl cursor-pointer hover:border-slate-700">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={calcInput.addRobotics}
                      onChange={(e) =>
                        setCalcInput({ ...calcInput, addRobotics: e.target.checked })
                      }
                      className="accent-amber-500 w-4 h-4"
                    />
                    <span className="text-white font-medium">Robotics & Tech Club</span>
                  </div>
                  <span className="text-amber-400 font-mono">+₦45k/term</span>
                </label>

                {/* Music Academy */}
                <label className="flex items-center justify-between p-3 bg-slate-950 border border-slate-800 rounded-xl cursor-pointer hover:border-slate-700">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={calcInput.addMusicAcademy}
                      onChange={(e) =>
                        setCalcInput({ ...calcInput, addMusicAcademy: e.target.checked })
                      }
                      className="accent-amber-500 w-4 h-4"
                    />
                    <span className="text-white font-medium">Music Academy & Instruments</span>
                  </div>
                  <span className="text-amber-400 font-mono">+₦35k/term</span>
                </label>

                {/* SAT / Olympiad */}
                <label className="flex items-center justify-between p-3 bg-slate-950 border border-slate-800 rounded-xl cursor-pointer hover:border-slate-700">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={calcInput.addOlympiadPrep}
                      onChange={(e) =>
                        setCalcInput({ ...calcInput, addOlympiadPrep: e.target.checked })
                      }
                      className="accent-amber-500 w-4 h-4"
                    />
                    <span className="text-white font-medium">SAT & Olympiad Prep</span>
                  </div>
                  <span className="text-amber-400 font-mono">+₦60k/term</span>
                </label>
              </div>
            </div>

            {/* 5. Payment Frequency */}
            <div className="space-y-2 pt-2">
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
                5. Payment Term Schedule
              </label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setCalcInput({ ...calcInput, paymentFrequency: 'termly' })}
                  className={`p-3 rounded-xl border text-xs font-semibold transition-all ${
                    calcInput.paymentFrequency === 'termly'
                      ? 'bg-amber-500/20 border-amber-500 text-amber-300'
                      : 'bg-slate-950 border-slate-800 text-slate-400'
                  }`}
                >
                  Pay Per Term (3 Terms/Year)
                </button>

                <button
                  type="button"
                  onClick={() => setCalcInput({ ...calcInput, paymentFrequency: 'annually' })}
                  className={`p-3 rounded-xl border text-xs font-semibold transition-all ${
                    calcInput.paymentFrequency === 'annually'
                      ? 'bg-amber-500/20 border-amber-500 text-amber-300'
                      : 'bg-slate-950 border-slate-800 text-slate-400'
                  }`}
                >
                  Pay Full Year Upfront (Save 5%!)
                </button>
              </div>
            </div>
          </div>

          {/* Right: Calculated Summary Display Card (5 cols) */}
          <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 via-slate-950 to-amber-950/40 border-2 border-amber-500/40 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6 sticky top-28">
            <div className="border-b border-amber-500/20 pb-4">
              <span className="text-[10px] uppercase tracking-widest text-amber-400 font-extrabold block">
                Estimated Summary
              </span>
              <h3 className="font-serif font-bold text-xl text-white">Tuition Breakdown</h3>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between text-slate-300">
                <span>Selected Track:</span>
                <span className="font-semibold text-white text-right max-w-[180px]">
                  {gradeNameMap[calcInput.gradeLevel]}
                </span>
              </div>

              <div className="flex justify-between text-slate-300">
                <span>Base Tuition (Per Term):</span>
                <span className="font-mono font-semibold text-white">
                  {formatCurrency(baseTuition)}
                </span>
              </div>

              {calcInput.isBoarder && (
                <div className="flex justify-between text-slate-300">
                  <span>Boarding & Lodging:</span>
                  <span className="font-mono text-amber-300">
                    +{formatCurrency(boardingFeePerTerm)}
                  </span>
                </div>
              )}

              {addOnsTotal > 0 && (
                <div className="flex justify-between text-slate-300">
                  <span>Add-Ons Total:</span>
                  <span className="font-mono text-amber-300">
                    +{formatCurrency(addOnsTotal)}
                  </span>
                </div>
              )}

              <div className="flex justify-between text-slate-300">
                <span>Enrolled Children:</span>
                <span className="font-semibold text-white">{calcInput.numberOfChildren} Child(ren)</span>
              </div>

              {siblingDiscountAmount > 0 && (
                <div className="flex justify-between text-emerald-400 font-semibold bg-emerald-950/50 p-2 rounded-lg border border-emerald-500/30">
                  <span>Sibling Discount:</span>
                  <span className="font-mono">-{formatCurrency(siblingDiscountAmount)} / term</span>
                </div>
              )}

              {annualDiscountAmount > 0 && (
                <div className="flex justify-between text-emerald-400 font-semibold bg-emerald-950/50 p-2 rounded-lg border border-emerald-500/30">
                  <span>Annual Prepayment Discount (5%):</span>
                  <span className="font-mono">-{formatCurrency(annualDiscountAmount)}</span>
                </div>
              )}
            </div>

            {/* Total Highlight */}
            <div className="pt-4 border-t border-amber-500/30 space-y-1">
              <div className="text-xs text-slate-400 uppercase font-semibold">
                Total Estimated Payable ({calcInput.paymentFrequency === 'annually' ? 'Full Year' : 'Per Term'})
              </div>
              <div className="font-serif font-extrabold text-3xl text-amber-400">
                {formatCurrency(finalCalculatedTotal)}
              </div>
              <div className="text-[11px] text-slate-400">
                Equivalent to approx. ${Math.round(finalCalculatedTotal / 1500).toLocaleString()} USD
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <button
                onClick={() => setQuoteModalOpen(true)}
                className="w-full py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-xs rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <Printer className="w-4 h-4" />
                <span>Generate Official Quote PDF / Email</span>
              </button>

              <button
                onClick={onOpenApplyModal}
                className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-amber-200 font-bold text-xs rounded-xl border border-amber-500/30 transition-all flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4 text-amber-400" />
                <span>Proceed to Admission Application</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* QUOTE MODAL */}
      {quoteModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-amber-500/40 rounded-2xl max-w-lg w-full p-6 sm:p-8 space-y-6 relative shadow-2xl">
            <button
              onClick={() => setQuoteModalOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1">
              <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">
                Official Estimate
              </span>
              <h3 className="font-serif font-bold text-xl text-white">Receive Fee Estimate via Email</h3>
            </div>

            {quoteSent ? (
              <div className="bg-emerald-950 border border-emerald-500/40 rounded-xl p-4 text-xs text-emerald-300 space-y-2">
                <p className="font-bold">✓ Quote Successfully Sent!</p>
                <p>
                  A copy of this itemized fee breakdown for {parentName || 'Parent'} has been emailed to {parentEmail || 'your inbox'}.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSendQuote} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Parent/Guardian Name</label>
                  <input
                    type="text"
                    required
                    value={parentName}
                    onChange={(e) => setParentName(e.target.value)}
                    placeholder="e.g. Dr. Samuel Adegbole"
                    className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 focus:border-amber-500 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={parentEmail}
                    onChange={(e) => setParentEmail(e.target.value)}
                    placeholder="e.g. parent@example.com"
                    className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 focus:border-amber-500 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none"
                  />
                </div>

                <div className="bg-slate-950 border border-slate-800 p-3 rounded-lg text-xs text-slate-300 space-y-1">
                  <div className="font-semibold text-amber-400">Summary Quote Amount:</div>
                  <div className="font-mono text-base font-bold text-white">{formatCurrency(finalCalculatedTotal)}</div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
                >
                  <Mail className="w-4 h-4" />
                  <span>Send PDF Quote to My Email</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
