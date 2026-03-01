'use client';

import { motion } from 'framer-motion';
import { projects } from '@/data/projects';
import { ExternalLink, Github, CheckCircle2, ArrowUpRight } from 'lucide-react';

const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: (i = 0) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] },
    }),
};

export default function Projects() {
    return (
        <section id="projects" className="relative bg-slate-50 dark:bg-dark-surface/50">
            <div className="section-container">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-80px' }}
                >
                    <motion.h2 variants={fadeUp} className="section-heading">
                        Projects
                    </motion.h2>
                    <motion.div variants={fadeUp} custom={1} className="section-subline" />

                    <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                        {projects.map((project, idx) => (
                            <motion.div
                                key={project.title}
                                variants={fadeUp}
                                custom={idx + 2}
                                className="group"
                            >
                                <div className="glass-card p-6 h-full flex flex-col gap-5 hover:border-primary-500/40 hover:shadow-lg hover:shadow-primary-500/5 transition-all duration-300 hover:-translate-y-1">
                                    {/* Header */}
                                    <div className="flex items-start justify-between gap-3">
                                        <div>
                                            <h3 className="font-bold text-slate-900 dark:text-white text-base leading-snug">
                                                {project.title}
                                            </h3>
                                            <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                                                {project.description}
                                            </p>
                                        </div>
                                        <ArrowUpRight className="w-4 h-4 text-slate-400 dark:text-slate-600 group-hover:text-primary-500 transition-colors flex-shrink-0 mt-0.5" />
                                    </div>

                                    {/* Bullets */}
                                    <ul className="space-y-2 flex-1">
                                        {project.bullets.map((b, i) => (
                                            <li key={i} className="flex items-start gap-2.5">
                                                <CheckCircle2 className="w-3.5 h-3.5 text-primary-500 mt-0.5 flex-shrink-0" />
                                                <span className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                                                    {b}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>

                                    {/* Footer */}
                                    <div className="flex flex-col gap-3 pt-2 border-t border-slate-100 dark:border-dark-border">
                                        {/* Tech */}
                                        <div className="flex flex-wrap gap-1.5">
                                            {project.tech.map((t) => (
                                                <span
                                                    key={t}
                                                    className="text-xs font-mono font-medium px-2 py-0.5 rounded bg-slate-100 dark:bg-dark-surface text-slate-600 dark:text-slate-400"
                                                >
                                                    {t}
                                                </span>
                                            ))}
                                        </div>

                                        {/* Links */}
                                        <div className="flex gap-3">
                                            {project.live && (
                                                <a
                                                    href={project.live}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex items-center gap-1.5 text-xs font-semibold text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors"
                                                >
                                                    <ExternalLink className="w-3.5 h-3.5" />
                                                    Live Demo
                                                </a>
                                            )}
                                            {project.github && (
                                                <a
                                                    href={project.github}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                                                >
                                                    <Github className="w-3.5 h-3.5" />
                                                    Source Code
                                                </a>
                                            )}
                                        </div>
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
