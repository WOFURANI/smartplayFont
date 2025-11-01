// configs/endpoint.config.js
export const apiPrefix = 'http://localhost:5000/api/'

const endpointConfig = {
    users: {
        signIn: 'users/login-device',
        signOut: 'users/logout',
    },
    playlist: {
        addPlaylist: 'playlists/',
        getplaylistbyuser: 'playlists/',
        updatePlaylist: (id) => `playlists/${id}`,
        deletePlaylist: (id) => `playlists/${id}`,
        getPlaylistById: (id) => `playlists/${id}`
    },
    favorites: {
        getUserFavorites: 'favorites/',
        addToFavorites: 'favorites/',
        removeFromFavorites: (vodID) => `favorites/${vodID}`,
        checkStatus: (vodID) => `favorites/${vodID}/check`
    },
    payments: {
        stripe: {
            createCheckoutSession: 'payments/stripe/create-checkout-session',
            verifySession: 'payments/stripe/verify-session',
            history: 'payments/stripe/history'
        },
        paypal: {
            createOrder: 'payments/paypal/create-order',
            captureOrder: 'payments/paypal/capture-order',
            orderDetails: 'payments/paypal/order-details'

        }
    }
}

export default endpointConfig
