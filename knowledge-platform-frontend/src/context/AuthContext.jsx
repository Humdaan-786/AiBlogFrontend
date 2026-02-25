import { createContext, useContext, useState, useCallback } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        try {
            const stored = localStorage.getItem('kp_user')
            return stored ? JSON.parse(stored) : null
        } catch {
            return null
        }
    })

    const saveAuth = useCallback((authData) => {
        // authData = { token, username, email, userId }
        localStorage.setItem('kp_token', authData.token)
        localStorage.setItem('kp_user', JSON.stringify(authData))
        setUser(authData)
    }, [])

    const clearAuth = useCallback(() => {
        localStorage.removeItem('kp_token')
        localStorage.removeItem('kp_user')
        setUser(null)
    }, [])

    return (
        <AuthContext.Provider value={{ user, saveAuth, clearAuth, isLoggedIn: !!user }}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const ctx = useContext(AuthContext)
    if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
    return ctx
}
