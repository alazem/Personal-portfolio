import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';

export const metadata: Metadata = {
    title: 'Alazar Zemene — Full-Stack Developer',
    description:
        'Portfolio of Alazar Zemene, a Full-Stack Developer and Software Engineering student at AASTU specializing in backend architecture, API design, and scalable systems.',
    keywords: [
        'Alazar Zemene',
        'Full-Stack Developer',
        'Software Engineer',
        'Next.js',
        'Django',
        'Flutter',
        'Ethiopia',
        'AASTU',
    ],
    authors: [{ name: 'Alazar Zemene' }],
    creator: 'Alazar Zemene',
    metadataBase: new URL('https://alazar.dev'),
    openGraph: {
        type: 'website',
        locale: 'en_US',
        url: 'https://alazar.dev',
        title: 'Alazar Zemene — Full-Stack Developer',
        description:
            'Full-stack developer with strong backend expertise and hands-on experience building scalable web and mobile applications.',
        siteName: 'Alazar Zemene Portfolio',
        images: [
            {
                url: '/og-image.png',
                width: 1200,
                height: 630,
                alt: 'Alazar Zemene — Full-Stack Developer',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Alazar Zemene — Full-Stack Developer',
        description: 'Full-stack developer based in Addis Ababa, Ethiopia.',
    },
    robots: {
        index: true,
        follow: true,
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body>
                <ThemeProvider>{children}</ThemeProvider>
            </body>
        </html>
    );
}
