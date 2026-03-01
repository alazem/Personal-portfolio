'use client';

import { motion } from 'framer-motion';
import { MapPin, ChevronDown, Github, Linkedin, Mail } from 'lucide-react';
import { personal } from '@/data/personal';

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.12,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
    return (
        <section
            id="hero"
            className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg"
        >
            {/* Ambient glow blobs */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/10 dark:bg-primary-500/8 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent-500/10 dark:bg-accent-500/8 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-primary-500/5 to-transparent rounded-full" />
            </div>

            <div className="section-container relative z-10 flex flex-col items-center text-center">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="flex flex-col items-center gap-6"
                >
                    {/* Badge */}
                    <motion.div variants={itemVariants}>
                        <span className="inline-flex items-center gap-2 text-sm font-medium px-4 py-1.5 rounded-full border border-primary-500/30 bg-primary-500/5 text-primary-600 dark:text-primary-400">
                            <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" />
                            Available for opportunities
                        </span>
                    </motion.div>

                    {/* Name */}
                    <motion.h1
                        variants={itemVariants}
                        className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1]"
                    >
                        {personal.name.split(' ')[0]}{' '}
                        <span className="gradient-text">{personal.name.split(' ')[1]}</span>
                    </motion.h1>

                    {/* Title */}
                    <motion.p
                        variants={itemVariants}
                        className="text-lg md:text-xl font-medium text-primary-600 dark:text-primary-400 font-mono"
                    >
                        {personal.title}
                    </motion.p>

                    {/* Location */}
                    <motion.div
                        variants={itemVariants}
                        className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 text-sm"
                    >
                        <MapPin className="w-4 h-4" />
                        <span>{personal.location}</span>
                    </motion.div>

                    {/* Intro */}
                    <motion.p
                        variants={itemVariants}
                        className="max-w-2xl text-base md:text-lg text-slate-600 dark:text-slate-400 leading-relaxed"
                    >
                        {personal.intro}
                    </motion.p>

                    {/* CTA buttons */}
                    <motion.div variants={itemVariants} className="flex flex-wrap gap-4 justify-center">
                        <a href="#projects" className="btn-primary">
                            View Projects
                        </a>
                        <a href="#contact" className="btn-outline">
                            Contact Me
                        </a>
                    </motion.div>

                    {/* Social icons */}
                    <motion.div variants={itemVariants} className="flex items-center gap-4">
                        <a
                            href={personal.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="GitHub"
                            className="w-10 h-10 flex items-center justify-center rounded-xl border border-slate-200 dark:border-dark-border hover:border-primary-500/60 dark:hover:border-primary-500/60 text-slate-600 dark:text-slate-400 hover:text-primary-500 dark:hover:text-primary-400 transition-all hover:-translate-y-0.5"
                        >
                            <Github className="w-5 h-5" />
                        </a>
                        <a
                            href={personal.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="LinkedIn"
                            className="w-10 h-10 flex items-center justify-center rounded-xl border border-slate-200 dark:border-dark-border hover:border-primary-500/60 dark:hover:border-primary-500/60 text-slate-600 dark:text-slate-400 hover:text-primary-500 dark:hover:text-primary-400 transition-all hover:-translate-y-0.5"
                        >
                            <Linkedin className="w-5 h-5" />
                        </a>
                        <a
                            href={`mailto:${personal.email}`}
                            aria-label="Email"
                            className="w-10 h-10 flex items-center justify-center rounded-xl border border-slate-200 dark:border-dark-border hover:border-primary-500/60 dark:hover:border-primary-500/60 text-slate-600 dark:text-slate-400 hover:text-primary-500 dark:hover:text-primary-400 transition-all hover:-translate-y-0.5"
                        >
                            <Mail className="w-5 h-5" />
                        </a>
                    </motion.div>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 0.6 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-400 dark:text-slate-600"
            >
                <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
                <motion.div
                    animate={{ y: [0, 6, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
                >
                    <ChevronDown className="w-4 h-4" />
                </motion.div>
            </motion.div>
        </section>
    );
}
