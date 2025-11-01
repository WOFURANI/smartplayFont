// pages/Subscription/PaymentSuccess.jsx
import React, { useEffect, useState } from 'react';

import { apiVerifyStripeSession } from '@/services/PaymentService';
import { apiGetPayPalOrderDetails, apiCapturePayPalOrder } from '@/services/PaymentService';
import Cookies from 'js-cookie';
import { useNavigate, useSearchParams } from 'react-router';

const PaymentSuccess = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    
    // Get parameters from URL
    const provider = searchParams.get('provider') || 'stripe';
    const sessionId = searchParams.get('session_id'); // Stripe
    const orderId = searchParams.get('order_id'); // PayPal
    const token = searchParams.get('token'); // PayPal also uses this
    
    const [loading, setLoading] = useState(true);
    const [paymentData, setPaymentData] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        verifyPayment();
    }, []);

    const verifyPayment = async () => {
        try {
            setLoading(true);
            setError(null);

            if (provider === 'stripe') {
                await verifyStripePayment();
            } else if (provider === 'paypal') {
                await verifyPayPalPayment();
            } else {
                setError('Unknown payment provider');
            }

            // Redirect after 5 seconds
            setTimeout(() => {
                navigate('/home');
            }, 5000);
        } catch (err) {
            console.error('Payment verification error:', err);
            setError(err.response?.data?.msg || 'Failed to verify payment');
        } finally {
            setLoading(false);
        }
    };

    const verifyStripePayment = async () => {
        if (!sessionId) {
            throw new Error('No Stripe session ID found');
        }

        const response = await apiVerifyStripeSession(sessionId);
        setPaymentData({
            provider: 'stripe',
            amount: response.amount,
            email: response.customerEmail,
            status: response.status,
            metadata: response.metadata
        });
    };

    const verifyPayPalPayment = async () => {
        const paypalOrderId = orderId || token;
        
        if (!paypalOrderId) {
            throw new Error('No PayPal order ID found');
        }

        // Get order details
        const orderResponse = await apiGetPayPalOrderDetails(paypalOrderId);
        
        // Capture the payment if not already captured
        if (orderResponse.order.status === 'APPROVED') {
            await apiCapturePayPalOrder(paypalOrderId, Cookies.get('token'));
        }

        setPaymentData({
            provider: 'paypal',
            amount: orderResponse.payment?.amount || orderResponse.order.purchase_units[0].amount.value * 100,
            email: orderResponse.order.payer?.email_address,
            status: orderResponse.order.status,
            orderId: paypalOrderId
        });
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                    <p className="text-gray-600">Verifying your payment...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
                <div className="max-w-md w-full bg-white rounded-lg shadow-xl p-8 text-center">
                    <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg className="w-10 h-10 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </div>
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">Payment Verification Failed</h1>
                    <p className="text-gray-600 mb-6">{error}</p>
                    <button
                        onClick={() => navigate('/subscription')}
                        className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700"
                    >
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
            <div className="max-w-md w-full bg-white rounded-lg shadow-xl p-8 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                </div>

                <h1 className="text-3xl font-bold text-gray-900 mb-4">
                    Payment Successful!
                </h1>
                
                <p className="text-gray-600 mb-6">
                    Thank you for subscribing to our Premium plan. 
                    Your account has been upgraded successfully.
                </p>

                {paymentData && (
                    <div className="bg-gray-50 rounded-lg p-4 mb-6 text-left">
                        <div className="flex justify-between text-sm mb-2">
                            <span className="text-gray-600">Payment Method:</span>
                            <span className="font-semibold capitalize">{paymentData.provider}</span>
                        </div>
                        <div className="flex justify-between text-sm mb-2">
                            <span className="text-gray-600">Amount Paid:</span>
                            <span className="font-semibold">${(paymentData.amount / 100).toFixed(2)}</span>
                        </div>
                        {paymentData.email && (
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Email:</span>
                                <span className="font-semibold text-xs">{paymentData.email}</span>
                            </div>
                        )}
                    </div>
                )}

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                    <p className="text-sm text-blue-900">
                        You will receive a confirmation email shortly with your subscription details.
                    </p>
                </div>

                <button
                    onClick={() => navigate('/home')}
                    className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors mb-4"
                >
                    Go to Dashboard
                </button>

                <p className="text-sm text-gray-500">
                    Redirecting automatically in 5 seconds...
                </p>
            </div>
        </div>
    );
};

export default PaymentSuccess;
