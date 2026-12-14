import { useActionState, type SubmitEvent } from 'react'
import { useAuth, type FormState } from '../../services/auth'
import { useAuthContext } from '../../services/context'
import { logout } from '../../services/loginService'

export interface FormElements extends HTMLFormControlsCollection {
    loginUsername: HTMLInputElement
    loginPassword: HTMLInputElement
}

const LoginForm = () => {
    const { authState, setAuthState } = useAuthContext()

    const authWithContext = async (
        previousState: FormState,
        elements: FormElements
    ) => {
        const nextState = await useAuth(previousState, elements)
        setAuthState(nextState)
        return nextState
    }

    const [_state, authAction, _isPending] =
        useActionState<FormState, FormElements>(
            authWithContext,
            { success: false, data: { status: 'anonymous' }, error: null }
        )

    const LoginPressed = (event: SubmitEvent<HTMLFormElement>) => {
        event.preventDefault()
        authAction(event.currentTarget.elements as FormElements)
    }

    const LogoutPressed = async () => {
        console.info("logged out")
        await logout()
        setAuthState({ success: true, data: { status: "anonymous" }, error: null })
    }

    if (authState.data.status === "authenticated") return (
        <div className='action'>
            <h3>Logout</h3>
            <button onClick={LogoutPressed} >Logout</button>
        </div>
    )
    console.info(authState)
    return (
        <div className='action'>
            <h3>Login</h3>
            <form onSubmit={LoginPressed}>
                <input id="loginUsername" placeholder="Username" />
                <input id="loginPassword" placeholder="Password" />
                <button type="submit">Login</button>
            </form>
        </div>
    )
}
export default LoginForm