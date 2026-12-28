import { Award } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';

export default function Certifications() {
  return (
    <section className="py-10 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-2">
          <Award className="w-6 h-6 text-cyan-500" />
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Internships &amp; Certifications
          </h2>
        </div>
        <p className="text-slate-600 dark:text-slate-400 mb-8">
          Focused technical training and vocational certifications.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.title}
              className="glass-card rounded-2xl p-5 hover:border-cyan-500/40 transition-all"
            >
              <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 mb-3">
                {cert.duration}
              </span>
              <h3 className="font-bold text-slate-900 dark:text-white leading-snug">
                {cert.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5">
                {cert.issuer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
