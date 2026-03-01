'use client';

import { motion } from 'framer-motion';
import { achievements } from '@/data/achievements';
import { Award, Calendar } from 'lucide-react';

const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: (i = 0) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
    }),
};

export default function Achievements() {
    return (
        <section id="achievements" className="relative">
            <div className="section-container">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-80px' }}
                >
                    <motion.h2 variants={fadeUp} className="section-heading">
                        Achievements & Leadership
                    </motion.h2>
                    <motion.div variants={fadeUp} custom={1} className="section-subline" />

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                        {achievements.map((item, idx) => (
                            <motion.div key={idx} variants={fadeUp} custom={idx + 2}>
                                <div className="glass-card p-5 h-full flex flex-col gap-3 hover:border-primary-500/30 hover:-translate-y-1 transition-all duration-300">
                                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-500/10 flex items-center justify-center">
                                        <Award className="w-5 h-5 text-amber-500" />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="font-bold text-slate-900 dark:text-white text-sm leading-snug">
                                            {item.title}
                                        </h3>
                                        <p className="text-primary-600 dark:text-primary-400 text-sm mt-0.5">
                                            {item.organization}
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 text-xs">
                                        <Calendar className="w-3.5 h-3.5" />
                                        {item.date}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
