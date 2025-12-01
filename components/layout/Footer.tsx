'use client';

import React from 'react';
import Link from 'next/link';
import { Twitter, Linkedin, Facebook, Youtube } from 'lucide-react';

const Footer = () => {
    const footerSections = [
        {
            title: 'Topics',
            links: [
                { name: 'Agriculture', href: '/topics/agriculture' },
                { name: 'Development', href: '/topics/development' },
                { name: 'Economy', href: '/topics/economy' },
                { name: 'Education', href: '/topics/education' },
                { name: 'Employment', href: '/topics/employment' },
                { name: 'Environment', href: '/topics/environment' },
                { name: 'Finance', href: '/topics/finance' },
                { name: 'Governance', href: '/topics/governance' },
                { name: 'Health', href: '/topics/health' },
                { name: 'Innovation', href: '/topics/innovation' },
            ],
        },
        {
            title: 'Countries',
            links: [
                { name: 'Member countries', href: '/countries/members' },
                { name: 'Accession countries', href: '/countries/accession' },
                { name: 'Partner countries', href: '/countries/partners' },
            ],
        },
        {
            title: 'Publications',
            links: [
                { name: 'Browse all', href: '/publications/all' },
                { name: 'Economic Outlook', href: '/publications/economic-outlook' },
                { name: 'Employment Outlook', href: '/publications/employment-outlook' },
                { name: 'OECD Factbook', href: '/publications/factbook' },
            ],
        },
        {
            title: 'About',
            links: [
                { name: 'Who we are', href: '/about/who-we-are' },
                { name: 'What we do', href: '/about/what-we-do' },
                { name: 'Secretary-General', href: '/about/secretary-general' },
                { name: 'Careers', href: '/about/careers' },
                { name: 'Contact us', href: '/about/contact' },
            ],
        },
    ];

    return (
        <footer className="bg-gray-900 text-white">
            {/* Main Footer Content */}
            <div className="container-publicpolicy py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
                    {/* OECD Logo and Description */}
                    <div className="lg:col-span-1">
                        <div className="text-2xl font-bold mb-4">OECD</div>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Better policies for better lives
                        </p>
                        <div className="flex gap-4 mt-6">
                            <a href="https://twitter.com/oecd" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                                <Twitter size={20} />
                            </a>
                            <a href="https://linkedin.com/company/oecd" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                                <Linkedin size={20} />
                            </a>
                            <a href="https://facebook.com/theoecd" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                                <Facebook size={20} />
                            </a>
                            <a href="https://youtube.com/oecd" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                                <Youtube size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Footer Links */}
                    {footerSections.map((section) => (
                        <div key={section.title}>
                            <h3 className="font-semibold text-white mb-4">{section.title}</h3>
                            <ul className="space-y-2">
                                {section.links.map((link) => (
                                    <li key={link.name}>
                                        <Link
                                            href={link.href}
                                            className="text-gray-400 hover:text-white text-sm transition-colors"
                                        >
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-gray-800">
                <div className="container-publicpolicy py-6">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
                        <div className="flex flex-wrap gap-6">
                            <Link href="/privacy" className="hover:text-white transition-colors">
                                Privacy policy
                            </Link>
                            <Link href="/terms" className="hover:text-white transition-colors">
                                Terms & conditions
                            </Link>
                            <Link href="/cookies" className="hover:text-white transition-colors">
                                Cookies
                            </Link>
                            <Link href="/accessibility" className="hover:text-white transition-colors">
                                Accessibility
                            </Link>
                        </div>
                        <div>
                            © {new Date().getFullYear()} OECD. All rights reserved.
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
