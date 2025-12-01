'use client';

import React from 'react';
import Link from 'next/link';
import { Calendar, ArrowRight } from 'lucide-react';

const NewsSection = () => {
    const newsItems = [
        {
            category: 'Press Release',
            date: '28 November 2024',
            title: 'OECD calls for stronger international cooperation on tax transparency',
            excerpt: 'The OECD has released new guidelines to enhance tax transparency and combat tax evasion across member countries.',
            href: '/news/tax-transparency-2024',
        },
        {
            category: 'Report',
            date: '27 November 2024',
            title: 'Education at a Glance 2024: Key findings',
            excerpt: 'New data shows improvements in educational attainment across OECD countries, but challenges remain in equity and access.',
            href: '/news/education-glance-2024',
        },
        {
            category: 'Analysis',
            date: '26 November 2024',
            title: 'Digital transformation and productivity growth',
            excerpt: 'Latest analysis explores how digital technologies are reshaping productivity patterns in advanced economies.',
            href: '/news/digital-productivity-2024',
        },
        {
            category: 'Event',
            date: '25 November 2024',
            title: 'Ministerial Council Meeting 2024 highlights',
            excerpt: 'Ministers from OECD countries gathered to discuss global economic challenges and sustainable development goals.',
            href: '/news/mcm-2024-highlights',
        },
    ];

    const upcomingEvents = [
        {
            date: '5 December 2024',
            title: 'Global Forum on Tax Transparency',
            location: 'Paris, France',
            href: '/events/tax-forum-2024',
        },
        {
            date: '12 December 2024',
            title: 'Education Policy Forum',
            location: 'Virtual Event',
            href: '/events/education-forum-2024',
        },
        {
            date: '18 December 2024',
            title: 'Climate Action Summit',
            location: 'Berlin, Germany',
            href: '/events/climate-summit-2024',
        },
    ];

    return (
        <section className="py-16 bg-gray-50">
            <div className="container-publicpolicy">
                {/* Latest News */}
                <div className="mb-16">
                    <div className="flex justify-between items-center mb-8">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Latest News</h2>
                        <Link
                            href="/news/all"
                            className="inline-flex items-center gap-2 text-publicpolicy-blue hover:text-oecd-light-blue font-semibold transition-colors"
                        >
                            View all news
                            <ArrowRight size={20} />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {newsItems.map((item, index) => (
                            <Link
                                key={index}
                                href={item.href}
                                className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 group"
                            >
                                <div className="p-6">
                                    <div className="flex items-center gap-2 text-sm text-publicpolicy-blue font-semibold mb-3">
                                        <span className="bg-blue-50 px-3 py-1 rounded-full">{item.category}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                                        <Calendar size={14} />
                                        <span>{item.date}</span>
                                    </div>
                                    <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-publicpolicy-blue transition-colors line-clamp-2">
                                        {item.title}
                                    </h3>
                                    <p className="text-sm text-gray-600 line-clamp-3">{item.excerpt}</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Upcoming Events */}
                <div>
                    <div className="flex justify-between items-center mb-8">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Upcoming Events</h2>
                        <Link
                            href="/events/calendar"
                            className="inline-flex items-center gap-2 text-publicpolicy-blue hover:text-oecd-light-blue font-semibold transition-colors"
                        >
                            View calendar
                            <ArrowRight size={20} />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {upcomingEvents.map((event, index) => (
                            <Link
                                key={index}
                                href={event.href}
                                className="bg-white rounded-lg p-6 shadow-md hover:shadow-xl transition-shadow duration-300 border-l-4 border-publicpolicy-blue group"
                            >
                                <div className="text-sm font-semibold text-publicpolicy-blue mb-2">{event.date}</div>
                                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-publicpolicy-blue transition-colors">
                                    {event.title}
                                </h3>
                                <div className="text-sm text-gray-600">{event.location}</div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default NewsSection;
