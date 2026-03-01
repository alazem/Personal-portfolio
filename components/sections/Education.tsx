'use client';

import { motion } from 'framer-motion';
import { educations } from '@/data/education';
import { GraduationCap, CheckCircle2 } from 'lucide-react';

const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: (i = 0) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
    }),
};

export default function Education() {
    return (
        <section id="education" className="relative bg-slate-50 dark:bg-dark-surface/50">
            <div className="section-container">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-80px' }}
                >
                    <motion.h2 variants={fadeUp} className="section-heading">
                        Education
                    </motion.h2>
                    <motion.div variants={fadeUp} custom={1} className="section-subline" />

                    <div className="grid md:grid-cols-2 gap-6">
                        {educations.map((edu, idx) => (
                            <motion.div key={idx} variants={fadeUp} custom={idx + 2}>
                                <div className="glass-card p-6 h-full hover:border-primary-500/30 transition-colors duration-300 flex flex-col gap-4">
                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 rounded-xl bg-primary-500/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                                            <GraduationCap className="w-5 h-5 text-primary-500" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h3 className="font-bold text-slate-900 dark:text-white text-base leading-snug">
                                                {edu.degree}
                                            </h3>
                                            <p className="text-primary-600 dark:text-primary-400 text-sm font-medium mt-0.5">
                                                {edu.institution}
                                            </p>
                                            <span className="inline-block mt-1.5 text-xs font-medium text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-dark-surface px-2.5 py-0.5 rounded-full">
                                                {edu.period}
                                            </span>
                                        </div>
                                    </div>

                                    {edu.details && edu.details.length > 0 && (
                                        <ul className="space-y-1.5 pl-1">
                                            {edu.details.map((d, i) => (
                                                <li key={i} className="flex items-start gap-2.5">
                                                    <CheckCircle2 className="w-3.5 h-3.5 text-primary-500 mt-0.5 flex-shrink-0" />
                                                    <span className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                                                        {d}
                                                    </span>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
