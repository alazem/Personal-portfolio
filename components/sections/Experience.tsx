'use client';

import { motion } from 'framer-motion';
import { experiences } from '@/data/experience';
import { Briefcase, CheckCircle2 } from 'lucide-react';

const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: (i = 0) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
    }),
};

export default function Experience() {
    return (
        <section id="experience" className="relative">
            <div className="section-container">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-80px' }}
                >
                    <motion.h2 variants={fadeUp} className="section-heading">
                        Experience
                    </motion.h2>
                    <motion.div variants={fadeUp} custom={1} className="section-subline" />

                    <div className="relative">
                        {/* Timeline line */}
                        <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-primary-500/60 via-primary-500/20 to-transparent hidden md:block" />

                        <div className="space-y-8">
                            {experiences.map((exp, idx) => (
                                <motion.div
                                    key={idx}
                                    variants={fadeUp}
                                    custom={idx + 2}
                                    className="relative md:pl-16"
                                >
                                    {/* Timeline dot */}
                                    <div className="absolute left-0 top-6 w-12 h-12 hidden md:flex items-center justify-center">
                                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-lg shadow-primary-500/25">
                                            <Briefcase className="w-5 h-5 text-white" />
                                        </div>
                                    </div>

                                    <div className="glass-card p-6 md:p-8 hover:border-primary-500/30 transition-colors duration-300">
                                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
                                            <div>
                                                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                                                    {exp.role}
                                                </h3>
                                                {exp.company && (
                                                    <p className="text-primary-600 dark:text-primary-400 font-medium mt-0.5">
                                                        {exp.company}
                                                    </p>
                                                )}
                                            </div>
                                            <span className="text-sm font-medium text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-dark-surface px-3 py-1 rounded-full whitespace-nowrap">
                                                {exp.period}
                                            </span>
                                        </div>

                                        <ul className="space-y-2.5">
                                            {exp.bullets.map((bullet, i) => (
                                                <li key={i} className="flex items-start gap-3">
                                                    <CheckCircle2 className="w-4 h-4 text-primary-500 mt-0.5 flex-shrink-0" />
                                                    <span className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                                                        {bullet}
                                                    </span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
