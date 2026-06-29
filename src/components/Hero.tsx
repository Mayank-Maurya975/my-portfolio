import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, FileText } from 'lucide-react';
import { useRef } from 'react';
import portrait from '../assets/Mayank.jpg';

// ── Social icons ──────────────────────────────────────────────
const GithubIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const LeetCodeIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
    <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
  </svg>
);

// ── Metrics ───────────────────────────────────────────────────
const metrics = [
  { value: '8.55', label: 'CGPA', sub: 'Chandigarh Univ.' },
  { value: '50+', label: 'DSA Solved', sub: 'LeetCode' },
  { value: '5+', label: 'Projects', sub: 'Shipped' },
  { value: '5+', label: 'Certs', sub: 'IBM & More' },
];

const marqueeItems = [
  'Full Stack Development', 'Machine Learning', 'Data Analytics', 'MERN Stack',
  'Power BI', 'Python', 'Big Data', 'REST APIs', 'MongoDB', 'Competitive Programming',
  'C++', 'React.js',
];

// ── Component ─────────────────────────────────────────────────
export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section id="hero" ref={ref} className="relative min-h-screen flex flex-col overflow-hidden">

      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Radial glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#00ff87]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

      <motion.div
        style={{ y, opacity }}
        className="flex-1 max-w-7xl mx-auto w-full px-6 lg:px-12 pt-32 pb-16 flex flex-col justify-center"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* ── LEFT ────────────────────────────────────────── */}
          <div className="flex flex-col gap-8">

            {/* Tagline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="flex items-center gap-2"
            >
              <span className="w-6 h-px bg-[#00ff87]" />
              <span className="text-xs font-medium tracking-widest text-[#00ff87] uppercase">
                Software Developer
              </span>
            </motion.div>

            {/* Name */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <h1 className="text-[clamp(3rem,8vw,6.5rem)] font-black leading-[0.9] tracking-tight text-white">
                Mayank
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-neutral-500">
                  Maurya
                </span>
              </h1>
            </motion.div>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.6 }}
              className="text-neutral-400 text-lg leading-relaxed max-w-md"
            >
              CS student at{' '}
              <span className="text-white font-medium">Chandigarh University</span> building
              full-stack apps, ML models, and data-driven dashboards. I turn raw data into{' '}
              <span className="text-white font-medium">actionable intelligence</span>.
            </motion.p>

            {/* CTA Buttons */}            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.6 }}
              className="flex flex-wrap gap-3"
            >
              <a
                href="#projects"
                className="group flex items-center gap-2 px-6 py-3 bg-white text-black text-sm font-semibold rounded-lg
                  hover:bg-[#00ff87] transition-all duration-300 hover:scale-105 active:scale-95"
              >
                View Work
                <ArrowDownRight
                  size={16}
                  className="group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform"
                />
              </a>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 px-6 py-3 bg-transparent text-white text-sm font-semibold rounded-lg
                  border border-white/15 hover:border-white/40 hover:bg-white/5 transition-all duration-300"
              >
                <FileText size={16} />
                Read Resume
              </a>
            </motion.div>

            {/* Metrics Cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="grid grid-cols-4 gap-3"
            >
              {metrics.map((m, i) => (
                <motion.div
                  key={m.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.75 + i * 0.08 }}
                  whileHover={{ y: -4, scale: 1.03 }}
                  className="gradient-border rounded-xl p-3 flex flex-col gap-0.5 cursor-default transition-all duration-300"
                >
                  <span className="text-xl font-black text-white leading-tight">{m.value}</span>
                  <span className="text-[10px] font-bold text-neutral-300 uppercase tracking-wider">
                    {m.label}
                  </span>
                  <span className="text-[10px] text-neutral-500">{m.sub}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* ── RIGHT — Portrait + Social Cards ─────────────── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotateY: 15 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ delay: 0.4, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center items-start perspective-1000"
          >
            {/* Portrait + social cards wrapper */}
            <div className="flex flex-col items-center gap-5">

              {/* Portrait frame */}
              <div className="relative group">
                {/* Rotating rings */}
                <div
                  className="absolute -inset-4 rounded-full border border-[#00ff87]/10"
                  style={{ animation: 'spin 12s linear infinite' }}
                />
                <div
                  className="absolute -inset-8 rounded-full border border-white/5"
                  style={{ animation: 'spin 20s linear infinite reverse' }}
                />

                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative w-64 h-72 lg:w-72 lg:h-80 rounded-2xl overflow-hidden
                    border border-white/10 bg-neutral-900
                    group-hover:border-[#00ff87]/20 transition-all duration-500"
                  style={{
                    boxShadow: '0 0 60px rgba(0,255,135,0.08), inset 0 1px 0 rgba(255,255,255,0.05)',
                  }}
                >
                  <img
                    src={portrait}
                    alt="Mayank Maurya"
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/70 to-transparent" />

                  {/* Corner accents */}
                  <div className="absolute top-3 left-3 w-5 h-5 border-t border-l border-[#00ff87]/40 rounded-tl" />
                  <div className="absolute top-3 right-3 w-5 h-5 border-t border-r border-[#00ff87]/40 rounded-tr" />
                  <div className="absolute bottom-3 left-3 w-5 h-5 border-b border-l border-[#00ff87]/40 rounded-bl" />
                  <div className="absolute bottom-3 right-3 w-5 h-5 border-b border-r border-[#00ff87]/40 rounded-br" />

                  {/* Name overlay at bottom */}
                  <div className="absolute bottom-0 inset-x-0 p-3 flex items-center justify-between">
                    <div>
                      <p className="text-white font-bold text-sm leading-tight">Mayank Maurya</p>
                      <p className="text-neutral-400 text-xs">Software Developer</p>
                    </div>
                    <div className="w-2 h-2 rounded-full bg-[#00ff87]"
                      style={{ animation: 'pulseGreen 2s ease-in-out infinite' }} />
                  </div>

                  {/* Scan line */}
                  <motion.div
                    className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-[#00ff87]/20 to-transparent"
                    animate={{ top: ['0%', '100%', '0%'] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                  />
                </motion.div>
              </div>

              {/* ── Social pill cards — LinkedIn → GitHub → LeetCode ── */}
              <div className="flex flex-col gap-3 w-full max-w-[280px]">
                {[
                  {
                    label: 'LinkedIn',
                    href: 'https://www.linkedin.com/in/mayank-maurya975/',
                    icon: <LinkedInIcon />,
                    iconBg: '#0a66c2',
                    delay: 1.0,
                  },
                  {
                    label: 'GitHub',
                    href: 'https://github.com/Mayank-Maurya975',
                    icon: <GithubIcon />,
                    iconBg: '#24292e',
                    delay: 1.1,
                  },
                  {
                    label: 'LeetCode',
                    href: 'https://leetcode.com/u/Mayank975/',
                    icon: <LeetCodeIcon />,
                    iconBg: '#1a1a1a',
                    delay: 1.2,
                  },
                ].map((s) => (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: s.delay, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    whileHover={{ scale: 1.03, x: 4 }}
                    whileTap={{ scale: 0.97 }}
                    className="flex items-center gap-4 px-4 py-3 rounded-2xl
                      bg-[#0d0d0d] border border-white/8
                      hover:border-white/20 hover:bg-[#141414]
                      transition-all duration-250 cursor-pointer select-none"
                    style={{ boxShadow: '0 2px 16px rgba(0,0,0,0.4)' }}
                  >
                    {/* Icon circle */}
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: s.iconBg }}
                    >
                      <span className="text-white">{s.icon}</span>
                    </div>
                    {/* Label */}
                    <span className="text-white font-semibold text-base tracking-tight">
                      {s.label}
                    </span>
                    {/* Arrow */}
                    <svg
                      className="ml-auto text-neutral-600 group-hover:text-white transition-colors"
                      width="14" height="14" viewBox="0 0 24 24"
                      fill="none" stroke="currentColor" strokeWidth="2.5"
                      strokeLinecap="round" strokeLinejoin="round"
                    >
                      <path d="M7 17L17 7M17 7H7M17 7v10" />
                    </svg>
                  </motion.a>
                ))}
              </div>

            </div>
          </motion.div>

        </div>
      </motion.div>

      {/* Marquee */}
      <div className="border-t border-white/5 py-5 overflow-hidden bg-black/40 backdrop-blur-sm">
        <div className="flex whitespace-nowrap animate-marquee">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-5 px-5 text-sm font-medium text-neutral-500 uppercase tracking-widest"
            >
              <span className="text-[#00ff87]">✦</span>
              {item}
            </span>
          ))}
        </div>
      </div>

    </section>
  );
}
