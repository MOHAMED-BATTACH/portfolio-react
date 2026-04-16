import { Github, Linkedin, Twitter } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 bg-white dark:bg-zinc-950 border-t border-zinc-100 dark:border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex-shrink-0 font-bold text-xl tracking-tighter text-zinc-900 dark:text-white">
            PORTFOLIO<span className="text-blue-600">.</span>
          </div>
          
          <div className="text-zinc-500 dark:text-zinc-400 text-sm">
            © {currentYear} Alex Rivera. Built with React & Tailwind.
          </div>

          <div className="flex items-center gap-6 text-zinc-500 dark:text-zinc-400">
            <a href="#" className="hover:text-blue-600 transition-colors"><Github size={20} /></a>
            <a href="#" className="hover:text-blue-600 transition-colors"><Linkedin size={20} /></a>
            <a href="#" className="hover:text-blue-600 transition-colors"><Twitter size={20} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
