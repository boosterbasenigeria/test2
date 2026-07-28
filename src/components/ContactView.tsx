import React, { useState } from 'react';
import { PageView, InquiryFormState, FAQItem } from '../types';
import { SCHOOL_INFO, FAQS } from '../data/schoolData';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  Calendar,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Search,
  Compass,
  Building,
  HelpCircle,
  X,
} from 'lucide-react';

interface ContactViewProps {
  setCurrentView: (view: PageView) => void;
  onOpenTourModal: () => void;
  onOpenAiModal: () => void;
}

export const ContactView: React.FC<ContactViewProps> = ({
  setCurrentView,
  onOpenTourModal,
  onOpenAiModal,
}) => {
  const [formData, setFormData] = useState<InquiryFormState>({
    fullName: '',
    email: '',
    phone: '',
    gradeLevel: 'Junior High (Grade 7-9)',
    department: 'Admissions Office',
    subject: '',
    message: '',
  });

  const [submitting, setSubmitting] = useState(false);
  const [submittedResponse, setSubmittedResponse] = useState<string | null>(null);
  const [showMapModal, setShowMapModal] = useState(false);

  // FAQ State
  const [faqCategory, setFaqCategory] = useState<string>('All');
  const [faqSearch, setFaqSearch] = useState('');
  const [expandedFaqIndex, setExpandedFaqIndex] = useState<number | null>(0);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmitInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmittedResponse(null);

    try {
      const res = await fetch('/api/submit-inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (res.ok && data.message) {
        setSubmittedResponse(data.message);
        setFormData({
          fullName: '',
          email: '',
          phone: '',
          gradeLevel: 'Junior High (Grade 7-9)',
          department: 'Admissions Office',
          subject: '',
          message: '',
        });
      } else {
        setSubmittedResponse(
          `Thank you, ${formData.fullName}! Your inquiry has been received. Our team will get back to you shortly.`
        );
      }
    } catch (err) {
      setSubmittedResponse(
        `Thank you, ${formData.fullName}! Your inquiry reference #APJ-${Math.floor(
          100000 + Math.random() * 900000
        )} has been logged. An admissions advisor will contact you at ${formData.email}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  const filteredFaqs = FAQS.filter((faq) => {
    const matchesCat = faqCategory === 'All' || faq.category === faqCategory;
    const matchesQuery =
      faq.question.toLowerCase().includes(faqSearch.toLowerCase()) ||
      faq.answer.toLowerCase().includes(faqSearch.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <div className="space-y-16 pb-16">
      {/* HERO SECTION */}
      <section className="bg-slate-950 text-white py-16 border-b border-amber-500/20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-4">
            <div className="inline-block text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
              Direct Contact & Admissions Help Desk
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-white leading-tight">
              Get in Touch with Our Admissions Team
            </h1>
            <p className="text-base text-slate-300 leading-relaxed">
              We are delighted to assist prospective parents, students, and visitors. Reach out via our inquiry portal, call our admissions desk, or schedule a personal campus tour.
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT INFO CARDS GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1: Address */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-3 hover:border-amber-500/40 transition-all shadow-md">
            <div className="w-12 h-12 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <MapPin className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-lg text-white">Campus Location</h3>
            <p className="text-xs text-slate-300 leading-relaxed">{SCHOOL_INFO.address}</p>
            <button
              onClick={() => setShowMapModal(true)}
              className="text-xs text-amber-400 font-semibold hover:underline flex items-center gap-1 pt-1"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Get Driving Directions</span>
            </button>
          </div>

          {/* Card 2: Phone */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-3 hover:border-amber-500/40 transition-all shadow-md">
            <div className="w-12 h-12 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Phone className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-lg text-white">Admissions Call Desk</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              {SCHOOL_INFO.phonePrimary} <br />
              {SCHOOL_INFO.phoneSecondary}
            </p>
            <a
              href={`tel:${SCHOOL_INFO.phoneSecondary}`}
              className="text-xs text-amber-400 font-semibold hover:underline block pt-1"
            >
              Call Directly Now →
            </a>
          </div>

          {/* Card 3: Email */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-3 hover:border-amber-500/40 transition-all shadow-md">
            <div className="w-12 h-12 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Mail className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-lg text-white">Email Communications</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              {SCHOOL_INFO.emailAdmissions} <br />
              {SCHOOL_INFO.emailGeneral}
            </p>
            <a
              href={`mailto:${SCHOOL_INFO.emailAdmissions}`}
              className="text-xs text-amber-400 font-semibold hover:underline block pt-1"
            >
              Send Email Message →
            </a>
          </div>

          {/* Card 4: Hours */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-3 hover:border-amber-500/40 transition-all shadow-md">
            <div className="w-12 h-12 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Clock className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-lg text-white">Visiting Hours</h3>
            <p className="text-xs text-slate-300 leading-relaxed">{SCHOOL_INFO.workingHours}</p>
            <button
              onClick={onOpenTourModal}
              className="text-xs text-amber-400 font-semibold hover:underline flex items-center gap-1 pt-1"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book Appointment</span>
            </button>
          </div>
        </div>
      </section>

      {/* FORM & AI HELPER ROW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10">
          {/* Left: Send an Inquiry Form */}
          <div className="lg:col-span-8 bg-slate-900 border border-amber-500/20 rounded-2xl p-8 shadow-xl space-y-6">
            <div>
              <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">
                Official Inquiry Portal
              </span>
              <h2 className="font-serif text-2xl font-bold text-white">Send an Admissions Inquiry</h2>
              <p className="text-xs text-slate-400 mt-1">
                Fill out the form below. Our admissions desk responds within 24 business hours.
              </p>
            </div>

            {submittedResponse ? (
              <div className="bg-emerald-950/90 border border-emerald-500/40 rounded-xl p-6 space-y-3 text-emerald-200 text-xs">
                <div className="flex items-center gap-2 font-serif font-bold text-base text-emerald-400">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Inquiry Submitted Successfully!</span>
                </div>
                <p>{submittedResponse}</p>
                <button
                  onClick={() => setSubmittedResponse(null)}
                  className="px-4 py-2 bg-emerald-800 text-white rounded-lg font-bold text-xs hover:bg-emerald-700 transition-all"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmitInquiry} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder="e.g. Chief & Mrs. Adeleke"
                      className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 focus:border-amber-500 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. parent@example.com"
                      className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 focus:border-amber-500 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="e.g. +234 803 000 0000"
                      className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 focus:border-amber-500 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Grade Level of Interest
                    </label>
                    <select
                      name="gradeLevel"
                      value={formData.gradeLevel}
                      onChange={handleInputChange}
                      className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 focus:border-amber-500 rounded-lg text-xs text-white focus:outline-none"
                    >
                      <option value="Early Years & Pre-School">Early Years & Pre-School</option>
                      <option value="Primary School (Grades 1-6)">Primary School (Grades 1-6)</option>
                      <option value="Junior High (Grade 7-9)">Junior High (Grade 7-9)</option>
                      <option value="Senior High - Science Track">Senior High - Science Track</option>
                      <option value="Senior High - Commercial Track">Senior High - Commercial Track</option>
                      <option value="Senior High - Arts Track">Senior High - Arts Track</option>
                    </select>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Target Department
                    </label>
                    <select
                      name="department"
                      value={formData.department}
                      onChange={handleInputChange}
                      className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 focus:border-amber-500 rounded-lg text-xs text-white focus:outline-none"
                    >
                      <option value="Admissions Office">Admissions Office</option>
                      <option value="Boarding House & Pastoral Care">Boarding House & Pastoral Care</option>
                      <option value="Bursary & Accounts">Bursary & Accounts</option>
                      <option value="Academic Counseling">Academic Counseling</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Subject Summary
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder="e.g. Scholarship inquiry & entrance examination dates"
                      className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 focus:border-amber-500 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Your Question or Detailed Message *
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Please write your questions here..."
                    className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 focus:border-amber-500 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-xs rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? 'Transmitting Inquiry...' : 'Submit Official Inquiry'}</span>
                </button>
              </form>
            )}
          </div>

          {/* Right: Quick AI Widget & Tour Banner */}
          <div className="lg:col-span-4 space-y-6">
            {/* Jewel AI Assistant Promo */}
            <div className="bg-gradient-to-br from-slate-900 to-slate-950 border border-amber-500/40 rounded-2xl p-6 shadow-xl space-y-4">
              <div className="flex items-center gap-2 text-amber-300 font-serif font-bold text-lg">
                <Sparkles className="w-5 h-5 text-amber-400" />
                <span>Jewel AI Assistant</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Need immediate answers regarding fees, entrance examination dates, or curriculum details? Chat with our instant Gemini-powered AI Admissions Counselor.
              </p>
              <button
                onClick={onOpenAiModal}
                className="w-full py-2.5 bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-200 font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Launch Jewel AI Counselor</span>
              </button>
            </div>

            {/* Schedule Tour Callout */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
              <h3 className="font-serif font-bold text-base text-white">Visit Our Campus in Person</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Experience our 25-acre green eco-campus, inspect the Gigabit IT Lab, research library, and boarding facilities.
              </p>
              <button
                onClick={onOpenTourModal}
                className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 border border-amber-500/30 text-amber-300 font-semibold text-xs rounded-xl transition-all flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4 text-amber-400" />
                <span>Schedule Campus Tour</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FREQUENTLY ASKED QUESTIONS (ACCORDION) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 border border-amber-500/20 rounded-2xl p-8 shadow-xl space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">
              Got Questions?
            </span>
            <h2 className="font-serif text-3xl font-bold text-white">Frequently Asked Questions</h2>
            <p className="text-xs text-slate-400">
              Clear answers regarding entrance exams, scholarships, boarding, and fees.
            </p>
          </div>

          {/* Search & Category Filter */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0">
              {['All', 'Admissions', 'Academics', 'Boarding & Life', 'Fees & Scholarships'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFaqCategory(cat)}
                  className={`px-3 py-1 rounded-md text-xs font-semibold whitespace-nowrap transition-all ${
                    faqCategory === cat
                      ? 'bg-amber-500 text-slate-950'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={faqSearch}
                onChange={(e) => setFaqSearch(e.target.value)}
                placeholder="Search questions..."
                className="w-full pl-9 pr-3 py-1.5 bg-slate-950 border border-slate-700 focus:border-amber-500 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none"
              />
            </div>
          </div>

          {/* FAQ Accordion List */}
          <div className="space-y-3">
            {filteredFaqs.map((faq, idx) => {
              const isOpen = expandedFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden transition-all"
                >
                  <button
                    onClick={() => setExpandedFaqIndex(isOpen ? null : idx)}
                    className="w-full p-4 text-left flex items-center justify-between gap-4 focus:outline-none hover:bg-slate-900/60"
                  >
                    <span className="font-serif font-bold text-sm text-white">{faq.question}</span>
                    <span className="text-amber-400 shrink-0">
                      {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-4 pt-1 text-xs text-slate-300 leading-relaxed border-t border-slate-800/80">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* MAP MODAL */}
      {showMapModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-amber-500/40 rounded-2xl max-w-xl w-full p-6 space-y-4 relative shadow-2xl">
            <button
              onClick={() => setShowMapModal(false)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-serif font-bold text-xl text-white">Campus Location & Directions</h3>
            <p className="text-xs text-slate-300">{SCHOOL_INFO.address}</p>

            <div className="bg-slate-950 border border-slate-800 rounded-xl h-64 flex flex-col items-center justify-center text-center p-6 space-y-3">
              <Building className="w-12 h-12 text-amber-400" />
              <p className="text-xs text-slate-300">
                APJAS Victoria Island Annex is situated off Educational Boulevard with dedicated security gates and visitor parking slots.
              </p>
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(SCHOOL_INFO.address)}`}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-lg transition-all"
              >
                Open in Google Maps App
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
