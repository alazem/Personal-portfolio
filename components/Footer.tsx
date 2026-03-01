'use client';

import { personal } from '@/data/personal';
import { Github, Linkedin, Mail, Heart } from 'lucide-react';

export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="relative border-t border-slate-200 dark:border-dark-border bg-white dark:bg-dark-bg">
            <div className="max-w-5xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                    © {year} {personal.name}. Made with{' '}
                    <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> in Addis Ababa
                </p>

                <div className="flex items-center gap-3">
                    <a
                        href={personal.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub"
                        className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-500 dark:text-slate-400 hover:text-primary-500 dark:hover:text-primary-400 hover:bg-slate-100 dark:hover:bg-dark-card transition-all"
                    >
                        <Github className="w-4 h-4" />
                    </a>
                    <a
                        href={personal.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                        className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-500 dark:text-slate-400 hover:text-primary-500 dark:hover:text-primary-400 hover:bg-slate-100 dark:hover:bg-dark-card transition-all"
                    >
                        <Linkedin className="w-4 h-4" />
                    </a>
                    <a
                        href={`mailto:${personal.email}`}
                        aria-label="Email"
                        className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-500 dark:text-slate-400 hover:text-primary-500 dark:hover:text-primary-400 hover:bg-slate-100 dark:hover:bg-dark-card transition-all"
                    >
                        <Mail className="w-4 h-4" />
                    </a>
                </div>
            </div>
        </footer>
    );
}
