import type { User } from "./types"
import { login, me } from "./loginService"
import type { FormElements } from "../components/forms/LoginForm"

export interface FormState {
    success: boolean,
    data: AuthState,
    error: string | null
}

export type AuthState =
    | { status: "anonymous" }
    | { status: "authenticated", user: User }
    | { status: "error" }

export const useAuth = async (_previousState: FormState, formData: FormElements): Promise<FormState> => {
    console.log("Starting auth")
    const username = formData.loginUsername.value || null
    const password = formData.loginPassword.value || null

    if (!username || !password) return { success: true, data: { status: "anonymous" }, error: null }

    try {
        await login(username, password)
    } catch (error) {
        console.log("hups")
        console.log(error)
        return {
            success: false,
            data: { status: "anonymous" },
            error: "error"
        }
    }

    try {
        const response = await me()

        if (response.status === "anonymous")
            return {
                success: true,
                data: response,
                error: null
            }

        return {
            success: true,
            data: response,
            error: null
        }
    } catch {
        return {
            success: false,
            data: { status: "error" },
            error: "error"

        }
    }
}