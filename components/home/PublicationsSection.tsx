'use client';

import React from 'react';
import Link from 'next/link';
import { FileText, Download } from 'lucide-react';

const PublicationsSection = () => {
    const publications = [
        {
            title: 'OECD Economic Outlook',
            volume: 'Volume 2024 Issue 2',
            description: 'Comprehensive analysis of economic trends and prospects for OECD countries and major non-member economies.',
            cover: 'bg-gradient-to-br from-blue-600 to-blue-800',
            href: '/publications/economic-outlook',
        },
        {
            title: 'Education at a Glance',
            volume: '2024 Edition',
            description: 'The authoritative source for information on the state of education around the world.',
            cover: 'bg-gradient-to-br from-green-600 to-green-800',
            href: '/publications/education-glance',
        },
        {
            title: 'Employment Outlook',
            volume: '2024',
            description: 'Annual assessment of key labour market developments and prospects in OECD countries.',
            cover: 'bg-gradient-to-br from-purple-600 to-purple-800',
            href: '/publications/employment-outlook',
        },
        {
            title: 'OECD Health Statistics',
            volume: '2024',
            description: 'Comprehensive source of comparable statistics on health and health systems across OECD countries.',
            cover: 'bg-gradient-to-br from-red-600 to-red-800',
            href: '/publications/health-statistics',
        },
    ];

    return (
        <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
            <div className="container-publicpolicy">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        Featured Publications
                    </h2>
                    <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                        Access our latest research, analysis, and policy recommendations
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {publications.map((pub, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 group"
                        >
                            {/* Cover */}
                            <div className={`${pub.cover} h-64 flex items-center justify-center p-6 relative overflow-hidden`}>
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
                                <FileText className="text-white/90 relative z-10" size={80} />
                            </div>

                            {/* Content */}
                            <div className="p-6">
                                <div className="text-xs font-semibold text-publicpolicy-blue mb-2 uppercase tracking-wide">
                                    {pub.volume}
                                </div>
                                <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-publicpolicy-blue transition-colors">
                                    {pub.title}
                                </h3>
                                <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                                    {pub.description}
                                </p>
                                <div className="flex gap-2">
                                    <Link
                                        href={pub.href}
                                        className="flex-1 inline-flex items-center justify-center gap-2 bg-publicpolicy-blue text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-publicpolicy-light-blue transition-colors"
                                    >
                                        Read more
                                    </Link>
                                    <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors">
                                        <Download size={16} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <Link
                        href="/publications"
                        className="inline-flex items-center gap-2 bg-white text-publicpolicy-blue px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors shadow-md border-2 border-publicpolicy-blue"
                    >
                        Browse all publications
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default PublicationsSection;
