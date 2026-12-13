import { type LoginFormElements } from '../Login'
import { type SubmitEvent } from 'react'

interface LoginFormProps {
    loginPressed: (event: SubmitEvent<LoginFormElements>) => void
}

const LoginForm = ({
    loginPressed,
}: LoginFormProps) => (
    <div className='action'>
        <h3>Login</h3>
        <form onSubmit={loginPressed}>
            <input id="loginUsername" placeholder="Username"/>
            <input id="loginPassword" placeholder="Password"/>
            <button type="submit">Login</button>
        </form>
    </div>
)
export default LoginForm