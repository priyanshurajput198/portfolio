import { useState } from 'react';
import { FolderGit2, ArrowUpRight, Calendar } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import ProjectModal from './ProjectModal';

export default function Projects() {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <section id="projects" className="py-12 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-2">
          <FolderGit2 className="w-6 h-6 text-cyan-500" />
          <h2 className="text-3xl font-bold tracking-tight">Key Projects</h2>
        </div>
        <p className="text-slate-600 dark:text-slate-400 mb-8">
          Academic research, full-stack web applications, and frontend builds. Click any card for details.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setActiveProject(project)}
              className="text-left glass-card rounded-2xl p-6 flex flex-col justify-between hover:border-cyan-500/50 hover:-translate-y-1 transition-all group"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20">
                    {project.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                    <Calendar className="w-3.5 h-3.5" />
                    {project.date}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-cyan-500 transition-colors flex items-start justify-between gap-2">
                  <span>{project.title}</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0 mt-1 opacity-60 group-hover:opacity-100" />
                </h3>
                <p className="text-xs font-medium text-indigo-500 dark:text-indigo-400 mt-1">
                  {project.subtitle}
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
                  {project.summary}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {project.techStack.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-200/70 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
                {project.techStack.length > 4 && (
                  <span className="px-2 py-1 rounded-md text-xs text-slate-500">
                    +{project.techStack.length - 4} more
                  </span>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
