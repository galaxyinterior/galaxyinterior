'use client';

import { useState } from 'react';
import { Phone, MessageSquare, Check } from 'lucide-react';
import { db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

const OFFICES = [
  {
    city: 'Bhagalpur (HQ)',
    address: 'Khanjarpur Main Road, Near Barari Junction, Bhagalpur, Bihar - 812001',
    phone: '+91 96319 80881'
  },
  {
    city: 'Ranchi',
    address: 'Harmu Housing Colony, Ranchi, Jharkhand - 834002',
    phone: '+91 91227 95726'
  },
  {
    city: 'Kolkata',
    address: 'Salt Lake Sector V, Kolkata, West Bengal - 700091',
    phone: '+91 96319 80881'
  },
  {
    city: 'Patna',
    address: 'Bailey Road, Patna, Bihar - 800001',
    phone: '+91 91227 95726'
  }
];

export default function ContactPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Ranchi');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;

    setIsSubmitting(true);
    try {
      await addDoc(collection(db, 'inquiries'), {
        name: name.trim(),
        phone: phone.trim(),
        city,
        message: message.trim(),
        source: 'contact_page',
        status: 'new',
        createdAt: serverTimestamp()
      });
      setSubmitted(true);
    } catch {
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pt-24 pb-20 bg-[#f5f6f8] min-h-screen">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="py-12 border-b border-slate-200 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-4xl md:text-6xl font-editorial font-normal text-[#0b162c]">
              Contact the studio
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="tel:+919631980881"
              className="inline-flex items-center space-x-2 px-5 py-2.5 bg-[#0b162c] text-white text-xs uppercase tracking-wider font-semibold hover:bg-[#162442] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#f1b821]" />
              <span>Call Studio</span>
            </a>
            <a
              href="https://wa.me/919631980881"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-5 py-2.5 bg-[#25D366] text-white text-xs uppercase tracking-wider font-semibold hover:bg-[#20ba59] transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 py-12">
          {/* Office Directory */}
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-editorial text-2xl md:text-3xl text-[#0b162c] mb-6">
              Studio locations
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {OFFICES.map((off) => (
                <div key={off.city} className="p-6 bg-white border border-slate-200 hover:border-[#f1b821] transition-all">
                  <h3 className="font-editorial text-xl text-[#0b162c] mb-2">{off.city}</h3>
                  <p className="text-xs text-[#5c677d] leading-relaxed mb-4">{off.address}</p>
                  <a
                    href={`tel:${off.phone.replace(/\s+/g, '')}`}
                    className="text-xs font-semibold text-[#f1b821] hover:text-[#0b162c] block"
                  >
                    {off.phone}
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Consultation Form */}
          <div className="lg:col-span-5 bg-white border border-slate-200 p-8 shadow-sm">
            <h2 className="font-editorial text-2xl text-[#0b162c] mb-6">
              Request consultation
            </h2>

            {submitted ? (
              <div className="py-12 text-center space-y-3">
                <div className="w-10 h-10 bg-[#0b162c] text-[#f1b821] rounded-full flex items-center justify-center mx-auto mb-2">
                  <Check className="w-5 h-5" />
                </div>
                <h3 className="font-editorial text-2xl text-[#0b162c]">Message Received</h3>
                <p className="text-xs text-[#5c677d]">
                  Our design team will contact you shortly to schedule your consultation.
                </p>
              </div>
            ) : (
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
                    Location / Hub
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
                  </select>
                </div>

                <div>
                  <label className="text-xs uppercase tracking-wider text-[#5c677d] font-semibold block mb-1">
                    Project Notes
                  </label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Brief description of requirements"
                    className="w-full p-3 bg-[#f5f6f8] border border-slate-200 text-sm text-[#0b162c] focus:outline-none focus:border-[#0b162c]"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 bg-[#0b162c] text-[#f1b821] text-xs uppercase tracking-widest font-bold hover:bg-[#162442] transition-colors disabled:opacity-50"
                  >
                    {isSubmitting ? 'Submitting...' : 'Request Consultation'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
