import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { Briefcase } from 'lucide-react';

const experiences = [
  {
    company: 'NGO Summer Program',
    role: 'Computer Teacher',
    type: 'Internship',
    timeline: 'May – June 2024',
    location: 'Katni, Madhya Pradesh',
    points: [
      'Instructed 50+ students in computer fundamentals, MS Office applications, and internet literacy skills in an under-resourced community setting.',
      'Developed a structured curriculum from scratch and conducted daily hands-on sessions that improved student digital literacy scores by 40%.',
      'Created practical exercises around real-world tools, significantly increasing student confidence in basic computing tasks.',
    ],
    tags: ['MS Office', 'Teaching', 'Curriculum Design', 'Digital Literacy', 'Communication'],
  },
];

export default function Experience() {
  const { ref, inView } = useInView();

  return (
    <section id="experience" ref={ref} className="relative py-32 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-6"
        >
          <span className="text-xs font-bold tracking-[0.3em] text-[#00ff87] uppercase">
            02 / Experience
          </span>
          <div className="flex-1 h-px bg-gradient-to-r from-white/10 to-transparent" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
          className="mb-12"
        >
          <h2 className="text-4xl lg:text-5xl font-black text-white">
            Where I've{' '}
            <span className="text-neutral-500">worked.</span>
          </h2>
        </motion.div>

        <div className="flex flex-col gap-6">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ scale: 1.005 }}
              className="gradient-border rounded-2xl p-6 lg:p-8 hover:bg-white/[0.02] transition-all duration-300 group"
            >
              <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                {/* Icon */}
                <div
                  className="flex-shrink-0 w-12 h-12 rounded-xl bg-white/5 border border-white/10
                  flex items-center justify-center group-hover:border-[#00ff87]/20 transition-colors"
                >
                  <Briefcase size={20} className="text-neutral-400" />
                </div>

                <div className="flex-1">
                  {/* Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-white">{exp.company}</h3>
                      <div className="flex flex-wrap items-center gap-2 mt-1">
                        <span className="text-neutral-300 text-sm">{exp.role}</span>
                        <span className="w-1 h-1 rounded-full bg-neutral-600" />
                        <span className="text-xs px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-neutral-400">
                          {exp.type}
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-col items-start sm:items-end gap-1">
                      <span className="text-sm text-neutral-400 font-medium">{exp.timeline}</span>
                      <span className="text-xs text-neutral-600">{exp.location}</span>
                    </div>
                  </div>

                  {/* Bullet points */}
                  <ul className="flex flex-col gap-2.5 mb-5">
                    {exp.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-3 text-sm text-neutral-400 leading-relaxed"
                      >
                        <span className="mt-2 w-1 h-1 rounded-full bg-[#00ff87]/60 flex-shrink-0" />
                        {pt}
                      </li>
                    ))}
                  </ul>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-xs font-medium rounded-full bg-white/5 border border-white/[0.08]
                          text-neutral-300 hover:border-[#00ff87]/30 hover:text-[#00ff87] transition-colors duration-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}

          {/* "More coming" teaser */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.35 }}
            className="gradient-border rounded-2xl p-6 lg:p-8 border-dashed flex items-center gap-4"
            style={{ borderStyle: 'dashed' }}
          >
            <div className="w-12 h-12 rounded-xl bg-white/3 border border-dashed border-white/10 flex items-center justify-center flex-shrink-0">
              <span className="text-neutral-600 text-xl font-black">+</span>
            </div>
            <div>
              <p className="text-white font-semibold">Currently Seeking Internships</p>
              <p className="text-neutral-500 text-sm mt-1">
                Open to Software Development, Data Analysis, and Machine Learning roles.
                Reach out at{' '}
                <a
                  href="mailto:mayankmaurya359@gmail.com"
                  className="text-[#00ff87] hover:underline"
                >
                  mayankmaurya359@gmail.com
                </a>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
