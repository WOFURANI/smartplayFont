
import ApiService from "./ApiService";
import endpointConfig from '@/configs/endpoint.config'

export async function apiGetUserFavorites(token) {
    return ApiService.fetchDataWithAxios({
        url: endpointConfig.favorites.getUserFavorites,
        headers: {
            Authorization: `Bearer ${token}`,
        },
        method: 'get',
    })
}

export async function apiAddToFavorites(vodID, token) {
    return ApiService.fetchDataWithAxios({
        url: endpointConfig.favorites.addToFavorites,
        headers: {
            Authorization: `Bearer ${token}`,
        },
        method: 'post',
        data: { vodID }
    })
}

export async function apiRemoveFromFavorites(vodID, token) {
    return ApiService.fetchDataWithAxios({
        url: endpointConfig.favorites.removeFromFavorites(vodID),
        headers: {
            Authorization: `Bearer ${token}`,
        },
        method: 'delete',
    })
}

export async function apiCheckFavoriteStatus(vodID, token) {
    return ApiService.fetchDataWithAxios({
        url: endpointConfig.favorites.checkStatus(vodID),
        headers: {
            Authorization: `Bearer ${token}`,
        },
        method: 'get',
    })
}
