'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';

type Status = 'idle' | 'submitting' | 'success' | 'error';

export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState<string>('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMsg('');

    const formData = new FormData(e.currentTarget);
    const payload = {
      name:    formData.get('name'),
      email:   formData.get('email'),
      phone:   formData.get('phone'),
      subject: formData.get('subject'),
      reason:  formData.get('reason'),
      message: formData.get('message'),
      website: formData.get('website'), // honeypot
    };

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error ?? 'Submission failed');
      setStatus('success');
    } catch (err: any) {
      setStatus('error');
      setErrorMsg(err.message ?? 'Something went wrong. Please try again.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <AnimatePresence mode="wait">
        {status === 'success' ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex items-start gap-4 border border-gold-300 bg-gold-50 p-8"
          >
            <CheckCircle2 className="text-gold-600 shrink-0 mt-1" size={22} />
            <div>
              <div className="font-display text-2xl text-navy-950 leading-tight">
                Message received.
              </div>
              <p className="mt-2 text-sm text-navy-700 leading-relaxed">
                Thank you. The office will respond to your inquiry within two working days.
                For urgent clinical matters, please contact Nepal Cancer Hospital directly.
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-6"
          >
            {/* Honeypot — hidden from real users */}
            <div className="hidden" aria-hidden="true">
              <label>
                Website
                <input type="text" name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <Field label="Full Name" name="name" type="text" required />
              <Field label="Email" name="email" type="email" required />
              <Field label="Phone" name="phone" type="tel" />
              <Field label="Subject" name="subject" type="text" required />
            </div>

            <div>
              <label className="overline mb-2 block">Reason for contact</label>
              <select
                name="reason"
                required
                defaultValue=""
                className="w-full border-0 border-b border-navy-200 bg-transparent py-3 text-navy-900 focus:border-gold-500 focus:outline-none focus:ring-0 transition-colors"
              >
                <option value="" disabled>Select a reason…</option>
                <option>Patient consultation / case review</option>
                <option>Referral from a colleague</option>
                <option>Media or interview request</option>
                <option>Speaking engagement</option>
                <option>Academic / research collaboration</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label htmlFor="message" className="overline mb-2 block">Message</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                maxLength={5000}
                className="w-full border-0 border-b border-navy-200 bg-transparent py-3 text-navy-900 focus:border-gold-500 focus:outline-none focus:ring-0 transition-colors resize-none"
                placeholder="Briefly describe your inquiry or clinical situation..."
              />
            </div>

            {status === 'error' && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-start gap-3 border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-900"
              >
                <AlertCircle size={16} className="mt-0.5 shrink-0" />
                <span>{errorMsg}</span>
              </motion.div>
            )}

            <p className="text-xs text-navy-500 leading-relaxed">
              Submissions are confidential. Please do not include sensitive medical record numbers
              in this form — secure information can be exchanged once contact is established.
            </p>

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="btn-primary disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {status === 'submitting' ? 'Sending…' : 'Send Inquiry'}
              <Send size={14} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );
}

function Field({
  label,
  name,
  type,
  required,
}: {
  label: string;
  name: string;
  type: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="overline mb-2 block" htmlFor={name}>
        {label}{required && <span className="text-gold-500"> *</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        autoComplete={
          name === 'email' ? 'email' :
          name === 'name'  ? 'name'  :
          name === 'phone' ? 'tel'   : 'off'
        }
        className="w-full border-0 border-b border-navy-200 bg-transparent py-3 text-navy-900 focus:border-gold-500 focus:outline-none focus:ring-0 transition-colors"
      />
    </div>
  );
}
