import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';

const awards = [
  {
    year: '2026',
    items: [
      'Indian E-Commerce Analytics Dashboard — Power BI Project',
      'IPL Match Win Predictor — ML Deployed on Streamlit',
    ],
  },
  {
    year: '2025',
    items: [
      'Productivity Tracker — Full-Stack MERN Application',
      'Big Data Engineer Certification — IBM Developer Skills Network',
    ],
  },
  {
    year: '2024',
    items: [
      'Computer Teacher — NGO Summer Internship (Digital Literacy +40%)',
      'Information Technology Specialist – Python (Pearson)',
      'Data Visualization with Python — IBM Certification',
      'MySQL — Certificate of Completion (GUVI × HCL)',
    ],
  },
  {
    year: '2023',
    items: [
      'Enrolled — B.E. CS (Big Data Analytics), Chandigarh University',
      'Introduction to NoSQL Databases — IBM / Coursera',
      'Power BI for Beginners — Microsoft / Simplilearn',
    ],
  },
];

export default function About() {
  const { ref, inView } = useInView();

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12 } },
  } as const;

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
  } as const;

  return (
    <section id="about" ref={ref} className="relative py-32 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="text-xs font-bold tracking-[0.3em] text-[#00ff87] uppercase">
            01 / About
          </span>
          <div className="flex-1 h-px bg-gradient-to-r from-white/10 to-transparent" />
        </motion.div>

        <motion.div
          ref={ref as any}
          variants={container as any}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16"
        >
          {/* Left — Bio */}
          <div className="flex flex-col gap-8">
            <motion.h2
              variants={item as any}
              className="text-4xl lg:text-5xl font-black text-white leading-tight"
            >
              Building things
              <br />
              <span className="text-neutral-500">that matter.</span>
            </motion.h2>

            <motion.div
              variants={item as any}
              className="flex flex-col gap-4 text-neutral-400 leading-relaxed"
            >
              <p>
                I'm{' '}
                <span className="text-white font-medium">Mayank Maurya</span>, a proactive Computer
                Science Engineering student at{' '}
                <span className="text-white">Chandigarh University</span> specialising in{' '}
                <span className="text-white font-medium">Big Data Analytics</span>. I build
                full-stack web apps, train machine learning models, and design data-driven
                dashboards that turn noise into insight.
              </p>
              <p>
                My toolkit spans the entire stack — from{' '}
                <span className="text-white">React & Node.js</span> on the web, to{' '}
                <span className="text-white">Python & Scikit-learn</span> for ML, to{' '}
                <span className="text-white">Power BI & DAX</span> for business intelligence. I
                care about clean code, meaningful metrics, and solutions that actually ship.
              </p>
              <p>
                Outside of tech I'm into speed cubing, fitness, gaming, and competitive
                programming — always pushing for the next personal best.
              </p>
            </motion.div>

            {/* Education */}
            <motion.div
              variants={item as any}
              className="gradient-border rounded-xl p-6 flex flex-col gap-5"
            >
              <h3 className="text-xs font-bold tracking-[0.2em] text-neutral-500 uppercase">
                Education
              </h3>

              {/* CU */}
              <div className="flex flex-col gap-1">
                <div className="flex items-start justify-between flex-wrap gap-2">
                  <span className="text-white font-semibold">Chandigarh University</span>
                  <span className="text-neutral-600 text-sm">2023 – 2027</span>
                </div>
                <span className="text-neutral-400 text-sm">
                  B.E. — Computer Science (Big Data Analytics)
                </span>
                <div className="flex gap-2 mt-1 flex-wrap">
                  <span className="text-xs px-2 py-0.5 bg-[#00ff87]/10 text-[#00ff87] rounded-full border border-[#00ff87]/20">
                    GPA: 8.55 / 10
                  </span>
                  <span className="text-xs px-2 py-0.5 bg-white/5 text-neutral-400 rounded-full border border-white/10">
                    Mohali, Punjab
                  </span>
                </div>
              </div>

              <div className="h-px bg-white/5" />

              {/* School */}
              <div className="flex flex-col gap-1">
                <div className="flex items-start justify-between flex-wrap gap-2">
                  <span className="text-white font-semibold">B. E. M. Sr. Sec. School</span>
                  <span className="text-neutral-600 text-sm">Katni, M.P.</span>
                </div>
                <div className="flex gap-3 mt-1 flex-wrap">
                  <span className="text-xs px-2 py-0.5 bg-white/5 text-neutral-400 rounded-full border border-white/10">
                    12th — (2023)
                  </span>
                  <span className="text-xs px-2 py-0.5 bg-white/5 text-neutral-400 rounded-full border border-white/10">
                    10th — (2021)
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right — Timeline */}
          <motion.div variants={item as any} className="flex flex-col gap-6">
            <h3 className="text-xs font-bold tracking-[0.2em] text-neutral-500 uppercase">
              Milestones & Recognitions
            </h3>

            <div className="flex flex-col gap-6 relative">
              {/* Timeline line */}
              <div className="absolute left-[30px] top-4 bottom-4 w-px bg-gradient-to-b from-white/10 via-white/5 to-transparent" />

              {awards.map((group, gi) => (
                <motion.div
                  key={group.year}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + gi * 0.1 }}
                  className="flex gap-5"
                >
                  {/* Year badge */}
                  <div className="flex-shrink-0 w-16 h-8 gradient-border rounded-lg flex items-center justify-center z-10">
                    <span className="text-xs font-bold text-neutral-300">{group.year}</span>
                  </div>

                  {/* Items */}
                  <div className="flex flex-col gap-2 pt-1">
                    {group.items.map((aw) => (
                      <div key={aw} className="flex items-start gap-2">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#00ff87]/60 flex-shrink-0" />
                        <span className="text-neutral-300 text-sm leading-relaxed">{aw}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Quick stats */}
            <div className="grid grid-cols-3 gap-3 mt-4">
              {[
                { n: '3+', l: 'Projects Shipped' },
                { n: '5+', l: 'Certifications' },
                { n: '20+', l: 'Students Taught' },
              ].map((s) => (
                <div key={s.l} className="gradient-border rounded-xl p-4 text-center">
                  <div className="text-2xl font-black text-white">{s.n}</div>
                  <div className="text-xs text-neutral-500 mt-1">{s.l}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
