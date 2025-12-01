'use client';

import React, { useState } from 'react';
import { Check, Loader2 } from 'lucide-react';
import { loadStripe } from '@stripe/stripe-js';

// Initialize Stripe with the publishable key
const stripePromise = loadStripe('pk_test_51Rj5hgP8AiWBMTxDEtGwMqc9iAhhpeYev13pI1KAjPpQUVHq8c2yyi2aN47tt73XxScue80Lch91f5K9zyzVGhtC00UIBBFWil');

const PricingPage = () => {
    const [loading, setLoading] = useState<string | null>(null);

    const plans = [
        {
            name: 'Basic',
            price: '$29',
            period: '/month',
            description: 'Essential access to OECD data and reports.',
            features: [
                'Access to basic datasets',
                'Monthly reports',
                'Email support',
                'Standard API access'
            ],
            recommended: false
        },
        {
            name: 'Pro',
            price: '$99',
            period: '/month',
            description: 'Advanced analytics and priority support for professionals.',
            features: [
                'All Basic features',
                'Real-time data access',
                'Advanced analytics tools',
                'Priority email support',
                'Extended API limits'
            ],
            recommended: true
        },
        {
            name: 'Enterprise',
            price: '$299',
            period: '/month',
            description: 'Complete solution for large organizations and research institutes.',
            features: [
                'All Pro features',
                'Dedicated account manager',
                'Custom data reports',
                'SSO Integration',
                'Unlimited API access'
            ],
            recommended: false
        }
    ];

    const handleCheckout = async (planName: string) => {
        console.log('Starting checkout for plan:', planName);
        setLoading(planName);
        try {
            console.log('Sending request to /api/checkout...');
            const response = await fetch('/api/checkout', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    planName,
                    priceId: 'dummy_id', // The API route handles the price based on planName
                }),
            });

            console.log('Response status:', response.status);
            const data = await response.json();
            console.log('Response data:', data);

            if (data.error) {
                console.error('Checkout error:', data.error);
                alert('Failed to start checkout. Please try again.');
                setLoading(null);
                return;
            }

            // Redirect to Stripe Checkout using the URL
            if (data.url) {
                console.log('Redirecting to Stripe checkout URL:', data.url);
                window.location.href = data.url;
            } else {
                console.error('No checkout URL received');
                alert('Failed to get checkout URL.');
                setLoading(null);
            }
        } catch (error) {
            console.error('Error:', error);
            alert('An unexpected error occurred.');
            setLoading(null);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 py-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">
                        Simple, Transparent Pricing
                    </h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Choose the plan that best fits your needs. Access world-class economic data and analysis.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {plans.map((plan) => (
                        <div
                            key={plan.name}
                            className={`relative bg-white rounded-2xl shadow-lg overflow-hidden border ${plan.recommended ? 'border-oecd-blue ring-2 ring-oecd-blue ring-opacity-50' : 'border-gray-200'
                                } transition-transform hover:-translate-y-1`}
                        >
                            {plan.recommended && (
                                <div className="absolute top-0 right-0 bg-oecd-blue text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
                                    RECOMMENDED
                                </div>
                            )}
                            <div className="p-8">
                                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                                <div className="flex items-baseline mb-4">
                                    <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                                    <span className="text-gray-500 ml-1">{plan.period}</span>
                                </div>
                                <p className="text-gray-600 mb-6">{plan.description}</p>

                                <button
                                    onClick={() => handleCheckout(plan.name)}
                                    disabled={loading === plan.name}
                                    className={`w-full py-3 px-4 rounded-lg font-semibold transition-colors flex items-center justify-center ${plan.recommended
                                        ? 'bg-oecd-blue text-white hover:bg-oecd-light-blue'
                                        : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                                        }`}
                                >
                                    {loading === plan.name ? (
                                        <>
                                            <Loader2 className="animate-spin mr-2" size={20} />
                                            Processing...
                                        </>
                                    ) : (
                                        'Get Started'
                                    )}
                                </button>
                            </div>
                            <div className="bg-gray-50 p-8 border-t border-gray-100">
                                <ul className="space-y-4">
                                    {plan.features.map((feature, index) => (
                                        <li key={index} className="flex items-start">
                                            <Check className="text-green-500 mr-3 flex-shrink-0" size={20} />
                                            <span className="text-gray-600 text-sm">{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default PricingPage;
