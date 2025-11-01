// PlaylistService.js
import ApiService from "./ApiService";
import endpointConfig from '@/configs/endpoint.config'

export async function apiGetAllPlaylist(token) {
    return ApiService.fetchDataWithAxios({
        url: endpointConfig.playlist.getplaylistbyuser,
        headers: {
            Authorization: `${token}`,
        },
        method: 'get',
    })
}

export async function apiCreatePlaylist(data, token) {
    return ApiService.fetchDataWithAxios({
        url: endpointConfig.playlist.addPlaylist,
        headers: {
            Authorization: `${token}`,
        },
        method: 'post',
        data,
    })
}

export async function apiUpdatePlaylist(id, data, token) {
    return ApiService.fetchDataWithAxios({
        url: endpointConfig.playlist.updatePlaylist(id),
        headers: {
            Authorization: `${token}`,
        },
        method: 'put',
        data,
    })
}

export async function apiDeletePlaylist(playlistId, token) {
    return ApiService.fetchDataWithAxios({
        url: endpointConfig.playlist.deletePlaylist(playlistId),
        headers: {
            Authorization: `${token}`,
        },
        method: 'delete',
    })
}

export async function apiGetPlaylistById(id, token) {
    return ApiService.fetchDataWithAxios({
        url: endpointConfig.playlist.getPlaylistById(id),
        headers: {
            Authorization: `${token}`,
        },
        method: 'get',
    })
}
