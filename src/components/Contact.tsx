import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { ArrowUpRight, Mail, Phone } from 'lucide-react';

const socials = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/mayank-maurya975/',
    handle: '/in/mayank-maurya975',
    icon: (
      <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: 'GitHub',
    href: 'https://github.com/Mayank-Maurya975',
    handle: '@Mayank-Maurya975',
    icon: (
      <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
      </svg>
    ),
  },
  {
    label: 'LeetCode',
    href: 'https://leetcode.com/u/Mayank975/',
    handle: '@Mayank975',
    icon: (
      <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
        <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
      </svg>
    ),
  },
];

export default function Contact() {
  const { ref, inView } = useInView();

  return (
    <footer id="contact" ref={ref as any} className="relative border-t border-white/5">
      {/* Top Section */}
      <div className="relative py-32 overflow-hidden">
        {/* BG glow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#00ff87]/3 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-4 mb-16"
          >
            <span className="text-xs font-bold tracking-[0.3em] text-[#00ff87] uppercase">
              06 / Contact
            </span>
            <div className="flex-1 h-px bg-gradient-to-r from-white/10 to-transparent" />
          </motion.div>

          <div className="flex flex-col gap-12">
            {/* Main CTA */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1, duration: 0.7 }}
            >
              <p className="text-neutral-500 text-lg mb-6 tracking-wide">Have a project or opportunity?</p>

              <a
                href="mailto:mayankmaurya359@gmail.com"
                className="group inline-flex items-center gap-4 hover:gap-6 transition-all duration-500"
              >
                {/* Big display text */}
                <span
                  className="text-[clamp(2.8rem,7vw,6rem)] font-black leading-none tracking-tight
                    text-transparent bg-clip-text
                    bg-gradient-to-r from-white via-white to-neutral-400
                    group-hover:from-[#00ff87] group-hover:via-[#00ff87] group-hover:to-[#00cc6a]
                    transition-all duration-500"
                >
                  Get in touch
                </span>
                <ArrowUpRight
                  size={44}
                  className="text-neutral-600 group-hover:text-[#00ff87]
                    group-hover:translate-x-1 group-hover:-translate-y-1
                    transition-all duration-300 flex-shrink-0 mb-1"
                />
              </a>

              {/* Email below */}
              <a
                href="mailto:mayankmaurya359@gmail.com"
                className="inline-flex items-center gap-2 mt-4 text-neutral-400 text-lg font-medium
                  hover:text-white transition-colors duration-200 group/email"
              >
                <Mail size={16} className="text-neutral-600 group-hover/email:text-[#00ff87] transition-colors" />
                mayankmaurya359@gmail.com
              </a>
            </motion.div>

            {/* Phone */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.18 }}
              className="flex items-center gap-2"
            >
              <Phone size={14} className="text-neutral-600" />
              <a
                href="tel:+919516918570"
                className="text-neutral-500 text-sm hover:text-neutral-300 transition-colors"
              >
                +91-9516918570
              </a>
            </motion.div>

            {/* Socials */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.25, duration: 0.6 }}
              className="flex flex-col gap-4"
            >
              <span className="text-xs font-bold tracking-[0.2em] text-neutral-600 uppercase">
                Elsewhere
              </span>
              <div className="flex flex-wrap gap-3">
                {socials.map((s) => (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    className="group flex items-center gap-3 px-4 py-3 gradient-border rounded-xl
                      hover:border-white/15 hover:bg-white/[0.03] transition-all duration-300"
                  >
                    <span className="text-neutral-500 group-hover:text-white transition-colors">
                      {s.icon}
                    </span>
                    <span className="text-sm font-medium text-neutral-400 group-hover:text-white transition-colors">
                      {s.label}
                    </span>
                    <span className="text-xs text-neutral-700 group-hover:text-neutral-500 transition-colors">
                      {s.handle}
                    </span>
                    <ArrowUpRight
                      size={12}
                      className="text-neutral-700 group-hover:text-neutral-400 ml-1 transition-all duration-200
                        group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Response note */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.35 }}
              className="flex items-center gap-2"
            >
              <Mail size={14} className="text-neutral-600" />
              <span className="text-xs text-neutral-600">Response within 24 hours</span>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5 py-6">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-xs text-neutral-700">
            ©  2026 Mayank Maurya. Designed, Developed & Deployed with ❤️
          </span>
          <div className="flex items-center gap-6">
            {['About', 'Projects', 'Skills', 'Contact'].map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                className="text-xs text-neutral-700 hover:text-neutral-400 transition-colors duration-200"
              >
                {l}
              </a>
            ))}
          </div>
          <a
            href="https://github.com/Mayank-Maurya975"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-neutral-700 hover:text-neutral-400 transition-colors duration-200"
          >
            GitHub ↗
          </a>
        </div>
      </div>
    </footer>
  );
}
