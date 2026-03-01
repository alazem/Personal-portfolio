'use client';

import { motion } from 'framer-motion';
import { skills } from '@/data/skills';

const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: (i = 0) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
    }),
};

const categoryColors: Record<string, string> = {
    Languages: 'from-blue-500 to-cyan-400',
    Frameworks: 'from-violet-500 to-purple-400',
    Tools: 'from-orange-500 to-amber-400',
    Concepts: 'from-emerald-500 to-teal-400',
};

export default function Skills() {
    return (
        <section id="skills" className="relative">
            <div className="section-container">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-80px' }}
                >
                    <motion.h2 variants={fadeUp} className="section-heading">
                        Skills
                    </motion.h2>
                    <motion.div variants={fadeUp} custom={1} className="section-subline" />

                    <div className="grid sm:grid-cols-2 gap-6">
                        {skills.map((category, idx) => {
                            const grad = categoryColors[category.category] || 'from-primary-500 to-accent-500';
                            return (
                                <motion.div key={category.category} variants={fadeUp} custom={idx + 2}>
                                    <div className="glass-card p-6 h-full hover:border-primary-500/30 transition-colors duration-300">
                                        <div className="flex items-center gap-3 mb-5">
                                            <div className={`h-1.5 w-8 rounded-full bg-gradient-to-r ${grad}`} />
                                            <h3 className="font-bold text-slate-900 dark:text-white text-base">
                                                {category.category}
                                            </h3>
                                        </div>
                                        <div className="flex flex-wrap gap-2">
                                            {category.items.map((skill) => (
                                                <motion.span
                                                    key={skill}
                                                    whileHover={{ scale: 1.05 }}
                                                    className="tag cursor-default"
                                                >
                                                    {skill}
                                                </motion.span>
                                            ))}
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
