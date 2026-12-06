'use client';

import { useState } from 'react';
import Image from 'next/image';
import { db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { Check, ArrowRight, ArrowLeft, Loader2 } from 'lucide-react';

const PROJECT_TYPES = [
  { id: 'interior', title: 'Interior', img: '/services/service_interior_1787300041689.jpg' },
  { id: 'construction', title: 'Construction', img: '/services/service_construction_1787300029220.jpg' },
  { id: 'renovation', title: 'Renovation', img: '/services/service_renovation_1787300085173.jpg' },
  { id: 'architecture', title: 'Architectural Design', img: '/services/service_design_1787300013035.jpg' },
  { id: 'turnkey', title: 'Turnkey', img: '/services/service_turnkey_1787300070398.jpg' },
];

const PROPERTY_TYPES = [
  'Apartment',
  'Independent House',
  'Villa',
  'Commercial Space'
];

const REQUIREMENTS = [
  'Modular Kitchen',
  'Bedroom',
  'Living Room',
  'Wardrobe',
  'Full Home',
  'False Ceiling',
  'Flooring'
];

const DESIGN_STYLES = [
  { id: 'modern', title: 'Modern', img: '/generated/3d_split_living_room.png' },
  { id: 'minimal', title: 'Minimal', img: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800' },
  { id: 'luxury', title: 'Luxury', img: '/generated/3d_split_bedroom.png' },
  { id: 'classic', title: 'Classic', img: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800' }
];

export default function VisualProjectWizard() {
  const [step, setStep] = useState(1);
  const [projectType, setProjectType] = useState('interior');
  const [propertyType, setPropertyType] = useState('Apartment');
  const [requirements, setRequirements] = useState<string[]>(['Modular Kitchen', 'Living Room']);
  const [designStyle, setDesignStyle] = useState('modern');
  const [city, setCity] = useState('Ranchi');
  const [area, setArea] = useState('1500');
  const [budget, setBudget] = useState('₹15 - 25 Lakhs');
  const [timeline, setTimeline] = useState('1-3 Months');

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const toggleRequirement = (req: string) => {
    setRequirements((prev) =>
      prev.includes(req) ? prev.filter((r) => r !== req) : [...prev, req]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setErrorMsg('Please enter your name and phone number.');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg('');

    try {
      await addDoc(collection(db, 'inquiries'), {
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim() || null,
        projectType,
        propertyType,
        requirements,
        designStyle,
        city,
        area: `${area} sq.ft.`,
        budget,
        timeline,
        source: 'homepage_visual_wizard',
        status: 'new',
        createdAt: serverTimestamp(),
      });
      setSubmitted(true);
    } catch (err: unknown) {
      console.error('Inquiry submission error:', err);
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="inquire" className="relative py-20 md:py-28 bg-gradient-to-b from-[#f5f6f8] via-[#eef2f7] to-[#e9eef6] border-t border-slate-200/80 overflow-hidden">
      <div className="absolute -top-24 right-1/4 w-96 h-96 bg-[#f1b821]/12 rounded-full blur-[120px] pointer-events-none" />
      <div className="relative z-10 max-w-[1000px] mx-auto px-6 md:px-10">
        <div className="text-center mb-10">
          <span className="text-xs uppercase tracking-widest text-[#c99a2c] font-bold block mb-2">
            Get Started
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-[#0b162c]">
            Start your project
          </h2>
        </div>

        {submitted ? (
          <div className="glass-card rounded-3xl p-12 text-center space-y-4">
            <div className="w-12 h-12 bg-[#0b162c] text-[#f1b821] rounded-full flex items-center justify-center mx-auto mb-2 shadow-[0_0_20px_rgba(241,184,33,0.3)]">
              <Check className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-3xl text-[#0b162c]">Consultation Requested</h3>
            <p className="text-sm text-[#5c677d] max-w-md mx-auto">
              Our lead architectural designer will review your specifications and contact you shortly.
            </p>
          </div>
        ) : (
          <div className="glass-card rounded-3xl p-6 sm:p-10">
            {/* Step Progress Bar */}
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-200 text-xs font-mono">
              <span className="text-[#f1b821] font-bold">STEP 0{step} / 06</span>
              <span className="text-[#5c677d]">
                {step === 1 && 'Project Type'}
                {step === 2 && 'Property Type'}
                {step === 3 && 'Requirements'}
                {step === 4 && 'Design Style'}
                {step === 5 && 'Project Details'}
                {step === 6 && 'Contact Information'}
              </span>
            </div>

            {/* Step 1: Project Type */}
            {step === 1 && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {PROJECT_TYPES.map((pt) => (
                    <button
                      key={pt.id}
                      type="button"
                      onClick={() => setProjectType(pt.id)}
                      className={`glass-shine relative aspect-[4/3] overflow-hidden rounded-2xl border text-left transition-all ${
                        projectType === pt.id
                          ? 'border-[#f1b821] ring-2 ring-[#f1b821]'
                          : 'border-slate-200 hover:border-[#0b162c]'
                      }`}
                    >
                      <Image src={pt.img} alt={pt.title} fill sizes="300px" className="object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0b162c]/90 via-[#0b162c]/30 to-transparent" />
                      <div className="absolute inset-0 p-3 flex items-end justify-between">
                        <span className="text-xs sm:text-sm font-bold text-white font-medium">
                          {pt.title}
                        </span>
                        {projectType === pt.id && (
                          <div className="w-5 h-5 bg-[#f1b821] text-[#0b162c] rounded-full flex items-center justify-center">
                            <Check className="w-3 h-3 stroke-[3]" />
                          </div>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: Property Type */}
            {step === 2 && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {PROPERTY_TYPES.map((prop) => (
                    <button
                      key={prop}
                      type="button"
                      onClick={() => setPropertyType(prop)}
                      className={`p-5 text-left border transition-all flex items-center justify-between ${
                        propertyType === prop
                          ? 'bg-[#0b162c] text-white border-[#0b162c]'
                          : 'bg-[#f5f6f8] text-[#0b162c] border-slate-200 hover:border-[#0b162c]'
                      }`}
                    >
                      <span className="font-bold text-lg">{prop}</span>
                      {propertyType === prop && <Check className="w-4 h-4 text-[#f1b821]" />}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 3: Requirements */}
            {step === 3 && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {REQUIREMENTS.map((req) => {
                    const selected = requirements.includes(req);
                    return (
                      <button
                        key={req}
                        type="button"
                        onClick={() => toggleRequirement(req)}
                        className={`p-4 text-left border transition-all flex items-center justify-between text-sm ${
                          selected
                            ? 'bg-[#0b162c] text-white border-[#0b162c]'
                            : 'bg-[#f5f6f8] text-[#0b162c] border-slate-200 hover:border-[#0b162c]'
                        }`}
                      >
                        <span>{req}</span>
                        {selected && <Check className="w-3.5 h-3.5 text-[#f1b821]" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 4: Design Style */}
            {step === 4 && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {DESIGN_STYLES.map((ds) => (
                    <button
                      key={ds.id}
                      type="button"
                      onClick={() => setDesignStyle(ds.id)}
                      className={`relative aspect-square overflow-hidden border text-left transition-all ${
                        designStyle === ds.id
                          ? 'border-[#f1b821] ring-2 ring-[#f1b821]'
                          : 'border-slate-200 hover:border-[#0b162c]'
                      }`}
                    >
                      <Image src={ds.img} alt={ds.title} fill sizes="250px" className="object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0b162c]/90 via-[#0b162c]/30 to-transparent" />
                      <div className="absolute inset-0 p-3 flex items-end justify-between">
                        <span className="text-sm font-bold text-white">{ds.title}</span>
                        {designStyle === ds.id && (
                          <div className="w-4 h-4 bg-[#f1b821] text-[#0b162c] rounded-full flex items-center justify-center">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </div>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 5: Project Details */}
            {step === 5 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs uppercase tracking-wider text-[#5c677d] font-semibold block mb-2">
                    City / Location
                  </label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full p-3 bg-[#f5f6f8] border border-slate-200 text-sm text-[#0b162c] focus:outline-none focus:border-[#0b162c]"
                  >
                    <option value="Ranchi">Ranchi</option>
                    <option value="Patna">Patna</option>
                    <option value="Kolkata">Kolkata</option>
                    <option value="Bhagalpur">Bhagalpur</option>
                    <option value="Deoghar">Deoghar</option>
                    <option value="Godda">Godda</option>
                    <option value="Hazaribagh">Hazaribagh</option>
                    <option value="Other">Other Eastern Hub</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs uppercase tracking-wider text-[#5c677d] font-semibold block mb-2">
                    Area (sq.ft.)
                  </label>
                  <input
                    type="number"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    placeholder="e.g. 1800"
                    className="w-full p-3 bg-[#f5f6f8] border border-slate-200 text-sm text-[#0b162c] focus:outline-none focus:border-[#0b162c]"
                  />
                </div>

                <div>
                  <label className="text-xs uppercase tracking-wider text-[#5c677d] font-semibold block mb-2">
                    Budget Range
                  </label>
                  <select
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full p-3 bg-[#f5f6f8] border border-slate-200 text-sm text-[#0b162c] focus:outline-none focus:border-[#0b162c]"
                  >
                    <option value="₹8 - 15 Lakhs">₹8 - 15 Lakhs</option>
                    <option value="₹15 - 25 Lakhs">₹15 - 25 Lakhs</option>
                    <option value="₹25 - 50 Lakhs">₹25 - 50 Lakhs</option>
                    <option value="₹50 Lakhs+">₹50 Lakhs+</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs uppercase tracking-wider text-[#5c677d] font-semibold block mb-2">
                    Expected Timeline
                  </label>
                  <select
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                    className="w-full p-3 bg-[#f5f6f8] border border-slate-200 text-sm text-[#0b162c] focus:outline-none focus:border-[#0b162c]"
                  >
                    <option value="Immediate">Immediate (&lt; 1 Month)</option>
                    <option value="1-3 Months">1 - 3 Months</option>
                    <option value="3-6 Months">3 - 6 Months</option>
                  </select>
                </div>
              </div>
            )}

            {/* Step 6: Contact Info */}
            {step === 6 && (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="text-xs uppercase tracking-wider text-[#5c677d] font-semibold block mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="w-full p-3 bg-[#f5f6f8] border border-slate-200 text-sm text-[#0b162c] focus:outline-none focus:border-[#0b162c]"
                  />
                </div>

                <div>
                  <label className="text-xs uppercase tracking-wider text-[#5c677d] font-semibold block mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 Mobile number"
                    className="w-full p-3 bg-[#f5f6f8] border border-slate-200 text-sm text-[#0b162c] focus:outline-none focus:border-[#0b162c]"
                  />
                </div>

                <div>
                  <label className="text-xs uppercase tracking-wider text-[#5c677d] font-semibold block mb-1">
                    Email Address (Optional)
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="email@example.com"
                    className="w-full p-3 bg-[#f5f6f8] border border-slate-200 text-sm text-[#0b162c] focus:outline-none focus:border-[#0b162c]"
                  />
                </div>

                {errorMsg && (
                  <p className="text-xs text-red-600 font-medium">{errorMsg}</p>
                )}
              </form>
            )}

            {/* Wizard Navigation Controls */}
            <div className="flex items-center justify-between pt-8 mt-8 border-t border-slate-200">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="inline-flex items-center space-x-2 px-6 py-2.5 border border-slate-200 text-xs uppercase tracking-wider font-semibold text-[#5c677d] hover:text-[#0b162c] rounded-full hover:bg-slate-50 transition-all"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back</span>
                </button>
              ) : (
                <div />
              )}

              {step < 6 ? (
                <button
                  type="button"
                  onClick={() => setStep(step + 1)}
                  className="glass-shine inline-flex items-center space-x-2 px-8 py-3 bg-[#0b162c] text-white text-xs uppercase tracking-widest font-bold hover:bg-[#162442] rounded-full transition-all hover:scale-105 shadow-[0_10px_25px_-6px_rgba(11,22,44,0.45)]"
                >
                  <span>Continue</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#f1b821]" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="glass-shine inline-flex items-center space-x-2 px-9 py-3.5 bg-gradient-to-r from-[#f1b821] via-[#fcd34d] to-[#f1b821] text-[#0b162c] text-xs uppercase tracking-widest font-bold rounded-full transition-all disabled:opacity-50 shadow-[0_10px_28px_rgba(241,184,33,0.4)] hover:scale-105"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <span>Plan My Project</span>
                  )}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
