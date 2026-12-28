import { PERSONAL_INFO } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="py-8 border-t border-slate-200 dark:border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500 dark:text-slate-400">
        <p>
          © {new Date().getFullYear()} {PERSONAL_INFO.name}. Built with React.js, Vite &amp; Tailwind CSS.
        </p>
        <p>Languages: {PERSONAL_INFO.languages.join(' · ')}</p>
      </div>
    </footer>
  );
}
