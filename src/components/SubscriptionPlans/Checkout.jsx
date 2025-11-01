// pages/Subscription/Checkout.jsx
import React, { useState } from 'react';

import StripeCheckout from './StripeCheckout';
import PayPalCheckout from './PayPalCheckout';
import { useLocation, useNavigate } from 'react-router';

const Checkout = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { plan, amount, currency, billingCycle } = location.state || {};
    const [paymentMethod, setPaymentMethod] = useState('stripe');

    if (!plan || !amount) {
        navigate('/subscription');
        return null;
    }

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Complete Your Purchase</h1>
                    <p className="text-gray-600">
                        {plan.charAt(0).toUpperCase() + plan.slice(1)} Plan - ${(amount / 100).toFixed(2)} {currency}
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Order Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-lg shadow-md p-6">
                            <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
                            <div className="space-y-3">
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Plan:</span>
                                    <span className="font-semibold">{plan.charAt(0).toUpperCase() + plan.slice(1)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Billing:</span>
                                    <span className="font-semibold">{billingCycle}</span>
                                </div>
                                <div className="border-t pt-3 flex justify-between text-lg font-bold">
                                    <span>Total:</span>
                                    <span>${(amount / 100).toFixed(2)} {currency}</span>
                                </div>
                            </div>

                            {/* Features */}
                            <div className="mt-6 pt-6 border-t">
                                <h3 className="font-semibold mb-3">Included:</h3>
                                <ul className="space-y-2 text-sm text-gray-600">
                                    <li className="flex items-center">
                                        <svg className="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                        Unlimited playlists
                                    </li>
                                    <li className="flex items-center">
                                        <svg className="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                        4K streaming
                                    </li>
                                    <li className="flex items-center">
                                        <svg className="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                        Ad-free experience
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Payment Methods */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-lg shadow-md p-6">
                            <h2 className="text-xl font-semibold mb-6">Select Payment Method</h2>

                            {/* Payment Method Selector */}
                            <div className="flex space-x-4 mb-6">
                                <button
                                    onClick={() => setPaymentMethod('stripe')}
                                    className={`flex-1 py-3 px-4 rounded-lg border-2 font-semibold transition-all ${
                                        paymentMethod === 'stripe'
                                            ? 'border-blue-600 bg-blue-50 text-blue-600'
                                            : 'border-gray-300 hover:border-gray-400'
                                    }`}
                                >
                                    <div className="flex items-center justify-center">
                                        <svg className="w-6 h-6 mr-2" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.975 15.697 0 12.165 0 9.667 0 7.589.654 6.104 1.872 4.56 3.147 3.757 4.992 3.757 7.218c0 4.039 2.467 5.76 6.476 7.219 2.585.92 3.445 1.574 3.445 2.583 0 .98-.84 1.545-2.354 1.545-1.875 0-4.965-.921-6.99-2.109l-.9 5.555C5.175 22.99 8.385 24 11.714 24c2.641 0 4.843-.624 6.328-1.813 1.664-1.305 2.525-3.236 2.525-5.732 0-4.128-2.524-5.851-6.591-7.305z"/>
                                        </svg>
                                        Credit Card
                                    </div>
                                </button>
                                <button
                                    onClick={() => setPaymentMethod('paypal')}
                                    className={`flex-1 py-3 px-4 rounded-lg border-2 font-semibold transition-all ${
                                        paymentMethod === 'paypal'
                                            ? 'border-blue-600 bg-blue-50 text-blue-600'
                                            : 'border-gray-300 hover:border-gray-400'
                                    }`}
                                >
                                    <div className="flex items-center justify-center">
                                        <svg className="w-6 h-6 mr-2" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M6.908 24H3.804c-.664 0-1.086-.529-.936-1.18l2.146-9.303c.131-.57.61-1.042 1.204-1.042h4.742c4.244 0 6.608-2.05 6.608-5.641 0-.828-.086-1.565-.194-2.25a6.03 6.03 0 003.465 5.707c.348 1.426.15 3.03-.705 4.675-1.104 2.188-3.337 3.714-6.608 3.714H8.688l-1.78 5.32z"/>
                                        </svg>
                                        PayPal
                                    </div>
                                </button>
                            </div>

                            {/* Payment Component */}
                            <div className="mt-6">
                                {paymentMethod === 'stripe' && (
                                    <StripeCheckout 
                                        amount={amount} 
                                        currency={currency}
                                        plan={plan}
                                        billingCycle={billingCycle}
                                    />
                                )}
                                {paymentMethod === 'paypal' && (
                                    <PayPalCheckout 
                                        amount={amount} 
                                        currency={currency}
                                        plan={plan}
                                        billingCycle={billingCycle}
                                    />
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
