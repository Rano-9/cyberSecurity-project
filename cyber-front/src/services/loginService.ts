import { request } from "./api"
import type { AuthState } from "./auth"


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