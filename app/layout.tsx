import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { LanguageProvider } from '@/context/LanguageContext';
import { AuthProvider } from '@/context/AuthContext';
import GoogleTranslate from '@/components/GoogleTranslate';

export const metadata: Metadata = {
    title: 'OECD - Better policies for better lives',
    description: 'The Organisation for Economic Co-operation and Development (OECD) is an international organisation that works to build better policies for better lives.',
    keywords: 'OECD, economy, education, employment, environment, governance, health, policy',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body>
                <AuthProvider>
                    <LanguageProvider>
                        <GoogleTranslate />
                        <Header />
                        <main className="min-h-screen">
                            {children}
                        </main>
                        <Footer />
                    </LanguageProvider>
                </AuthProvider>
            </body>
        </html>
    );
}
