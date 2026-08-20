import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

const STORAGE_KEY = 'bzs_admin_auth'

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const raw = localStorage.getItem(STORAGE_KEY)
        if (raw) {
            try {
                setUser(JSON.parse(raw))
            } catch {
                localStorage.removeItem(STORAGE_KEY)
            }
        }
        setLoading(false)
    }, [])

    // Dummy login - accepts any credentials for demo purposes
    const login = async ({ email, remember }) => {
        await new Promise((r) => setTimeout(r, 700))
        const profile = {
            id: 'adm-001',
            name: 'Ayesha Khan',
            email: email || 'admin@zaiqaserve.edu',
            role: 'Super Admin',
            avatar: null,
        }
        setUser(profile)
        if (remember) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(profile))
        }
        return profile
    }

    const logout = () => {
        setUser(null)
        localStorage.removeItem(STORAGE_KEY)
    }

    return (
        <AuthContext.Provider value={{ user, loading, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const ctx = useContext(AuthContext)
    if (!ctx) throw new Error('useAuth must be used within AuthProvider')
    return ctx
}
