'use client';

import React from 'react';
import Link from 'next/link';
import { TrendingUp, Users, Globe2, BookOpen, BarChart3, Briefcase } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const TopicsSection = () => {
    const { t } = useLanguage();

    const topics = [
        {
            icon: TrendingUp,
            title: 'Economy',
            description: 'Economic growth, inflation, and monetary policy analysis',
            href: '/topics/economy',
            color: 'bg-blue-500',
        },
        {
            icon: Users,
            title: 'Employment',
            description: 'Labour markets, skills, and workforce development',
            href: '/topics/employment',
            color: 'bg-green-500',
        },
        {
            icon: Globe2,
            title: 'Environment',
            description: 'Climate change, sustainability, and green growth',
            href: '/topics/environment',
            color: 'bg-emerald-500',
        },
        {
            icon: BookOpen,
            title: 'Education',
            description: 'Education systems, skills, and lifelong learning',
            href: '/topics/education',
            color: 'bg-purple-500',
        },
        {
            icon: BarChart3,
            title: 'Trade',
            description: 'International trade, investment, and global value chains',
            href: '/topics/trade',
            color: 'bg-orange-500',
        },
        {
            icon: Briefcase,
            title: 'Governance',
            description: 'Public governance, regulatory policy, and integrity',
            href: '/topics/governance',
            color: 'bg-red-500',
        },
    ];

    return (
        <section className="py-16 bg-white">
            <div className="container-publicpolicy">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        {t('topics.title')}
                    </h2>
                    <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                        {t('topics.subtitle')}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {topics.map((topic, index) => {
                        const Icon = topic.icon;
                        return (
                            <Link
                                key={index}
                                href={topic.href}
                                className="group bg-white rounded-xl p-6 shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-publicpolicy-blue"
                            >
                                <div className={`${topic.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                                    <Icon className="text-white" size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-publicpolicy-blue transition-colors">
                                    {topic.title}
                                </h3>
                                <p className="text-gray-600 text-sm leading-relaxed">
                                    {topic.description}
                                </p>
                            </Link>
                        );
                    })}
                </div>

                <div className="text-center mt-12">
                    <Link
                        href="/topics"
                        className="inline-flex items-center gap-2 bg-publicpolicy-blue text-white px-8 py-3 rounded-lg font-semibold hover:bg-publicpolicy-light-blue transition-colors shadow-lg hover:shadow-xl"
                    >
                        {t('topics.view_all')}
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default TopicsSection;
