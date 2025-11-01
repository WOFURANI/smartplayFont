// services/PaymentService.js
import ApiService from "./ApiService";
import endpointConfig from '@/configs/endpoint.config'

// Create Stripe Checkout Session (returns URL to redirect)
export async function apiCreateStripeCheckoutSession(amount, currency, plan, billingCycle, token) {
    return ApiService.fetchDataWithAxios({
        url: endpointConfig.payments.stripe.createCheckoutSession,
        headers: {
            Authorization: `${token}`,
        },
        method: 'post',
        data: { amount, currency, plan, billingCycle }
    })
}

// Verify session after redirect
export async function apiVerifyStripeSession(sessionId, token) {
    return ApiService.fetchDataWithAxios({
        url: `${endpointConfig.payments.stripe.verifySession}?sessionId=${sessionId}`,
        method: 'get', headers: {
            Authorization: `${token}`,
        },
    })
}

// Keep PayPal functions the same
export async function apiCreatePayPalOrder(amount, currency, plan, billingCycle, token) {
    return ApiService.fetchDataWithAxios({
        url: endpointConfig.payments.paypal.createOrder,
        headers: {
            Authorization: `${token}`,
        },
        method: 'post',
        data: { amount, currency, plan, billingCycle, metadata: { plan, billingCycle } }
    })
}

export async function apiCapturePayPalOrder(orderId, token) {
    return ApiService.fetchDataWithAxios({
        url: endpointConfig.payments.paypal.captureOrder,
        headers: {
            Authorization: `${token}`,
        },
        method: 'post',
        data: { orderId }
    })
}
export async function apiGetPayPalOrderDetails(orderId) {
    return ApiService.fetchDataWithAxios({
        url: `${endpointConfig.payments.paypal.orderDetails}?orderId=${orderId}`,
        headers: {
            Authorization: `${token}`,
        },
        method: 'get'
    })
}