import type { Metadata } from 'next';
import '@/styles/globals.css';
import '@/styles/components.css';
import Providers from '@/components/Providers';

export const metadata: Metadata = {
    title: 'AI Legal Sentinel | Contract Risk Analyzer for India',
    description: 'Privacy-first AI contract analyzer that detects predatory clauses under Indian Law and explains risks in simple terms for freelancers and startups.',
    keywords: ['contract analyzer', 'Indian law', 'legal tech', 'freelancer protection', 'contract risk'],
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <head>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
                    rel="stylesheet"
                />
            </head>
            <body>
                <Providers>
                    {children}
                </Providers>
            </body>
        </html>
    );
}
