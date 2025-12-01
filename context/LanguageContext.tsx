'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = {
    code: string;
    name: string;
    nativeName: string;
};

export const languages: Language[] = [
    { code: 'en', name: 'English', nativeName: 'English' },
    { code: 'fr', name: 'French', nativeName: 'Français' },
    { code: 'es', name: 'Spanish', nativeName: 'Español' },
    { code: 'de', name: 'German', nativeName: 'Deutsch' },
    { code: 'it', name: 'Italian', nativeName: 'Italiano' },
    { code: 'pt', name: 'Portuguese', nativeName: 'Português' },
    { code: 'nl', name: 'Dutch', nativeName: 'Nederlands' },
    { code: 'ja', name: 'Japanese', nativeName: '日本語' },
    { code: 'zh', name: 'Chinese', nativeName: '中文' },
    { code: 'ko', name: 'Korean', nativeName: '한국어' },
    { code: 'ru', name: 'Russian', nativeName: 'Русский' },
    { code: 'ar', name: 'Arabic', nativeName: 'العربية' },
    { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी' },
    { code: 'tr', name: 'Turkish', nativeName: 'Türkçe' },
    { code: 'pl', name: 'Polish', nativeName: 'Polski' },
    { code: 'sv', name: 'Swedish', nativeName: 'Svenska' },
    { code: 'da', name: 'Danish', nativeName: 'Dansk' },
    { code: 'fi', name: 'Finnish', nativeName: 'Suomi' },
    { code: 'no', name: 'Norwegian', nativeName: 'Norsk' },
    { code: 'el', name: 'Greek', nativeName: 'Ελληνικά' },
];

type LanguageContextType = {
    currentLanguage: Language;
    setLanguage: (code: string) => void;
    t: (key: string) => string;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Simple dictionary for demonstration
const translations: Record<string, Record<string, string>> = {
    en: {
        'nav.topics': 'Topics',
        'nav.countries': 'Countries & regions',
        'nav.publications': 'Publications',
        'nav.data': 'Data',
        'nav.news': 'News & events',
        'nav.about': 'About',
        'hero.featured': 'Featured Report',
        'hero.title': 'OECD Economic Outlook',
        'hero.description': 'The OECD Economic Outlook analyses the current economic situation and examines the economic policies required to foster high and sustainable economic growth in member countries.',
        'hero.read_report': 'Read the report',
        'hero.explore_data': 'Explore data',
        'hero.stat.members': 'Member Countries',
        'hero.stat.publications': 'Publications per year',
        'hero.stat.indicators': 'Indicators',
        'hero.stat.years': 'Years of expertise',
        'topics.title': 'Explore Our Topics',
        'topics.subtitle': 'The OECD works on a wide range of policy areas to help governments design better policies for better lives',
        'topics.view_all': 'View all topics',
    },
    fr: {
        'nav.topics': 'Thèmes',
        'nav.countries': 'Pays & régions',
        'nav.publications': 'Publications',
        'nav.data': 'Données',
        'nav.news': 'Actualités & événements',
        'nav.about': 'À propos',
        'hero.featured': 'Rapport en vedette',
        'hero.title': 'Perspectives économiques de l\'OCDE',
        'hero.description': 'Les Perspectives économiques de l\'OCDE analysent la situation économique actuelle et examinent les politiques économiques requises pour favoriser une croissance économique forte et durable dans les pays membres.',
        'hero.read_report': 'Lire le rapport',
        'hero.explore_data': 'Explorer les données',
        'hero.stat.members': 'Pays membres',
        'hero.stat.publications': 'Publications par an',
        'hero.stat.indicators': 'Indicateurs',
        'hero.stat.years': 'Années d\'expertise',
        'topics.title': 'Explorez nos thèmes',
        'topics.subtitle': 'L\'OCDE travaille sur un large éventail de domaines politiques pour aider les gouvernements à concevoir de meilleures politiques pour une vie meilleure',
        'topics.view_all': 'Voir tous les thèmes',
    },
    es: {
        'nav.topics': 'Temas',
        'nav.countries': 'Países y regiones',
        'nav.publications': 'Publicaciones',
        'nav.data': 'Datos',
        'nav.news': 'Noticias y eventos',
        'nav.about': 'Acerca de',
        'hero.featured': 'Informe destacado',
        'hero.title': 'Perspectivas Económicas de la OCDE',
        'hero.description': 'Las Perspectivas Económicas de la OCDE analizan la situación económica actual y examinan las políticas económicas necesarias para fomentar un crecimiento económico alto y sostenible en los países miembros.',
        'hero.read_report': 'Leer el informe',
        'hero.explore_data': 'Explorar datos',
        'hero.stat.members': 'Países miembros',
        'hero.stat.publications': 'Publicaciones al año',
        'hero.stat.indicators': 'Indicadores',
        'hero.stat.years': 'Años de experiencia',
        'topics.title': 'Explore nuestros temas',
        'topics.subtitle': 'La OCDE trabaja en una amplia gama de áreas de políticas para ayudar a los gobiernos a diseñar mejores políticas para una vida mejor',
        'topics.view_all': 'Ver todos los temas',
    },
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
    const [currentLanguage, setCurrentLanguage] = useState<Language>(languages[0]);

    const setLanguage = (code: string) => {
        const lang = languages.find((l) => l.code === code);
        if (lang) {
            setCurrentLanguage(lang);
            // Persist to localStorage or cookie if needed
            localStorage.setItem('oecd-language', code);

            // Trigger Google Translate
            triggerGoogleTranslate(code);
        }
    };

    const triggerGoogleTranslate = (langCode: string) => {
        // Wait for Google Translate to be ready
        const checkGoogleTranslate = setInterval(() => {
            const selectElement = document.querySelector('.goog-te-combo') as HTMLSelectElement;
            if (selectElement) {
                clearInterval(checkGoogleTranslate);

                // Map language codes (Google Translate uses zh-CN for Chinese)
                let googleLangCode = langCode;
                if (langCode === 'zh') googleLangCode = 'zh-CN';
                if (langCode === 'no') googleLangCode = 'no';

                // Set the value and trigger change
                if (selectElement.value !== googleLangCode) {
                    selectElement.value = googleLangCode;
                    selectElement.dispatchEvent(new Event('change'));
                }
            }
        }, 100);

        // Clear interval after 5 seconds if Google Translate doesn't load
        setTimeout(() => clearInterval(checkGoogleTranslate), 5000);
    };

    useEffect(() => {
        const savedLang = localStorage.getItem('oecd-language');
        if (savedLang) {
            setLanguage(savedLang);
        }
    }, []);

    const t = (key: string) => {
        const langCode = currentLanguage.code;
        // Use selected language or fallback to English
        return translations[langCode]?.[key] || translations['en']?.[key] || key;
    };

    return (
        <LanguageContext.Provider value={{ currentLanguage, setLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
}
