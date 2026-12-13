import { request } from "./api"
import type { User } from "./types"


function login(username: string, password: string) {
    const req = request<User>('/login/', {
        method : "POST",
        json: {
            username: username,
            password: password
        }
    })  
    return req
}
export default login