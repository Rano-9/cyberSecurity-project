import { request } from "./api"
import type { AuthState } from "./auth"
import type { status } from "./types"


export function login(username: string, password: string) {
    const req = request<void>('/login/', {
        method: "POST",
        json: {
            username: username,
            password: password
        }
    })
    return req
}

export function me() {
    console.log("getting me")
    const req = request<AuthState>('/me/', {
        method: "GET"
    })

    return req
}

export function logout() {
    return request<void>('/logout/',{
        method : "POST"
    })
}

export function register(username:string,password:string) {
    return request<status>('/register/',{
        method: "POST",
        json: {
            username: username,
            password: password
        }
    })
} 