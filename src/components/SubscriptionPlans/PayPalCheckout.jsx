// pages/Subscription/PayPalCheckout.jsx
import React, { useState } from 'react';
import { PayPalScriptProvider, PayPalButtons } from '@paypal/react-paypal-js';
import { apiCreatePayPalOrder, apiCapturePayPalOrder } from '@/services/PaymentService';
import Cookies from 'js-cookie';

const PayPalCheckout = ({ amount, currency, plan, billingCycle }) => {
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);

    const initialOptions = {
        clientId: import.meta.env.VITE_PAYPAL_CLIENT_ID,
        currency: currency,
        intent: 'capture',
    };

    const createOrder = async () => {
        try {
            setError(null);
            const response = await apiCreatePayPalOrder(
                amount,
                currency,
                plan,
                billingCycle,
                Cookies.get('token')
            );
            return response.orderId;
        } catch (err) {
            setError('Failed to create order. Please try again.');
            throw err;
        }
    };

    const onApprove = async (data) => {
        try {
            setError(null);
            await apiCapturePayPalOrder(data.orderID, Cookies.get('token'));
            setSuccess(true);
            
            // Redirect to success page
            window.location.href = `/payment-success?provider=paypal&order_id=${data.orderID}`;
        } catch (err) {
            setError('Payment capture failed. Please contact support.');
        }
    };

    const onError = (err) => {
        console.error('PayPal error:', err);
        setError('Payment failed. Please try again or use a different payment method.');
    };

    return (
        <div>
            <PayPalScriptProvider options={initialOptions}>
                <div className="space-y-4">
                    {error && (
                        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                            {error}
                        </div>
                    )}

                    {success && (
                        <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg">
                            Payment successful! Redirecting...
                        </div>
                    )}

                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                        <div className="flex items-start">
                            <svg className="w-5 h-5 text-blue-600 mr-3 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <div className="flex-1">
                                <p className="text-sm text-blue-900 font-medium">Pay with PayPal</p>
                                <p className="text-xs text-blue-700 mt-1">
                                    Click the PayPal button below to complete your payment securely.
                                </p>
                            </div>
                        </div>
                    </div>

                    <PayPalButtons
                        style={{
                            layout: 'vertical',
                            color: 'blue',
                            shape: 'rect',
                            label: 'paypal',
                        }}
                        createOrder={createOrder}
                        onApprove={onApprove}
                        onError={onError}
                        disabled={success}
                    />

                    <p className="text-xs text-gray-500 text-center mt-4">
                        By clicking PayPal, you agree to our terms of service
                    </p>
                </div>
            </PayPalScriptProvider>
        </div>
    );
};

export default PayPalCheckout;
