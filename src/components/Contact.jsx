import { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Copy,
  Check,
  Send,
  Github,
  Linkedin,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function Contact() {
  const [copiedField, setCopiedField] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [toast, setToast] = useState('');

  const handleCopy = async (text, field) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setToast(`${field} copied to clipboard!`);
      setTimeout(() => {
        setCopiedField(null);
        setToast('');
      }, 2500);
    } catch {
      setToast(`Copy manually: ${text}`);
      setTimeout(() => setToast(''), 2500);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setToast('Please fill out all fields.');
      setTimeout(() => setToast(''), 2500);
      return;
    }
    setToast('Message ready! Opening your email client...');
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `${formData.message}

From: ${formData.name} (${formData.email})`
    );
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setToast(''), 3500);
  };

  return (
    <section id="contact" className="py-12 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-2">
          <Mail className="w-6 h-6 text-cyan-500" />
          <h2 className="text-3xl font-bold tracking-tight">Get in Touch</h2>
        </div>
        <p className="text-slate-600 dark:text-slate-400 mb-10">
          Open to discussing backend, full-stack, and enterprise engineering opportunities.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 flex flex-col gap-4 lg:h-full lg:justify-between">
            <div className="glass-card rounded-2xl p-5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-500">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-slate-500 dark:text-slate-400">Email</p>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="text-sm font-medium truncate block hover:text-cyan-500"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(PERSONAL_INFO.email, 'Email')}
                aria-label="Copy email"
                className="p-2 rounded-lg hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors"
              >
                {copiedField === 'Email' ? (
                  <Check className="w-4 h-4 text-emerald-500" />
                ) : (
                  <Copy className="w-4 h-4 text-slate-500" />
                )}
              </button>
            </div>

            <div className="glass-card rounded-2xl p-5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-500">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Phone</p>
                  <a
                    href={`tel:${PERSONAL_INFO.phoneHref}`}
                    className="text-sm font-medium hover:text-cyan-500"
                  >
                    {PERSONAL_INFO.phone}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(PERSONAL_INFO.phone, 'Phone')}
                aria-label="Copy phone"
                className="p-2 rounded-lg hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors"
              >
                {copiedField === 'Phone' ? (
                  <Check className="w-4 h-4 text-emerald-500" />
                ) : (
                  <Copy className="w-4 h-4 text-slate-500" />
                )}
              </button>
            </div>

            <div className="glass-card rounded-2xl p-5 flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-500">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Location</p>
                <p className="text-sm font-medium">{PERSONAL_INFO.location}</p>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex-1 glass-card rounded-xl py-3 px-4 flex items-center justify-center gap-2 text-sm font-medium hover:border-cyan-500/50 transition-all"
              >
                <Linkedin className="w-4 h-4 text-cyan-500" /> LinkedIn
              </a>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noreferrer"
                className="flex-1 glass-card rounded-xl py-3 px-4 flex items-center justify-center gap-2 text-sm font-medium hover:border-cyan-500/50 transition-all"
              >
                <Github className="w-4 h-4 text-cyan-500" /> GitHub
              </a>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-8 space-y-4"
          >
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                Your Name
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Priyanshu Kumar"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:border-cyan-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="priyanshu@gmail.com"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:border-cyan-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                Message
              </label>
              <textarea
                rows={4}
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Hi Priyanshu, I'd like to connect about..."
                className="w-full px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:border-cyan-500 resize-none"
              />
            </div>
            <button
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-lg shadow-cyan-500/20 hover:opacity-95 transition-all"
            >
              Send Message <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>

      {toast && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-800 text-white text-sm font-medium shadow-xl border border-slate-700">
          {toast}
        </div>
      )}
    </section>
  );
}
