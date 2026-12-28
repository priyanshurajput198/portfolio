import { useState } from 'react';
import { Briefcase, ChevronDown, ChevronUp, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';

export default function Experience() {
  const [expandedItems, setExpandedItems] = useState({ 0: true, 1: true });

  const toggleItem = (idx) => {
    setExpandedItems((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <section id="experience" className="py-12 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-2">
          <Briefcase className="w-6 h-6 text-cyan-500" />
          <h2 className="text-3xl font-bold tracking-tight">Work Experience</h2>
        </div>
        <p className="text-slate-600 dark:text-slate-400 mb-10">
          Building reliable enterprise web applications, integrations, and automated pipelines.
        </p>

        <div className="space-y-5">
          {EXPERIENCES.map((exp) => (
            <div key={exp.id} className="glass-card rounded-2xl p-5 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                    {exp.company}
                  </h3>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {exp.roles.map((r) => (
                      <span
                        key={r.title}
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border border-cyan-500/20"
                      >
                        <strong>{r.title}</strong> · {r.duration}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-400 flex flex-col sm:items-end gap-1">
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    {exp.period}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-cyan-500" />
                    {exp.location}
                  </span>
                </div>
              </div>

              <div className="mt-4 space-y-3">
                {exp.achievements.map((item, idx) => {
                  const isOpen = !!expandedItems[idx];
                  return (
                    <div
                      key={item.title}
                      className="rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-slate-50/60 dark:bg-slate-950/40 overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => toggleItem(idx)}
                        className="w-full px-4 py-3.5 flex items-center justify-between gap-4 text-left hover:bg-slate-100/60 dark:hover:bg-slate-800/40 transition-colors"
                      >
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-semibold text-sm sm:text-base text-slate-900 dark:text-slate-100">
                            {item.title}
                          </span>
                          <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
                            {item.metric}
                          </span>
                        </div>
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
                        )}
                      </button>
                      {isOpen && (
                        <div className="px-4 pb-4 pt-1 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                          {item.description}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {exp.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-200/70 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
