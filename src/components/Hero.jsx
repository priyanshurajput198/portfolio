import { useState, useEffect } from 'react';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  MapPin,
  Mail,
  Code2,
  GitBranch,
  Workflow,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = PERSONAL_INFO.roles[roleIndex];
    const roleComplete = displayText === currentRole;
    const speed = isDeleting ? 40 : roleComplete ? 900 : 80;

    const timer = setTimeout(() => {
      if (!isDeleting && roleComplete) {
        setIsDeleting(true);
      } else if (isDeleting && displayText.length === 0) {
        setRoleIndex((prev) => (prev + 1) % PERSONAL_INFO.roles.length);
        setIsDeleting(false);
      } else if (isDeleting) {
        setDisplayText(currentRole.slice(0, displayText.length - 1));
      } else {
        setDisplayText(currentRole.slice(0, displayText.length + 1));
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section
      id="home"
      className="relative pt-24 pb-10 sm:pt-28 sm:pb-14 overflow-hidden"
    >
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-20 left-1/4 w-72 h-72 bg-cyan-500/15 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-10 right-1/4 w-80 h-80 bg-indigo-500/15 rounded-full blur-3xl animate-pulse-slow" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Available for Core Software Engineering Roles
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-5xl font-extrabold tracking-tight leading-tight">
            Hi, I&apos;m{' '}
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 bg-clip-text text-transparent">
              {PERSONAL_INFO.name}
            </span>
          </h1>

          <div className="h-9 flex items-center text-xl sm:text-2xl font-semibold text-slate-700 dark:text-slate-300">
            <span>{displayText}</span>
            <span className="ml-0.5 w-0.5 h-6 bg-cyan-500 animate-pulse" />
          </div>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">
            {PERSONAL_INFO.summary}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-lg shadow-cyan-500/20 hover:opacity-95 transition-all"
            >
              Explore My Work <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm glass-card hover:border-cyan-500/50 transition-all"
            >
              Get in Touch <Mail className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.resumeUrl}
              download="Priyanshu_Kumar_Resume.pdf"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm text-slate-700 dark:text-slate-300 hover:text-cyan-500 dark:hover:text-cyan-400 transition-colors"
            >
              <Download className="w-4 h-4" /> Resume
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-5 pt-3 text-sm text-slate-600 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-cyan-500" />
              {PERSONAL_INFO.location}
            </span>
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-cyan-500 transition-colors"
            >
              <Github className="w-4 h-4" /> GitHub
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-cyan-500 transition-colors"
            >
              <Linkedin className="w-4 h-4" /> LinkedIn
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 flex justify-center">
          <div className="relative flex justify-center">
            <div className="relative">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-tr from-cyan-400/20 to-indigo-500/20 blur-2xl scale-110"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-full border border-cyan-500/20"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 animate-spin motion-reduce:animate-none"
                style={{ animationDuration: '24s' }}
              >
                <span className="absolute -top-1 left-1/2 h-2.5 w-2.5 rounded-full bg-cyan-400 shadow-md shadow-cyan-500/40" />
              </div>

              <div className="relative">
                <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-full p-1 bg-gradient-to-tr from-cyan-400 via-blue-500 to-indigo-600 shadow-2xl shadow-cyan-500/20">
                  <div className="w-full h-full rounded-full bg-slate-100 dark:bg-slate-900 flex items-center justify-center">
                    <img
                      src={PERSONAL_INFO.profileImage}
                      alt={PERSONAL_INFO.name}
                      className="w-[90%] h-[90%] object-cover rounded-full"
                    />
                  </div>
                </div>

                <div className="hidden sm:inline-flex absolute -top-2 -right-4 items-center gap-1.5 px-3 py-1.5 rounded-xl glass-card text-xs font-semibold shadow-lg animate-float">
                  <Code2 className="w-3.5 h-3.5 text-cyan-500" />
                  Java &amp; Spring Boot
                </div>
                <div
                  className="hidden sm:inline-flex absolute bottom-6 -left-6 items-center gap-1.5 px-3 py-1.5 rounded-xl glass-card text-xs font-semibold shadow-lg animate-float"
                  style={{ animationDelay: '1.5s' }}
                >
                  <Workflow className="w-3.5 h-3.5 text-indigo-500" />
                  React.js &amp; Node.js
                </div>
                <div
                  className="hidden sm:inline-flex absolute -bottom-2 right-6 items-center gap-1.5 px-3 py-1.5 rounded-xl glass-card text-xs font-semibold shadow-lg animate-float"
                  style={{ animationDelay: '3s' }}
                >
                  <GitBranch className="w-3.5 h-3.5 text-cyan-500" />
                  CI/CD &amp; OIC
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
