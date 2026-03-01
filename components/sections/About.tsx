'use client';

import { motion } from 'framer-motion';
import { personal } from '@/data/personal';
import { User, Zap, Target } from 'lucide-react';

const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: (i = 0) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
    }),
};

const stats = [
    { label: 'Years Experience', value: '2+', icon: Zap },
    { label: 'Projects Delivered', value: '10+', icon: Target },
    { label: 'Technologies', value: '20+', icon: User },
];

export default function About() {
    return (
        <section id="about" className="relative bg-slate-50 dark:bg-dark-surface/50">
            <div className="section-container">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-80px' }}
                >
                    <motion.h2 variants={fadeUp} className="section-heading">
                        About Me
                    </motion.h2>
                    <motion.div variants={fadeUp} custom={1} className="section-subline" />

                    <div className="grid md:grid-cols-5 gap-12 items-start">
                        {/* Text */}
                        <motion.div variants={fadeUp} custom={2} className="md:col-span-3 space-y-4">
                            {personal.about.split('\n\n').map((para, i) => (
                                <p key={i} className="text-slate-600 dark:text-slate-400 leading-relaxed text-base">
                                    {para}
                                </p>
                            ))}

                            {/* Quick skills tags */}
                            <div className="flex flex-wrap gap-2 pt-2">
                                {['Next.js', 'Django', 'Flutter', 'PostgreSQL', 'TypeScript', 'Python'].map((s) => (
                                    <span key={s} className="tag">
                                        {s}
                                    </span>
                                ))}
                            </div>
                        </motion.div>

                        {/* Stats */}
                        <motion.div variants={fadeUp} custom={3} className="md:col-span-2 space-y-4">
                            {stats.map(({ label, value, icon: Icon }) => (
                                <div key={label} className="glass-card p-5 flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-primary-500/10 flex items-center justify-center flex-shrink-0">
                                        <Icon className="w-6 h-6 text-primary-500" />
                                    </div>
                                    <div>
                                        <div className="text-2xl font-extrabold text-slate-900 dark:text-white">
                                            {value}
                                        </div>
                                        <div className="text-sm text-slate-500 dark:text-slate-400">{label}</div>
                                    </div>
                                </div>
                            ))}
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
