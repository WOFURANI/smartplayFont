import { lazy } from 'react'
import authRoute from './authRoute'
import othersRoute from './othersRoute'

export const publicRoutes = [...authRoute]

export const protectedRoutes = [
    {
        key: 'Playlist',
        path: '/home',
        component: lazy(() => import('@/views/Home')),
        authority: [],
    },
    /** Example purpose only, please remove */
    {
        key: 'Favorites',
        path: '/favorites',
        component: lazy(() => import('@/components/Favourite/favorites')),
        authority: [],
    },
    {
        key: 'playlist/',
        path: '/collapse-menu-item-view-1',
        component: lazy(() => import('@/views/demo/CollapseMenuItemView1')),
        authority: [],
    },
    {
        key: 'playlistShow',
        path: '/playlists/:id',
        component: lazy(() => import('@/components/PlaylistForm/PlaylistShow')),
        authority: [],
        meta: {
            title: 'Playlist Details',
            description: 'View playlist details'
        }
    },
    {
        key: 'subscription',
        path: '/subscription',
        component: lazy(() => import('@/components/SubscriptionPlans/SubscriptionPlans')),
        authority: [],
    },
    {
        key: 'checkout',
        path: '/checkout',
        component: lazy(() => import('@/components/SubscriptionPlans/Checkout')),
        authority: ['user'],
    },
    {
        key: 'paymentSuccess',
        path: '/payment-success',
        component: lazy(() => import('@/components/SubscriptionPlans/PaymentSuccess')),
        authority: ['user'],
    },
    {
        key: 'collapseMenu.item2',
        path: '/collapse-menu-item-view-2',
        component: lazy(() => import('@/views/demo/CollapseMenuItemView2')),
        authority: [],
    },
    {
        key: 'groupMenu.single',
        path: '/group-single-menu-item-view',
        component: lazy(() => import('@/views/demo/GroupSingleMenuItemView')),
        authority: [],
    },
    {
        key: 'groupMenu.collapse.item1',
        path: '/group-collapse-menu-item-view-1',
        component: lazy(
            () => import('@/views/demo/GroupCollapseMenuItemView1'),
        ),
        authority: [],
    },
    {
        key: 'groupMenu.collapse.item2',
        path: '/group-collapse-menu-item-view-2',
        component: lazy(
            () => import('@/views/demo/GroupCollapseMenuItemView2'),
        ),
        authority: [],
    },
    ...othersRoute,
]
