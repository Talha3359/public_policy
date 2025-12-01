'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Search, Globe, ChevronDown, Check, User, LogOut } from 'lucide-react';
import { useLanguage, languages } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';

const Header = () => {
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
    const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
    const { currentLanguage, setLanguage, t } = useLanguage();
    const { user, logout } = useAuth();

    const navigationItems = [
        {
            title: t('nav.topics'),
            id: 'topics',
            items: [
                { name: 'Agriculture', href: '/topics/agriculture' },
                { name: 'Competition', href: '/topics/competition' },
                { name: 'Development', href: '/topics/development' },
                { name: 'Digital', href: '/topics/digital' },
                { name: 'Economy', href: '/topics/economy' },
                { name: 'Education', href: '/topics/education' },
                { name: 'Employment', href: '/topics/employment' },
                { name: 'Environment', href: '/topics/environment' },
                { name: 'Finance', href: '/topics/finance' },
                { name: 'Governance', href: '/topics/governance' },
                { name: 'Health', href: '/topics/health' },
                { name: 'Industry', href: '/topics/industry' },
                { name: 'Innovation', href: '/topics/innovation' },
                { name: 'Social', href: '/topics/social' },
                { name: 'Tax', href: '/topics/tax' },
                { name: 'Trade', href: '/topics/trade' },
            ],
        },
        {
            title: t('nav.countries'),
            id: 'countries',
            items: [
                { name: 'Member countries', href: '/countries/members' },
                { name: 'Accession countries', href: '/countries/accession' },
                { name: 'Partner countries', href: '/countries/partners' },
                { name: 'Africa', href: '/countries/africa' },
                { name: 'Asia', href: '/countries/asia' },
                { name: 'Europe', href: '/countries/europe' },
                { name: 'Latin America', href: '/countries/latin-america' },
                { name: 'Middle East', href: '/countries/middle-east' },
            ],
        },
        {
            title: t('nav.publications'),
            id: 'publications',
            items: [
                { name: 'Browse all publications', href: '/publications/all' },
                { name: 'Economic Outlook', href: '/publications/economic-outlook' },
                { name: 'Employment Outlook', href: '/publications/employment-outlook' },
                { name: 'OECD Factbook', href: '/publications/factbook' },
                { name: 'Policy Papers', href: '/publications/policy-papers' },
                { name: 'Working Papers', href: '/publications/working-papers' },
            ],
        },
        {
            title: t('nav.data'),
            id: 'data',
            items: [
                { name: 'Browse all data', href: '/data/all' },
                { name: 'Economic indicators', href: '/data/economic-indicators' },
                { name: 'Education statistics', href: '/data/education' },
                { name: 'Employment statistics', href: '/data/employment' },
                { name: 'Environment statistics', href: '/data/environment' },
                { name: 'Health statistics', href: '/data/health' },
                { name: 'Social statistics', href: '/data/social' },
            ],
        },
        {
            title: t('nav.news'),
            id: 'news',
            items: [
                { name: 'Latest news', href: '/news/latest' },
                { name: 'Press releases', href: '/news/press-releases' },
                { name: 'Speeches', href: '/news/speeches' },
                { name: 'Events calendar', href: '/events/calendar' },
                { name: 'Ministerial meetings', href: '/events/ministerial' },
                { name: 'Webinars', href: '/events/webinars' },
            ],
        },
        {
            title: t('nav.about'),
            id: 'about',
            items: [
                { name: 'Who we are', href: '/about/who-we-are' },
                { name: 'What we do', href: '/about/what-we-do' },
                { name: 'Secretary-General', href: '/about/secretary-general' },
                { name: 'Organisation chart', href: '/about/organisation-chart' },
                { name: 'Careers', href: '/about/careers' },
                { name: 'Contact us', href: '/about/contact' },
            ],
        },
    ];

    return (
        <header className="w-full relative z-50">
            {/* Top Bar */}
            <div className="bg-gray-100 border-b border-gray-200">
                <div className="container-oecd">
                    <div className="flex justify-end items-center h-10 text-sm">
                        <div className="flex items-center gap-6">
                            <Link href="/contact" className="text-gray-700 hover:text-oecd-blue transition-colors">
                                Contact
                            </Link>
                            <Link href="/careers" className="text-gray-700 hover:text-oecd-blue transition-colors">
                                Careers
                            </Link>
                            <Link href="/pricing" className="text-gray-700 hover:text-oecd-blue transition-colors font-medium">
                                Pricing
                            </Link>
                            <Link href="/admin/login" className="text-gray-700 hover:text-oecd-blue transition-colors font-medium">
                                Admin Panel
                            </Link>

                            {/* Auth Section */}
                            {user ? (
                                <div className="relative">
                                    <button
                                        type="button"
                                        className="flex items-center gap-1 text-gray-700 hover:text-oecd-blue transition-colors"
                                        onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                                        onBlur={() => setTimeout(() => setIsUserMenuOpen(false), 200)}
                                    >
                                        <User size={16} />
                                        <span>{user.name}</span>
                                        <ChevronDown size={14} />
                                    </button>

                                    {isUserMenuOpen && (
                                        <div className="absolute top-full right-0 mt-1 w-48 bg-white shadow-xl rounded-lg border border-gray-100 z-50">
                                            <div className="p-2">
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        logout();
                                                        setIsUserMenuOpen(false);
                                                    }}
                                                    className="flex items-center gap-2 w-full px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
                                                >
                                                    <LogOut size={16} />
                                                    Log out
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <>
                                    <Link href="/login" className="text-gray-700 hover:text-oecd-blue transition-colors font-medium">
                                        Log in
                                    </Link>
                                    <Link href="/signup" className="bg-oecd-blue text-white px-4 py-1.5 rounded hover:bg-oecd-light-blue transition-colors font-medium">
                                        Sign up
                                    </Link>
                                </>
                            )}

                            {/* Language Switcher */}
                            <div className="relative">
                                <button
                                    type="button"
                                    className="flex items-center gap-1 text-gray-700 hover:text-oecd-blue transition-colors"
                                    onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                                    onBlur={() => setTimeout(() => setIsLangMenuOpen(false), 200)}
                                >
                                    <Globe size={16} />
                                    <span className="uppercase">{currentLanguage.code}</span>
                                    <ChevronDown size={14} />
                                </button>

                                {isLangMenuOpen && (
                                    <div className="absolute top-full right-0 mt-1 w-64 bg-white shadow-xl rounded-lg border border-gray-100 z-50 max-h-96 overflow-y-auto">
                                        <div className="p-2 grid grid-cols-1 gap-1">
                                            {languages.map((lang) => (
                                                <button
                                                    key={lang.code}
                                                    type="button"
                                                    onClick={() => {
                                                        setLanguage(lang.code);
                                                        setIsLangMenuOpen(false);
                                                    }}
                                                    className={`flex items-center justify-between px-3 py-2 text-sm rounded-md transition-colors ${currentLanguage.code === lang.code
                                                        ? 'bg-oecd-blue text-white'
                                                        : 'text-gray-700 hover:bg-gray-100'
                                                        }`}
                                                >
                                                    <div className="flex flex-col items-start">
                                                        <span className="font-medium">{lang.nativeName}</span>
                                                        <span className={`text-xs ${currentLanguage.code === lang.code ? 'text-blue-200' : 'text-gray-500'}`}>
                                                            {lang.name}
                                                        </span>
                                                    </div>
                                                    {currentLanguage.code === lang.code && <Check size={14} />}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Navigation */}
            <div className="bg-oecd-blue">
                <div className="container-oecd">
                    <div className="flex items-center justify-between h-20">
                        {/* Logo */}
                        <Link href="/" className="flex items-center">
                            <Image
                                src="/website-logo.png"
                                alt="OECD Logo"
                                width={180}
                                height={60}
                                className="h-14 w-auto"
                                priority
                            />
                        </Link>

                        {/* Navigation Menu */}
                        <nav className="hidden lg:flex items-center gap-1">
                            {navigationItems.map((item) => (
                                <div
                                    key={item.id}
                                    className="relative group"
                                    onMouseEnter={() => setActiveDropdown(item.id)}
                                    onMouseLeave={() => setActiveDropdown(null)}
                                    onClick={() => setActiveDropdown(activeDropdown === item.id ? null : item.id)}
                                >
                                    <button
                                        type="button"
                                        className="flex items-center gap-1 px-4 py-2 text-white hover:bg-oecd-light-blue transition-colors rounded"
                                    >
                                        <span className="text-sm font-medium">{item.title}</span>
                                        <ChevronDown size={16} />
                                    </button>

                                    {/* Dropdown Menu */}
                                    {activeDropdown === item.id && (
                                        <div className="absolute top-full left-0 w-64 bg-white border border-gray-200 shadow-2xl rounded-b-lg z-[100] py-2">
                                            {item.items.map((subItem) => (
                                                <Link
                                                    key={subItem.name}
                                                    href={subItem.href}
                                                    className="block px-6 py-3 text-sm font-medium text-gray-900 hover:bg-gray-50 hover:text-oecd-blue transition-colors"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        setActiveDropdown(null);
                                                    }}
                                                >
                                                    {subItem.name}
                                                </Link>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </nav>

                        {/* Search Icon */}
                        <button type="button" className="text-white hover:text-gray-200 transition-colors">
                            <Search size={22} />
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
