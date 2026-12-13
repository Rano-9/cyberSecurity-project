import { useState, type SubmitEvent } from 'react'
import LoginForm from './forms/LoginForm'
import login from '../services/loginService'


interface FormElements extends HTMLFormControlsCollection {
    loginUsername: HTMLInputElement
    loginPassword: HTMLInputElement
}

export interface LoginFormElements extends HTMLFormElement {
    readonly elements: FormElements
}

const Login = () => {
    const [error, setError] = useState<string | null>(null)
    
    const LoginPressed = async (event: SubmitEvent<LoginFormElements>) => {
        event.preventDefault()
        setError(null)
        const username = event.currentTarget.elements.loginUsername.value
        const password = event.currentTarget.elements.loginPassword.value

        try {
            const req = await login(username, password)
            console.info(req)
            console.info(username, password)
        }

        catch (err) {
            setError(err instanceof Error ? err.message : "Login failed")
        }

    }

    return (
        <div className="content">
            <div className='col'>
                <h1> Login </h1>
                <LoginForm loginPressed={LoginPressed} />
                {error ? error : null}
            </div>
        </div>
    )
}

export default Login
