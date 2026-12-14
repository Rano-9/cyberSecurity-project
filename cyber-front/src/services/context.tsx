import { createContext, useContext, useEffect, useState, type Dispatch, type SetStateAction } from 'react'
import type { FormState } from './auth'
import { me } from './loginService'

type AuthContextType = {
    authState: FormState
    setAuthState: Dispatch<SetStateAction<FormState>>
}

const AuthContext = createContext<AuthContextType | null>(null)

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [authState, setAuthState] = useState<FormState>({
        success: false,
        data: { status: 'anonymous' },
        error: null
    })

    useEffect(() => {
        console.log("ME ME ME")
        me()
            .then(data => setAuthState({
                success: true,
                data,
                error: null
            }))
            .catch(() => setAuthState({
                success: false,
                data: { status: 'error' },
                error: 'Failed to restore session'
            }))
    }, [])

    return (
        <AuthContext.Provider value={{ authState, setAuthState }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuthContext = () => {
    const context = useContext(AuthContext)

    if (!context) {
        throw new Error('useAuthContext must be used inside AuthProvider')
    }

    return context
}