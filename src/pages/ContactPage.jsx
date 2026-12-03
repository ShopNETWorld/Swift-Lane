import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { apiFetch } from '../utils/api.js';

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await apiFetch('/api/ai/email-transcript', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userEmail: formData.email,
          messages: [{ sender: 'user', text: `Subject: ${formData.subject}\n\n${formData.message}` }]
        })
      });
      if (res.ok) {
        setSuccess(true);
        setFormData({ name: '', email: '', subject: '', message: '' });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pb-16 min-h-screen space-y-12">
      <section className="bg-[#0D2622] text-white py-14 px-4 border-b-4 border-[#10B981]">
        <div className="max-w-6xl mx-auto space-y-3">
          <span className="inline-block text-[11px] font-bold text-[#10B981] uppercase tracking-widest bg-[#081916] px-3.5 py-1 rounded-md border border-[#1E463F]">
            24/7 Global Support
          </span>
          <h1 className="text-3xl sm:text-5xl font-black font-display">Contact Swift Lane</h1>
          <p className="text-emerald-100/80 text-sm max-w-2xl">
            Have questions about an active shipment, customs clearance, or enterprise rates? Reach our global dispatch desk directly.
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 bg-[#0D2622] text-white p-8 rounded-3xl border border-[#1E463F] space-y-8">
            <h3 className="text-xl font-bold font-display">Global Headquarters</h3>

            <div className="space-y-6 text-sm">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-[#10B981] text-[#081916]"><MapPin className="w-5 h-5" /></div>
                <div>
                  <span className="font-bold block text-white">Address</span>
                  <p className="text-emerald-100/75">742 Fifth Avenue, Suite 12, New York, NY 10019, USA</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-[#10B981] text-[#081916]"><Phone className="w-5 h-5" /></div>
                <div>
                  <span className="font-bold block text-white">24/7 Support Hotline</span>
                  <p className="text-emerald-100/75 font-mono">+1 (800) 555-LANE</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-[#10B981] text-[#081916]"><Mail className="w-5 h-5" /></div>
                <div>
                  <span className="font-bold block text-white">Email Address</span>
                  <p className="text-emerald-100/75 font-mono">support@goswiftlane.com</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white dark:bg-[#0D2622] p-8 rounded-3xl border border-[#DCE2D9] dark:border-[#1E463F]">
            {success ? (
              <div className="py-12 text-center space-y-4">
                <CheckCircle2 className="w-16 h-16 text-[#059669] dark:text-[#10B981] mx-auto" />
                <h3 className="text-2xl font-bold text-[#0D2622] dark:text-white font-display">Message Dispatched!</h3>
                <p className="text-sm text-slate-600 dark:text-emerald-100/75">
                  Our dispatch team has received your inquiry and sent a confirmation to your email.
                </p>
                <button
                  onClick={() => setSuccess(false)}
                  className="px-6 py-2.5 rounded-xl bg-[#059669] text-white font-bold text-xs cursor-pointer"
                >
                  Send Another Ticket
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-xl font-bold text-[#0D2622] dark:text-white font-display mb-4">Send Us a Direct Message</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-700 dark:text-emerald-100 block mb-1">Your Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="John Doe"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F6F7F4] dark:bg-[#081916] text-[#0D2622] dark:text-white text-xs border border-[#DCE2D9] dark:border-[#1E463F] focus:ring-2 focus:ring-[#059669] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 dark:text-emerald-100 block mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="john@example.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F6F7F4] dark:bg-[#081916] text-[#0D2622] dark:text-white text-xs border border-[#DCE2D9] dark:border-[#1E463F] focus:ring-2 focus:ring-[#059669] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-emerald-100 block mb-1">Subject</label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Shipment inquiry or quote request"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F6F7F4] dark:bg-[#081916] text-[#0D2622] dark:text-white text-xs border border-[#DCE2D9] dark:border-[#1E463F] focus:ring-2 focus:ring-[#059669] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-emerald-100 block mb-1">Message</label>
                  <textarea
                    rows="4"
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Write your message here..."
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F6F7F4] dark:bg-[#081916] text-[#0D2622] dark:text-white text-xs border border-[#DCE2D9] dark:border-[#1E463F] focus:ring-2 focus:ring-[#059669] focus:outline-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 rounded-xl bg-[#059669] hover:bg-[#047857] text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{loading ? 'Dispatching...' : 'Send Direct Message'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
