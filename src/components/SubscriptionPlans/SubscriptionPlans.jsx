// pages/Subscription/SubscriptionPlans.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router';


const SubscriptionPlans = () => {
    const navigate = useNavigate();
    const [billingCycle, setBillingCycle] = useState('monthly'); // monthly or yearly

    const plans = [
        {
            id: 'free',
            name: 'Free',
            description: 'Perfect for getting started',
            monthlyPrice: 0,
            yearlyPrice: 0,
            features: [
                'Up to 3 playlists',
                'Basic video streaming',
                'Standard quality',
                'Community support',
                'Mobile app access'
            ],
            limitations: [
                'Limited to 3 playlists',
                'Ads included'
            ],
            buttonText: 'Current Plan',
            buttonStyle: 'bg-gray-300 text-gray-700 cursor-not-allowed',
            popular: false
        },
        {
            id: 'premium',
            name: 'Premium',
            description: 'For power users who want it all',
            monthlyPrice: 9.99,
            yearlyPrice: 99.99,
            features: [
                'Unlimited playlists',
                '4K Ultra HD streaming',
                'Ad-free experience',
                'Priority support',
                'Offline downloads',
                'Multiple device streaming',
                'Advanced analytics',
                'Custom branding'
            ],
            limitations: [],
            buttonText: 'Upgrade Now',
            buttonStyle: 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700',
            popular: true
        }
    ];

    const handleSelectPlan = (plan) => {
        if (plan.id === 'free') return;
        
        const amount = billingCycle === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice;
        navigate('/checkout', { 
            state: { 
                plan: plan.id,
                amount: amount * 100, // Convert to cents
                currency: 'USD',
                billingCycle 
            } 
        });
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-12 px-4">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                        Choose Your Plan
                    </h1>
                    <p className="text-xl text-gray-600 mb-8">
                        Unlock premium features and take your streaming experience to the next level
                    </p>
                    
                    {/* Billing Toggle */}
                    <div className="flex items-center justify-center space-x-4">
                        <span className={`text-lg ${billingCycle === 'monthly' ? 'font-bold text-gray-900' : 'text-gray-600'}`}>
                            Monthly
                        </span>
                        <button
                            onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
                            className={`relative w-16 h-8 rounded-full transition-colors ${
                                billingCycle === 'yearly' ? 'bg-blue-600' : 'bg-gray-300'
                            }`}
                        >
                            <span
                                className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform ${
                                    billingCycle === 'yearly' ? 'transform translate-x-8' : ''
                                }`}
                            />
                        </button>
                        <span className={`text-lg ${billingCycle === 'yearly' ? 'font-bold text-gray-900' : 'text-gray-600'}`}>
                            Yearly
                            <span className="ml-2 text-sm bg-green-100 text-green-800 px-2 py-1 rounded-full">
                                Save 17%
                            </span>
                        </span>
                    </div>
                </div>

                {/* Pricing Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {plans.map((plan) => (
                        <div
                            key={plan.id}
                            className={`relative bg-white rounded-2xl shadow-xl overflow-hidden ${
                                plan.popular ? 'ring-4 ring-blue-600 transform scale-105' : ''
                            }`}
                        >
                            {plan.popular && (
                                <div className="absolute top-0 right-0 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-1 text-sm font-semibold">
                                    MOST POPULAR
                                </div>
                            )}

                            <div className="p-8">
                                {/* Plan Header */}
                                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                                <p className="text-gray-600 mb-6">{plan.description}</p>

                                {/* Pricing */}
                                <div className="mb-6">
                                    <span className="text-5xl font-bold text-gray-900">
                                        ${billingCycle === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice}
                                    </span>
                                    <span className="text-gray-600 ml-2">
                                        /{billingCycle === 'monthly' ? 'month' : 'year'}
                                    </span>
                                </div>

                                {/* Features List */}
                                <ul className="space-y-4 mb-8">
                                    {plan.features.map((feature, index) => (
                                        <li key={index} className="flex items-start">
                                            <svg className="w-6 h-6 text-green-500 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                            </svg>
                                            <span className="text-gray-700">{feature}</span>
                                        </li>
                                    ))}
                                    {plan.limitations.map((limitation, index) => (
                                        <li key={`limit-${index}`} className="flex items-start">
                                            <svg className="w-6 h-6 text-red-500 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                            </svg>
                                            <span className="text-gray-500">{limitation}</span>
                                        </li>
                                    ))}
                                </ul>

                                {/* CTA Button */}
                                <button
                                    onClick={() => handleSelectPlan(plan)}
                                    disabled={plan.id === 'free'}
                                    className={`w-full py-4 px-6 rounded-lg font-semibold text-lg transition-all transform hover:scale-105 ${plan.buttonStyle}`}
                                >
                                    {plan.buttonText}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* FAQ Section */}
                <div className="mt-16 max-w-3xl mx-auto">
                    <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
                        Frequently Asked Questions
                    </h2>
                    <div className="space-y-4">
                        <details className="bg-white rounded-lg shadow-md p-6">
                            <summary className="font-semibold text-lg cursor-pointer">
                                Can I cancel my subscription anytime?
                            </summary>
                            <p className="mt-4 text-gray-600">
                                Yes! You can cancel your subscription at any time. Your access will continue until the end of your billing period.
                            </p>
                        </details>
                        <details className="bg-white rounded-lg shadow-md p-6">
                            <summary className="font-semibold text-lg cursor-pointer">
                                What payment methods do you accept?
                            </summary>
                            <p className="mt-4 text-gray-600">
                                We accept all major credit cards via Stripe and PayPal payments for your convenience.
                            </p>
                        </details>
                        <details className="bg-white rounded-lg shadow-md p-6">
                            <summary className="font-semibold text-lg cursor-pointer">
                                Is there a free trial?
                            </summary>
                            <p className="mt-4 text-gray-600">
                                The Free plan is always available with no credit card required. Upgrade anytime to unlock premium features.
                            </p>
                        </details>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SubscriptionPlans;
