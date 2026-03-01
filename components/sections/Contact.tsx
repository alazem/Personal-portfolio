'use client';

import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';
import { personal } from '@/data/personal';
import { Mail, Phone, MapPin, Linkedin, Github, Send, CheckCircle2, AlertCircle } from 'lucide-react';

const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: (i = 0) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
    }),
};

type StatusType = 'idle' | 'loading' | 'success' | 'error';

export default function Contact() {
    const [form, setForm] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState<StatusType>('idle');

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setStatus('loading');

        // EmailJS integration — populate with your actual IDs to enable
        try {
            const emailjs = (await import('@emailjs/browser')).default;
            await emailjs.send(
                process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || 'YOUR_SERVICE_ID',
                process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || 'YOUR_TEMPLATE_ID',
                {
                    from_name: form.name,
                    from_email: form.email,
                    message: form.message,
                    to_email: personal.email,
                },
                process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || 'YOUR_PUBLIC_KEY'
            );
            setStatus('success');
            setForm({ name: '', email: '', message: '' });
        } catch {
            setStatus('error');
        }

        setTimeout(() => setStatus('idle'), 5000);
    };

    const contactInfo = [
        { icon: Mail, label: 'Email', value: personal.email, href: `mailto:${personal.email}` },
        { icon: Phone, label: 'Phone', value: personal.phone, href: `tel:${personal.phone.replace(/\s/g, '')}` },
        { icon: MapPin, label: 'Location', value: personal.location_display, href: undefined },
        { icon: Linkedin, label: 'LinkedIn', value: 'alazar-zemene', href: personal.linkedin },
        { icon: Github, label: 'GitHub', value: 'alazem', href: personal.github },
    ];

    return (
        <section id="contact" className="relative bg-slate-50 dark:bg-dark-surface/50">
            <div className="section-container">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-80px' }}
                >
                    <motion.h2 variants={fadeUp} className="section-heading">
                        Get In Touch
                    </motion.h2>
                    <motion.div variants={fadeUp} custom={1} className="section-subline" />

                    <div className="grid md:grid-cols-5 gap-12">
                        {/* Contact info */}
                        <motion.div variants={fadeUp} custom={2} className="md:col-span-2 space-y-4">
                            <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm">
                                Have a project in mind or want to collaborate? Feel free to reach out — I&apos;m always open to discussing new opportunities.
                            </p>

                            <div className="space-y-3 pt-2">
                                {contactInfo.map(({ icon: Icon, label, value, href }) => (
                                    <div key={label} className="flex items-center gap-3 group">
                                        <div className="w-9 h-9 rounded-lg bg-primary-500/10 flex items-center justify-center flex-shrink-0">
                                            <Icon className="w-4 h-4 text-primary-500" />
                                        </div>
                                        <div className="min-w-0">
                                            <p className="text-xs text-slate-400 dark:text-slate-500">{label}</p>
                                            {href ? (
                                                <a
                                                    href={href}
                                                    target={href.startsWith('http') ? '_blank' : undefined}
                                                    rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                                                    className="text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-primary-500 dark:hover:text-primary-400 transition-colors truncate block"
                                                >
                                                    {value}
                                                </a>
                                            ) : (
                                                <p className="text-sm font-medium text-slate-700 dark:text-slate-300 truncate">
                                                    {value}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Contact form */}
                        <motion.div variants={fadeUp} custom={3} className="md:col-span-3">
                            <form onSubmit={handleSubmit} className="glass-card p-6 md:p-8 space-y-5">
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <label htmlFor="name" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                            Name
                                        </label>
                                        <input
                                            id="name"
                                            type="text"
                                            required
                                            value={form.name}
                                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                                            placeholder="John Doe"
                                            className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-dark-surface border border-slate-200 dark:border-dark-border text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-600 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/40 focus:border-primary-500/60 transition-all"
                                        />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label htmlFor="email" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                            Email
                                        </label>
                                        <input
                                            id="email"
                                            type="email"
                                            required
                                            value={form.email}
                                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                                            placeholder="john@example.com"
                                            className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-dark-surface border border-slate-200 dark:border-dark-border text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-600 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/40 focus:border-primary-500/60 transition-all"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-1.5">
                                    <label htmlFor="message" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                        Message
                                    </label>
                                    <textarea
                                        id="message"
                                        required
                                        rows={5}
                                        value={form.message}
                                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                                        placeholder="Tell me about your project..."
                                        className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-dark-surface border border-slate-200 dark:border-dark-border text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-600 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/40 focus:border-primary-500/60 transition-all resize-none"
                                    />
                                </div>

                                {/* Status messages */}
                                {status === 'success' && (
                                    <div className="flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800/50 rounded-xl px-4 py-3">
                                        <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                                        Message sent! I&apos;ll get back to you soon.
                                    </div>
                                )}
                                {status === 'error' && (
                                    <div className="flex items-center gap-2 text-sm text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-900/20 border border-rose-200 dark:border-rose-800/50 rounded-xl px-4 py-3">
                                        <AlertCircle className="w-4 h-4 flex-shrink-0" />
                                        Something went wrong. Please email me directly.
                                    </div>
                                )}

                                <button
                                    type="submit"
                                    disabled={status === 'loading'}
                                    className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                                >
                                    {status === 'loading' ? (
                                        <>
                                            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                            Sending...
                                        </>
                                    ) : (
                                        <>
                                            <Send className="w-4 h-4" />
                                            Send Message
                                        </>
                                    )}
                                </button>
                            </form>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
