import { motion } from 'motion/react';
import { SKILLS } from '../constants';
import { Code2, Server, Wrench, Palette } from 'lucide-react';

export default function About() {
  const categories = [
    { name: 'Frontend', icon: <Code2 size={20} /> },
    { name: 'Backend', icon: <Server size={20} /> },
    { name: 'Tools', icon: <Wrench size={20} /> },
    { name: 'Design', icon: <Palette size={20} /> },
  ];

  return (
    <section id="about" className="py-24 bg-zinc-50 dark:bg-zinc-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white mb-6">
              About Me
            </h2>
            <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-6 leading-relaxed">
              I am a full-stack developer with a Diploma in Statistics and a strong background in financial analysis. Passionate about innovation and lifelong learning, I build reliable applications while staying focused on clarity, progress, and efficiency.
            </p>
            <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-8 leading-relaxed">
              Whether working independently or in a team, I stay self-motivated and open-minded, always looking for smarter ways to deliver high-quality work and solve problems creatively.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="p-4 rounded-2xl bg-white dark:bg-zinc-800 border border-zinc-100 dark:border-zinc-700 shadow-sm">
                <div className="text-3xl font-bold text-blue-600 mb-1">3+</div>
                <div className="text-sm text-zinc-500 dark:text-zinc-400">Years Experience</div>
              </div>
              <div className="p-4 rounded-2xl bg-white dark:bg-zinc-800 border border-zinc-100 dark:border-zinc-700 shadow-sm">
                <div className="text-3xl font-bold text-blue-600 mb-1">Diploma</div>
                <div className="text-sm text-zinc-500 dark:text-zinc-400">Statistics, 2023 - 2025</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <h3 className="text-xl font-semibold text-zinc-900 dark:text-white mb-4">My Skills</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {categories.map((cat) => (
                <div key={cat.name} className="space-y-3">
                  <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-medium">
                    {cat.icon}
                    <span>{cat.name}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {SKILLS.filter(s => s.category === cat.name).map(skill => (
                      <span 
                        key={skill.name}
                        className="px-3 py-1 text-sm bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 rounded-lg border border-zinc-100 dark:border-zinc-700 shadow-sm"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
