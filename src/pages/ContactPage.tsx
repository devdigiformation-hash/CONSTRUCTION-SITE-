import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, ShieldCheck, Building2, HardHat } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    service: 'commercial-construction',
    projectValue: '15m-30m',
    postcode: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [referenceId, setReferenceId] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = 'Full name is required';
    if (!formData.company.trim()) errs.company = 'Company name is required';
    if (!formData.email.trim() || !formData.email.includes('@')) errs.email = 'Valid corporate email is required';
    if (!formData.phone.trim()) errs.phone = 'Contact telephone is required';
    if (!formData.message.trim()) errs.message = 'Please provide brief project parameters';
    return errs;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setErrors({});
    setReferenceId(`BR-TND-${Math.floor(100000 + Math.random() * 900000)}`);
    setSubmitted(true);
  };

  return (
    <div className="pt-28 pb-20 bg-buildright-navy text-slate-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-buildright-bronze/15 border border-buildright-bronze/30 text-buildright-champagne text-xs font-mono uppercase tracking-wider">
            <HardHat size={13} className="text-buildright-bronze" />
            <span>Tender Inquiries & Pre-Construction</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-display font-extrabold text-white tracking-tight leading-tight">
            Contact BuildRight
          </h1>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Engage our commercial estimating and pre-construction directors. We welcome expressions of interest, pre-qualification questionnaires (PQQs), and invitations to tender for schemes across London and the UK.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact Details & Office Panel */}
          <div className="lg:col-span-5 space-y-8">
            <div className="p-8 rounded-3xl glass-card border border-buildright-bronze/30 space-y-6">
              <h3 className="text-2xl font-display font-bold text-white">
                London Headquarters
              </h3>

              <div className="space-y-4 text-sm text-slate-300">
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-buildright-midnight text-buildright-bronze shrink-0 mt-0.5">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <div className="font-semibold text-white">Registered UK Head Office</div>
                    <div className="text-slate-400 text-xs mt-0.5">
                      Level 28, One Canada Square<br />
                      Canary Wharf, London E14 5AA
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-buildright-midnight text-buildright-bronze shrink-0 mt-0.5">
                    <Phone size={18} />
                  </div>
                  <div>
                    <div className="font-semibold text-white">Telephone Inquiries</div>
                    <div className="text-slate-400 text-xs mt-0.5 space-y-0.5">
                      <div>
                        <a href="tel:+442079460892" className="hover:text-buildright-champagne transition-colors">
                          +44 (0)20 7946 0892
                        </a>{' '}
                        (Switchboard)
                      </div>
                      <div>
                        <a href="tel:+442079460893" className="hover:text-buildright-champagne transition-colors">
                          +44 (0)20 7946 0893
                        </a>{' '}
                        (Commercial Estimating)
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-buildright-midnight text-buildright-bronze shrink-0 mt-0.5">
                    <Mail size={18} />
                  </div>
                  <div>
                    <div className="font-semibold text-white">Direct Tender Submissions</div>
                    <div className="text-slate-400 text-xs mt-0.5 space-y-0.5">
                      <div>
                        <a href="mailto:tenders@buildright.co.uk" className="hover:text-buildright-champagne transition-colors">
                          tenders@buildright.co.uk
                        </a>
                      </div>
                      <div>
                        <a href="mailto:commercial@buildright.co.uk" className="hover:text-buildright-champagne transition-colors">
                          commercial@buildright.co.uk
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-buildright-midnight text-buildright-bronze shrink-0 mt-0.5">
                    <Clock size={18} />
                  </div>
                  <div>
                    <div className="font-semibold text-white">Operating Hours</div>
                    <div className="text-slate-400 text-xs mt-0.5">
                      Monday to Friday: 08:00 – 18:00 GMT<br />
                      Site Operations: 24/7 as permitted by local borough
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/5 space-y-2">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <ShieldCheck size={14} className="text-buildright-lime" />
                  <span>Company Registration No. 09482154</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <ShieldCheck size={14} className="text-buildright-lime" />
                  <span>VAT Registration: GB 942 8154 90</span>
                </div>
              </div>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl glass-panel border border-buildright-bronze/30 shadow-2xl">
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-buildright-lime/20 border border-buildright-lime/40 text-buildright-lime flex items-center justify-center mx-auto">
                    <CheckCircle2 size={32} />
                  </div>
                  <h3 className="text-2xl font-display font-bold text-white">
                    Tender Inquiry Successfully Logged
                  </h3>
                  <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="text-white font-semibold">{formData.name}</span>. Your project parameters for <span className="text-white font-semibold">{formData.company}</span> have been routed to our Senior Estimating Director.
                  </p>
                  <div className="p-4 rounded-xl bg-buildright-midnight border border-white/5 text-xs font-mono text-slate-400 max-w-md mx-auto">
                    REFERENCE: {referenceId} • LOGGED FOR REVIEW
                  </div>
                  <div className="pt-4">
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setReferenceId('');
                        setFormData({
                          name: '',
                          company: '',
                          email: '',
                          phone: '',
                          service: 'commercial-construction',
                          projectValue: '15m-30m',
                          postcode: '',
                          message: ''
                        });
                      }}
                      className="px-6 py-2.5 rounded-xl glass-panel text-xs text-buildright-champagne hover:text-white"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-1">
                    <h3 className="text-2xl font-display font-bold text-white">
                      Project Consultation Form
                    </h3>
                    <p className="text-xs text-slate-400">
                      Please outline your project scope to receive early contractor advice.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-slate-300 uppercase">Your Name *</label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Alistair Vance"
                        className="w-full px-4 py-3 rounded-xl bg-buildright-midnight border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-buildright-bronze transition-colors"
                      />
                      {errors.name && <span className="text-[11px] text-red-400">{errors.name}</span>}
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-slate-300 uppercase">Company / Organization *</label>
                      <input
                        type="text"
                        value={formData.company}
                        onChange={e => setFormData({ ...formData, company: e.target.value })}
                        placeholder="e.g. Grosvenor Development Ltd"
                        className="w-full px-4 py-3 rounded-xl bg-buildright-midnight border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-buildright-bronze transition-colors"
                      />
                      {errors.company && <span className="text-[11px] text-red-400">{errors.company}</span>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-slate-300 uppercase">Corporate Email *</label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                        placeholder="name@company.co.uk"
                        className="w-full px-4 py-3 rounded-xl bg-buildright-midnight border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-buildright-bronze transition-colors"
                      />
                      {errors.email && <span className="text-[11px] text-red-400">{errors.email}</span>}
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-slate-300 uppercase">Telephone Number *</label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={e => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+44 20 7000 0000"
                        className="w-full px-4 py-3 rounded-xl bg-buildright-midnight border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-buildright-bronze transition-colors"
                      />
                      {errors.phone && <span className="text-[11px] text-red-400">{errors.phone}</span>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-slate-300 uppercase">Service Category</label>
                      <select
                        value={formData.service}
                        onChange={e => setFormData({ ...formData, service: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-buildright-midnight border border-white/10 text-white text-sm focus:outline-none focus:border-buildright-bronze transition-colors"
                      >
                        <option value="commercial-construction">Commercial Construction</option>
                        <option value="design-and-build">Design & Build</option>
                        <option value="refurbishment-and-fit-out">Refurbishment & Fit-Out</option>
                        <option value="civil-structural">Civil & Structural Works</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-slate-300 uppercase">Estimated Budget</label>
                      <select
                        value={formData.projectValue}
                        onChange={e => setFormData({ ...formData, projectValue: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-buildright-midnight border border-white/10 text-white text-sm focus:outline-none focus:border-buildright-bronze transition-colors"
                      >
                        <option value="5m-15m">£5,000,000 – £15,000,000</option>
                        <option value="15m-30m">£15,000,000 – £30,000,000</option>
                        <option value="30m-60m">£30,000,000 – £60,000,000</option>
                        <option value="60m+">£60,000,000 +</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-slate-300 uppercase">Site Postcode</label>
                      <input
                        type="text"
                        value={formData.postcode}
                        onChange={e => setFormData({ ...formData, postcode: e.target.value })}
                        placeholder="e.g. SE1 9SG"
                        className="w-full px-4 py-3 rounded-xl bg-buildright-midnight border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-buildright-bronze transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-slate-300 uppercase">Project Parameters & Description *</label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={e => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Please summarize the development parameters, floorspace, expected procurement route (JCT/NEC), and programme timescales..."
                      className="w-full px-4 py-3 rounded-xl bg-buildright-midnight border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-buildright-bronze transition-colors"
                    />
                    {errors.message && <span className="text-[11px] text-red-400">{errors.message}</span>}
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-buildright-bronze hover:bg-buildright-bronzeLight text-white font-semibold text-sm transition-all shadow-glow-bronze flex items-center justify-center gap-2 group"
                  >
                    <span>Transmit Tender Inquiry to Pre-Construction Team</span>
                    <Send size={16} className="group-hover:translate-x-1 transition-transform" />
                  </button>

                  <div className="text-[11px] text-slate-400 text-center">
                    All submitted tender documentation is handled under strict UK Non-Disclosure Agreement (NDA) protocols.
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
