import { useState, type SubmitEvent } from "react"
import { me, register } from "../../services/loginService"
import { useAuthContext } from "../../services/context"
interface FormElements extends HTMLFormControlsCollection {
    registerUsername: HTMLInputElement
    registerPassword: HTMLInputElement
}

const RegisterForm = () => {
    const { authState, setAuthState } = useAuthContext()

    const [error, setError] = useState<string | null>(null)
    const RegisterPressed = async (event: SubmitEvent<HTMLFormElement>) => {
        event.preventDefault()
        const elements = event.currentTarget.elements as FormElements
        const username = elements.registerUsername.value || null
        const password = elements.registerPassword.value || null

        if (!username || !password) return
        setError(null)
        try {
            const response = await register(username, password)
            console.info(response)
            const user = await me()
            setAuthState({success:true,data:user,error:null})
        }
        catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Registration failed. Please try again."
            )
        }
    }

    if (authState.data.status === "authenticated") return null

    return (
        <div className='action'>
            <h3>Register</h3>
            <form onSubmit={RegisterPressed}>
                <input id="registerUsername" placeholder="Username" />
                <input id="registerPassword" placeholder="Password" />
                <button type="submit">Register</button>
            </form>
            {error}
        </div>
    )
}
export default RegisterForm