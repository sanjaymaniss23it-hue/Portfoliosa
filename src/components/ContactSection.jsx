import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { OWNER } from '../data/portfolio';
import Reveal from './Reveal';

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    );
    window.location.href = `mailto:${OWNER.email}?subject=${subject}&body=${body}`;
    setStatus(
      `Opening your email client to message ${OWNER.email}. You can also copy the email directly in the footer below.`
    );
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-20 bg-transparent border-t border-white/10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <Reveal className="lg:col-span-5 space-y-4">
            <p className="font-mono text-[13px] uppercase tracking-[0.18em] text-[#A1A1AA]">
              [05] &nbsp;Send a Note
            </p>
            <h2 className="font-display font-bold tracking-editorial text-white text-3xl sm:text-4xl leading-[1.1]">
              Have a role, project, or idea in mind?
            </h2>
            <p className="text-[17px] leading-[1.7] text-[#A1A1AA]">
              Drop a quick message here and it opens straight in your email client—no forms disappearing
              into the void.
            </p>
            <div className="inline-flex items-center gap-2 pt-2 font-mono text-[13px] uppercase tracking-[0.12em] text-[#34D399]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
              Typically replies within 24 hours
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="p-6 sm:p-8 rounded-2xl bg-[#121212]/70 backdrop-blur-md border border-white/10 space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[12px] uppercase tracking-[0.14em] text-[#A1A1AA] mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="Priya Raman"
                    className="w-full h-11 px-4 rounded-xl bg-[#121212]/70 backdrop-blur-md border border-white/10 text-[16px] text-white placeholder-[#71717A] focus:outline-none focus:border-white/40 transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[12px] uppercase tracking-[0.14em] text-[#A1A1AA] mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    placeholder="priya@company.com"
                    className="w-full h-11 px-4 rounded-xl bg-[#121212]/70 backdrop-blur-md border border-white/10 text-[16px] text-white placeholder-[#71717A] focus:outline-none focus:border-white/40 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[12px] uppercase tracking-[0.14em] text-[#A1A1AA] mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  placeholder="Share a quick note about the role, team, or product problem..."
                  className="w-full px-4 py-3 rounded-xl bg-[#121212]/70 backdrop-blur-md border border-white/10 text-[16px] text-white placeholder-[#71717A] focus:outline-none focus:border-white/40 transition-colors resize-none"
                />
              </div>

              {status && (
                <p className="text-[14.5px] leading-relaxed text-[#34D399] bg-[#10B981]/10 border border-[#10B981]/30 rounded-xl px-4 py-3">
                  {status}
                </p>
              )}

              <button
                type="submit"
                className="group w-full sm:w-auto px-7 h-11 rounded-full bg-white text-[#0A0A0A] text-[15px] font-semibold hover:bg-[#E4E4E7] transition-colors inline-flex items-center justify-center gap-2"
              >
                <span>Compose Email</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
