import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="py-12 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-2">
          <GraduationCap className="w-6 h-6 text-cyan-500" />
          <h2 className="text-3xl font-bold tracking-tight">Education</h2>
        </div>
        <p className="text-slate-600 dark:text-slate-400 mb-10">
          Academic foundation in computer applications and software engineering.
        </p>

        <div className="relative border-l-2 border-cyan-500/30 pl-6 space-y-6 ml-2">
          {EDUCATION.map((edu) => (
            <div key={edu.degree} className="relative glass-card rounded-2xl p-5 sm:p-6">
              <span className="absolute -left-[33px] top-6 w-4 h-4 rounded-full bg-cyan-500 border-4 border-slate-50 dark:border-slate-950" />
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {edu.degree}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                    {edu.institution}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {edu.affiliation}
                  </p>
                </div>
                <div className="flex flex-row sm:flex-col items-center sm:items-end gap-2 shrink-0">
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {edu.period}
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                    {edu.score}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
