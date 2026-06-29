import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';

const skillCategories = [
  {
    title: 'Languages',
    color: '#00ff87',
    skills: ['C++', 'Python', 'SQL', 'JavaScript'],
  },
  {
    title: 'Core CS',
    color: '#60a5fa',
    skills: [
      'Data Structures',
      'Algorithms',
      'OOP',
      'Operating Systems',
      'DBMS',
      'Computer Networks',
      'Machine Learning',
    ],
  },
  {
    title: 'Web Development',
    color: '#a78bfa',
    skills: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'MySQL',
      'Firebase',
      'REST APIs',
      'Tailwind CSS',
      'Streamlit',
    ],
  },
  {
    title: 'Tools & Platforms',
    color: '#f59e0b',
    skills: [
      'Power BI',
      'DAX',
      'Pandas',
      'Scikit-learn',
      'Hadoop',
      'Git',
      'Linux',
      'Microsoft Tools',
      'Prompt Engineering',
    ],
  },
];

const certifications = [
  { name: 'IT Specialist – Python', issuer: 'Pearson', color: '#00ff87' },
  { name: 'Big Data Engineer', issuer: 'IBM', color: '#60a5fa' },
  { name: 'Data Visualization with Python', issuer: 'IBM', color: '#f59e0b' },
  { name: 'Introduction to NoSQL Databases', issuer: 'IBM / Coursera', color: '#a78bfa' },
  { name: 'Power BI for Beginners', issuer: 'Microsoft / Simplilearn', color: '#f472b6' },
  { name: 'MySQL', issuer: "GUVI × HCL", color: '#38bdf8' },
];

export default function Skills() {
  const { ref, inView } = useInView();

  return (
    <section id="skills" ref={ref} className="relative py-32 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-6"
        >
          <span className="text-xs font-bold tracking-[0.3em] text-[#00ff87] uppercase">
            05 / Skills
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
            The{' '}
            <span className="text-neutral-500">toolkit.</span>
          </h2>
        </motion.div>

        {/* Skill category grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-10">
          {skillCategories.map((cat, ci) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 40, rotateX: 6 }}
              animate={inView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
              transition={{ delay: ci * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="gradient-border rounded-2xl p-6 hover:bg-white/[0.02] transition-all duration-300 group"
            >
              {/* Header */}
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black"
                  style={{
                    background: `${cat.color}15`,
                    border: `1px solid ${cat.color}25`,
                    color: cat.color,
                  }}
                >
                  {String(ci + 1).padStart(2, '0')}
                </div>
                <h3 className="font-bold text-white text-lg">{cat.title}</h3>
                <div
                  className="ml-auto w-1.5 h-1.5 rounded-full"
                  style={{ backgroundColor: cat.color }}
                />
              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill, si) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: ci * 0.1 + si * 0.04, duration: 0.3 }}
                    whileHover={{ scale: 1.06, y: -1 }}
                    className="px-3 py-1.5 text-sm font-medium rounded-lg border cursor-default select-none transition-all duration-200"
                    style={{
                      background: `${cat.color}08`,
                      borderColor: `${cat.color}20`,
                      color: '#d1d5db',
                    }}
                    onMouseEnter={(e) => {
                      const el = e.currentTarget as HTMLElement;
                      el.style.borderColor = `${cat.color}50`;
                      el.style.color = cat.color;
                      el.style.background = `${cat.color}12`;
                    }}
                    onMouseLeave={(e) => {
                      const el = e.currentTarget as HTMLElement;
                      el.style.borderColor = `${cat.color}20`;
                      el.style.color = '#d1d5db';
                      el.style.background = `${cat.color}08`;
                    }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="gradient-border rounded-2xl p-6 lg:p-8"
        >
          <h3 className="text-xs font-bold tracking-[0.2em] text-neutral-500 uppercase mb-5">
            Certifications
          </h3>
          <div className="flex flex-wrap gap-3">
            {certifications.map((cert, ci) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.55 + ci * 0.07 }}
                whileHover={{ y: -2 }}
                className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl gradient-border hover:bg-white/[0.03] transition-all duration-200 cursor-default"
              >
                <div
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ backgroundColor: cert.color }}
                />
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-white">{cert.name}</span>
                  <span className="text-xs text-neutral-600">{cert.issuer}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
