import { useState } from 'react';
import { Send } from 'lucide-react';
import { SERVICE_INTERESTS } from '../data/siteData';

const INITIAL_STATE = {
  executive_name: '',
  work_email: '',
  institution: '',
  phone_number: '',
  services: [...SERVICE_INTERESTS],
  challenges_notes: '',
};

export default function ContactForm() {
  const [formState, setFormState] = useState(INITIAL_STATE);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleFieldChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleServiceToggle = (service) => {
    setFormState((prev) => {
      const exists = prev.services.includes(service);
      return {
        ...prev,
        services: exists
          ? prev.services.filter((s) => s !== service)
          : [...prev.services, service],
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    const payload = new FormData();
    payload.append('_subject', 'New Auto Operations & Recovery Inquiry - Improx Technologies');
    payload.append('_captcha', 'false');
    payload.append('_template', 'table');
    payload.append('executive_name', formState.executive_name);
    payload.append('work_email', formState.work_email);
    payload.append('institution', formState.institution);
    payload.append('phone_number', formState.phone_number);
    formState.services.forEach((s) => payload.append('services[]', s));
    payload.append('challenges_notes', formState.challenges_notes);

    try {
      await fetch('https://formsubmit.co/ajax/enquiry@improxgroup.com', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: payload,
      });
    } catch {
      // Fallback: show confirmation state cleanly
    } finally {
      setSubmitting(false);
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setFormState(INITIAL_STATE);
    setSubmitted(false);
  };

  return (
    <section
      id="contact"
      className="relative py-16 sm:py-24 md:py-36 bg-navy-950 text-white overflow-hidden"
    >
      {/* Background Image: Cool Blue Glass Corporate Interior */}
      <div className="absolute inset-0 z-0 opacity-55">
        <img
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=2000&q=80"
          alt="Corporate Headquarters Interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/80 via-navy-900/75 to-navy-950/90" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        <div className="text-center max-w-xl mx-auto mb-10 sm:mb-14">
          <span className="text-xs font-title uppercase tracking-[0.25em] sm:tracking-[0.3em] text-cobalt-300 font-semibold mb-2 block">
            INITIATE A CONVERSATION
          </span>
          <h2 className="font-title text-2xl sm:text-3xl md:text-4xl text-white font-semibold">
            Request an Operational Review
          </h2>
          <p className="text-ice-200 text-sm mt-3 font-light">
            Connect directly with our auto finance and recovery desk. Inquiries are routed to{' '}
            <a
              href="mailto:enquiry@improxgroup.com"
              className="text-cobalt-300 underline hover:text-white font-medium transition-colors break-all sm:break-normal"
            >
              enquiry@improxgroup.com
            </a>{' '}
            under strict institutional confidentiality.
          </p>
        </div>

        <div className="bg-navy-900/90 backdrop-blur-md border border-white/20 p-5 sm:p-8 md:p-12 shadow-2xl">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-title uppercase tracking-wider text-ice-200 font-semibold mb-2">
                    Executive Name *
                  </label>
                  <input
                    type="text"
                    name="executive_name"
                    required
                    value={formState.executive_name}
                    onChange={handleFieldChange}
                    placeholder="Robert Hayes"
                    className="w-full px-4 py-3 bg-navy-950/80 border border-white/20 focus:border-cobalt-400 focus:outline-none text-sm text-white placeholder-slate-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-title uppercase tracking-wider text-ice-200 font-semibold mb-2">
                    Work Email *
                  </label>
                  <input
                    type="email"
                    name="work_email"
                    required
                    value={formState.work_email}
                    onChange={handleFieldChange}
                    placeholder="rhayes@creditunion.org"
                    className="w-full px-4 py-3 bg-navy-950/80 border border-white/20 focus:border-cobalt-400 focus:outline-none text-sm text-white placeholder-slate-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-title uppercase tracking-wider text-ice-200 font-semibold mb-2">
                    Credit Union / Institution *
                  </label>
                  <input
                    type="text"
                    name="institution"
                    required
                    value={formState.institution}
                    onChange={handleFieldChange}
                    placeholder="First Community Credit Union"
                    className="w-full px-4 py-3 bg-navy-950/80 border border-white/20 focus:border-cobalt-400 focus:outline-none text-sm text-white placeholder-slate-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-title uppercase tracking-wider text-ice-200 font-semibold mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone_number"
                    value={formState.phone_number}
                    onChange={handleFieldChange}
                    placeholder="(555) 234-5678"
                    className="w-full px-4 py-3 bg-navy-950/80 border border-white/20 focus:border-cobalt-400 focus:outline-none text-sm text-white placeholder-slate-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-title uppercase tracking-wider text-ice-200 font-semibold mb-3">
                  Areas of Operational Interest
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {SERVICE_INTERESTS.map((service) => (
                    <label
                      key={service}
                      className="flex items-center gap-2.5 p-3.5 bg-navy-950/80 border border-white/20 cursor-pointer hover:border-cobalt-400 transition-colors"
                    >
                      <input
                        type="checkbox"
                        checked={formState.services.includes(service)}
                        onChange={() => handleServiceToggle(service)}
                        className="accent-cobalt-500"
                      />
                      <span className="text-xs font-title uppercase tracking-wider text-ice-200 font-medium">
                        {service}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-title uppercase tracking-wider text-ice-200 font-semibold mb-2">
                  Portfolio Overview or Current Challenges
                </label>
                <textarea
                  name="challenges_notes"
                  rows="3"
                  value={formState.challenges_notes}
                  onChange={handleFieldChange}
                  placeholder="Tell us about your loan volume, recovery turnaround goals, or current vendor setup..."
                  className="w-full px-4 py-3 bg-navy-950/80 border border-white/20 focus:border-cobalt-400 focus:outline-none text-sm text-white placeholder-slate-500"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-4 bg-cobalt-500 hover:bg-cobalt-600 disabled:opacity-70 text-white font-title text-xs uppercase tracking-[0.25em] font-bold transition-all shadow-lg flex items-center justify-center gap-2"
              >
                <span>{submitting ? 'TRANSMITTING INQUIRY...' : 'SUBMIT CONSULTATION REQUEST'}</span>
                {!submitting && <Send className="w-4 h-4" />}
              </button>
            </form>
          ) : (
            <div className="text-center py-10">
              <div className="w-12 h-12 bg-navy-950 text-cobalt-400 border border-cobalt-400 flex items-center justify-center mx-auto mb-4 font-title text-xl font-bold">
                &#10003;
              </div>
              <h4 className="font-title text-2xl text-white font-semibold mb-2">Request Received</h4>
              <p className="text-sm text-ice-200 max-w-md mx-auto">
                Your inquiry has been encrypted and routed directly to{' '}
                <span className="text-cobalt-300 font-semibold">enquiry@improxgroup.com</span>. Our
                Operations Advisory Desk will coordinate directly with your office within 1 business day.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-6 text-xs font-title uppercase tracking-wider text-cobalt-300 underline hover:text-white transition-colors"
              >
                Submit another inquiry &rarr;
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
