import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { ExternalLink } from 'lucide-react';

// Project preview images
import imgProductivity from '../assets/proj-productivity.svg';
import imgEcommerce from '../assets/proj-ecommerce.svg';
import imgIpl from '../assets/proj-ipl.svg';
import imgJarvis from '../assets/proj-jarvis.svg';
import imgTranslator from '../assets/proj-translator.svg';

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

const projects = [
  {
    title: 'Productivity Tracker',
    year: '2025',
    desc: 'Full-stack MERN productivity app managing tasks, habits, goals and routines with secure Firebase authentication. Features real-time productivity insights and performance reports.',
    tags: ['MongoDB', 'React.js', 'Node.js', 'Firebase', 'Tailwind CSS', 'Express.js'],
    metrics: [
      { label: 'Full-Stack MERN', color: '#00ff87' },
      { label: 'Firebase Auth', color: '#f59e0b' },
    ],
    github: 'https://github.com/Mayank-Maurya975/Productivity-Tracker',
    live: 'https://tracker-94247.web.app/login',
    image: imgProductivity,
  },
  {
    title: 'Indian E-Commerce Dashboard',
    year: '2026',
    desc: 'Interactive Power BI dashboard analysing e-commerce sales, revenue, and customer performance. Star schema data model with DAX measures: Revenue, Margin %, Return Rate, and YoY Growth.',
    tags: ['Power BI', 'DAX', 'Star Schema', 'KPI Cards', 'Data Modelling'],
    metrics: [
      { label: 'YoY Growth Tracked', color: '#60a5fa' },
      { label: 'State-Level Viz', color: '#00ff87' },
    ],
    github: 'https://github.com/Mayank-Maurya975/Indian-Ecommerce-PowerBI-Dashboard',
    live: 'https://sites.google.com/d/1FgcPd5ni4tNfLISJFY29zHyOKwYp9i34/p/1ozjykwGJhqboifg1CI1unrBM3pPdZtY6/edit',
    image: imgEcommerce,
  },
  {
    title: 'IPL Match Win Predictor',
    year: '2026',
    desc: 'Random Forest classifier trained on ball-by-ball IPL data with feature engineering. Implements probability calibration for reliable predictions and deployed via Streamlit for real-time simulation.',
    tags: ['Python', 'Scikit-learn', 'Random Forest', 'Pandas', 'Streamlit', 'ML'],
    metrics: [
      { label: 'Live Streamlit App', color: '#f472b6' },
      { label: 'Prob. Calibrated', color: '#00ff87' },
    ],
    github: 'https://github.com/Mayank-Maurya975/Ipl-win-predictor',
    live: 'https://ipl-win-predictor-bymayank.streamlit.app/',
    image: imgIpl,
  },
  {
    title: 'AI Voice Assistant (Jarvis)',
    year: '2025',
    desc: 'AI-powered desktop voice assistant that executes voice commands and automates system tasks. Modular architecture with separate components for voice processing, command handling, Flask server, and skill management.',
    tags: ['Python', 'Speech Recognition', 'TTS', 'Flask', 'HTML', 'Windows APIs'],
    metrics: [
      { label: 'Voice-Controlled', color: '#00ff87' },
      { label: 'Flask Backend', color: '#f59e0b' },
    ],
    github: 'https://github.com/Mayank-Maurya975/Jarvis_Assistant',
    live: 'https://jarvis-assistant-demo.netlify.app/',
    image: imgJarvis,
  },
  {
    title: 'AI Translator Web App',
    year: '2025',
    desc: 'Multilingual AI-powered translation web app built with React.js and Vite. Real-time translation across multiple languages, reusable components for language selection, translation panel, and history management.',
    tags: ['React.js', 'Vite', 'JavaScript', 'CSS', 'Translation API'],
    metrics: [
      { label: 'Multi-Language', color: '#00ff87' },
      { label: 'React Hooks', color: '#60a5fa' },
    ],
    github: 'https://github.com/Mayank-Maurya975',
    live: '',
    image: imgTranslator,
  },
];

export default function Projects() {
  const { ref, inView } = useInView();

  return (
    <section id="projects" ref={ref} className="relative py-32 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-6"
        >
          <span className="text-xs font-bold tracking-[0.3em] text-[#00ff87] uppercase">
            03 / Projects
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
            Things I've{' '}
            <span className="text-neutral-500">built.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((proj, i) => (
            <motion.div
              key={proj.title}
              initial={{ opacity: 0, y: 50, rotateX: 8 }}
              animate={inView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6, scale: 1.01 }}
              className="group gradient-border rounded-2xl overflow-hidden flex flex-col cursor-default"
              style={{ perspective: 800 }}
            >
              {/* Project preview image */}
              <div className="relative h-44 overflow-hidden flex-shrink-0 bg-black">
                <img
                  src={proj.image}
                  alt={proj.title}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />

                {/* Metric badges — overlaid on image */}
                <div className="absolute top-3 right-3 flex flex-col gap-1.5">
                  {proj.metrics.map((m) => (
                    <span
                      key={m.label}
                      className="text-[10px] font-bold px-2 py-0.5 rounded-full backdrop-blur-md"
                      style={{
                        color: m.color,
                        background: `${m.color}20`,
                        border: `1px solid ${m.color}40`,
                      }}
                    >
                      {m.label}
                    </span>
                  ))}
                </div>

                {/* Subtle bottom fade into card */}
                <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#0d0d0d] to-transparent" />
              </div>

              {/* Card content */}
              <div className="flex flex-col gap-3 p-5 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-base font-bold text-white group-hover:text-[#00ff87] transition-colors duration-300 leading-tight">
                    {proj.title}
                  </h3>

                  <div className="flex items-center gap-1.5 flex-shrink-0">
                    {/* Live demo */}
                    {proj.live && (
                      <a
                        href={proj.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Live Demo"
                        className="p-1.5 rounded-lg bg-white/5 hover:bg-[#00ff87]/10 border border-white/[0.08]
                          hover:border-[#00ff87]/30 transition-all duration-200 text-neutral-400 hover:text-[#00ff87]"
                      >
                        <ExternalLink size={13} />
                      </a>
                    )}
                    {/* GitHub */}
                    <a
                      href={proj.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="GitHub Repository"
                      className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/[0.08]
                        transition-all duration-200 text-neutral-400 hover:text-white"
                    >
                      <GithubIcon />
                    </a>
                  </div>
                </div>

                <p className="text-sm text-neutral-500 leading-relaxed flex-1">{proj.desc}</p>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {proj.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 border border-white/[0.08] text-neutral-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View all on GitHub */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="flex justify-center mt-10"
        >
          <a
            href="https://github.com/Mayank-Maurya975"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2.5 px-6 py-3 gradient-border rounded-xl text-sm font-medium
              text-neutral-400 hover:text-white hover:border-white/15 hover:bg-white/[0.03] transition-all duration-300"
          >
            <GithubIcon />
            View all projects on GitHub
            <ExternalLink
              size={12}
              className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
