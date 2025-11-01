import ApiService from './ApiService'
import endpointConfig from '@/configs/endpoint.config'

export async function apiSignIn(data) {
    return ApiService.fetchDataWithAxios({
        url: endpointConfig.users.signIn,
        method: 'post',
        data,
    })
}



export async function apiSignOut() {
    return ApiService.fetchDataWithAxios({
        url: endpointConfig.users.signOut,
        method: 'post',
    })
}


