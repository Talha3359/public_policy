'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, FileText, Calendar } from 'lucide-react';

export default function DynamicPage() {
    const params = useParams();
    const slug = params.slug as string[];

    // Format the page title from the slug
    const formatTitle = (slugArray: string[]) => {
        if (!slugArray) return 'Page';
        return slugArray
            .map(word => word.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '))
            .join(' - ');
    };

    const pageTitle = formatTitle(slug);
    const breadcrumbs = slug ? ['Home', ...slug.map(s => s.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '))] : ['Home'];

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Breadcrumbs */}
            <div className="bg-white border-b">
                <div className="container-oecd py-4">
                    <nav className="flex items-center gap-2 text-sm">
                        {breadcrumbs.map((crumb, index) => (
                            <React.Fragment key={index}>
                                {index > 0 && <span className="text-gray-400">/</span>}
                                <Link
                                    href={index === 0 ? '/' : `/${slug.slice(0, index).join('/')}`}
                                    className={index === breadcrumbs.length - 1 ? 'text-gray-900 font-semibold' : 'text-oecd-blue hover:underline'}
                                >
                                    {crumb}
                                </Link>
                            </React.Fragment>
                        ))}
                    </nav>
                </div>
            </div>

            {/* Page Header */}
            <div className="bg-gradient-to-r from-oecd-dark-blue to-oecd-blue text-white py-16">
                <div className="container-oecd">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 transition-colors"
                    >
                        <ArrowLeft size={20} />
                        Back to home
                    </Link>
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">{pageTitle}</h1>
                    <p className="text-xl text-gray-200 max-w-3xl">
                        Explore OECD's work on {pageTitle.toLowerCase()}
                    </p>
                </div>
            </div>

            {/* Page Content */}
            <div className="container-oecd py-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-xl shadow-md p-8 mb-8">
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">Overview</h2>
                            <p className="text-gray-700 leading-relaxed mb-6">
                                The OECD provides comprehensive analysis, data, and policy recommendations on {pageTitle.toLowerCase()}.
                                Our work helps governments design better policies for better lives by providing evidence-based insights
                                and fostering international cooperation.
                            </p>
                            <p className="text-gray-700 leading-relaxed mb-6">
                                Through our research and analysis, we examine key challenges and opportunities, identify best practices,
                                and develop policy solutions that can be adapted to different national contexts. Our work is informed by
                                data from across our member countries and partner economies.
                            </p>
                        </div>

                        {/* Key Publications */}
                        <div className="bg-white rounded-xl shadow-md p-8 mb-8">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">Key Publications</h2>
                            <div className="space-y-4">
                                {[1, 2, 3].map((i) => (
                                    <div key={i} className="flex gap-4 p-4 border border-gray-200 rounded-lg hover:border-oecd-blue transition-colors">
                                        <div className="flex-shrink-0">
                                            <div className="w-12 h-16 bg-gradient-to-br from-oecd-blue to-oecd-light-blue rounded flex items-center justify-center">
                                                <FileText className="text-white" size={24} />
                                            </div>
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="font-bold text-gray-900 mb-1">
                                                {pageTitle} Report {2024 - i + 1}
                                            </h3>
                                            <p className="text-sm text-gray-600 mb-2">
                                                Comprehensive analysis and policy recommendations
                                            </p>
                                            <Link href="#" className="text-sm text-oecd-blue hover:underline font-semibold">
                                                Read more →
                                            </Link>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Latest News */}
                        <div className="bg-white rounded-xl shadow-md p-8">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">Latest News</h2>
                            <div className="space-y-4">
                                {[1, 2, 3].map((i) => (
                                    <div key={i} className="pb-4 border-b border-gray-200 last:border-0">
                                        <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                                            <Calendar size={14} />
                                            <span>{new Date(Date.now() - i * 86400000).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                                        </div>
                                        <h3 className="font-bold text-gray-900 mb-2 hover:text-oecd-blue transition-colors cursor-pointer">
                                            New developments in {pageTitle.toLowerCase()}
                                        </h3>
                                        <p className="text-sm text-gray-600">
                                            Latest updates and analysis on key trends and policy developments.
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="lg:col-span-1">
                        {/* Quick Links */}
                        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
                            <h3 className="font-bold text-gray-900 mb-4">Quick Links</h3>
                            <ul className="space-y-3">
                                <li>
                                    <Link href="/data" className="text-oecd-blue hover:underline text-sm">
                                        Browse data & indicators
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/publications" className="text-oecd-blue hover:underline text-sm">
                                        View all publications
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/events" className="text-oecd-blue hover:underline text-sm">
                                        Upcoming events
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/about/contact" className="text-oecd-blue hover:underline text-sm">
                                        Contact us
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        {/* Related Topics */}
                        <div className="bg-gradient-to-br from-oecd-blue to-oecd-light-blue text-white rounded-xl p-6">
                            <h3 className="font-bold mb-4">Related Topics</h3>
                            <ul className="space-y-2">
                                <li>
                                    <Link href="/topics/economy" className="text-white/90 hover:text-white text-sm hover:underline">
                                        Economy
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/topics/employment" className="text-white/90 hover:text-white text-sm hover:underline">
                                        Employment
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/topics/education" className="text-white/90 hover:text-white text-sm hover:underline">
                                        Education
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/topics/environment" className="text-white/90 hover:text-white text-sm hover:underline">
                                        Environment
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
