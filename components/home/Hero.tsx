'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const Hero = () => {
    const { t } = useLanguage();

    return (
        <section className="relative bg-gradient-to-r from-publicpolicy-dark-blue to-publicpolicy-blue text-white">
            <div className="container-publicpolicy py-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Hero Content */}
                    <div className="space-y-6">
                        <div className="inline-block bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium">
                            {t('hero.featured')}
                        </div>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                            {t('hero.title')}
                        </h1>
                        <p className="text-lg md:text-xl text-gray-200 leading-relaxed">
                            {t('hero.description')}
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link
                                href="/publications/economic-outlook"
                                className="inline-flex items-center gap-2 bg-white text-publicpolicy-blue px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-200 shadow-lg hover:shadow-xl"
                            >
                                {t('hero.read_report')}
                                <ArrowRight size={20} />
                            </Link>
                            <Link
                                href="/data/economic-indicators"
                                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/20 transition-all duration-200 border border-white/20"
                            >
                                {t('hero.explore_data')}
                            </Link>
                        </div>
                    </div>

                    {/* Hero Image/Stats */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20">
                            <div className="text-4xl font-bold mb-2">38</div>
                            <div className="text-gray-200">{t('hero.stat.members')}</div>
                        </div>
                        <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20">
                            <div className="text-4xl font-bold mb-2">2,500+</div>
                            <div className="text-gray-200">{t('hero.stat.publications')}</div>
                        </div>
                        <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20">
                            <div className="text-4xl font-bold mb-2">250+</div>
                            <div className="text-gray-200">{t('hero.stat.indicators')}</div>
                        </div>
                        <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20">
                            <div className="text-4xl font-bold mb-2">60+</div>
                            <div className="text-gray-200">{t('hero.stat.years')}</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
