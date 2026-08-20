import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)
const STORAGE_KEY = 'bzs_user_auth'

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

    // Dummy auth - accepts any credentials
    const login = async ({ email }) => {
        await new Promise((r) => setTimeout(r, 600))
        const profile = {
            id: 'stu-042',
            name: 'Hamza Ali',
            email: email || 'hamza.ali@student.edu',
            roll: 'BSCS-F21-042',
            dept: 'Computer Science',
            wallet: 1250,
            avatar: null,
        }
        setUser(profile)
        localStorage.setItem(STORAGE_KEY, JSON.stringify(profile))
        return profile
    }

    const register = async ({ email, name, roll }) => {
        await new Promise((r) => setTimeout(r, 700))
        const profile = {
            id: 'stu-new',
            name: name || 'New Student',
            email,
            roll: roll || 'BSCS-F24-000',
            dept: 'Computer Science',
            wallet: 0,
            avatar: null,
        }
        setUser(profile)
        localStorage.setItem(STORAGE_KEY, JSON.stringify(profile))
        return profile
    }

    const logout = () => {
        setUser(null)
        localStorage.removeItem(STORAGE_KEY)
    }

    // Adjust wallet balance by a signed delta (negative to spend, positive to top up)
    const updateWallet = (delta) => {
        setUser((prev) => {
            if (!prev) return prev
            const next = { ...prev, wallet: Math.max(0, prev.wallet + delta) }
            localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
            return next
        })
    }

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout, updateWallet }}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const ctx = useContext(AuthContext)
    if (!ctx) throw new Error('useAuth must be used within AuthProvider')
    return ctx
}
