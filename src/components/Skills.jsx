import { useState } from 'react';
import { Code2 } from 'lucide-react';
import { SKILL_CATEGORIES, SKILLS } from '../data/portfolioData';

export default function Skills() {
  const [selected, setSelected] = useState('All');

  const filtered =
    selected === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === selected);

  return (
    <section id="skills" className="py-12 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-2">
          <Code2 className="w-6 h-6 text-cyan-500" />
          <h2 className="text-3xl font-bold tracking-tight">Technical Skills</h2>
        </div>
        <p className="text-slate-600 dark:text-slate-400 mb-8">
          Core languages, frameworks, enterprise integration platforms, and DevOps tools.
        </p>

        <div className="flex flex-wrap gap-2 mb-8">
          {SKILL_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelected(category)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                selected === category
                  ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-md shadow-cyan-500/20'
                  : 'glass-card text-slate-700 dark:text-slate-300 hover:border-cyan-500/40'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {filtered.map((skill) => (
            <div
              key={skill.name}
              className="glass-card rounded-xl px-4 py-3 text-sm font-medium text-center hover:border-cyan-500/60 hover:-translate-y-0.5 transition-all"
            >
              <span className="text-slate-800 dark:text-slate-200">{skill.name}</span>
              <span className="block text-[10px] uppercase tracking-wider text-cyan-600 dark:text-cyan-400/80 mt-0.5">
                {skill.category}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
