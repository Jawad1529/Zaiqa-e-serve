import { Routes, Route, Navigate } from 'react-router-dom'
import { Spin } from 'antd'
import { useAuth } from './context/AuthContext.jsx'
import SiteLayout from './layout/SiteLayout.jsx'
import Home from './pages/Home.jsx'
import Menu from './pages/Menu.jsx'
import ItemDetail from './pages/ItemDetail.jsx'
import Cart from './pages/Cart.jsx'
import Orders from './pages/Orders.jsx'
import Profile from './pages/Profile.jsx'
import Login from './pages/auth/Login.jsx'
import Register from './pages/auth/Register.jsx'
import NotFound from './pages/NotFound.jsx'

function Protected({ children }) {
    const { user, loading } = useAuth()
    if (loading)
        return (
            <div className="flex h-screen items-center justify-center">
                <Spin size="large" />
            </div>
        )
    if (!user) return <Navigate to="/login" replace />
    return children
}

function PublicOnly({ children }) {
    const { user, loading } = useAuth()
    if (loading) return null
    if (user) return <Navigate to="/" replace />
    return children
}

export default function App() {
    return (
        <Routes>
            <Route path="/login" element={<PublicOnly><Login /></PublicOnly>} />
            <Route path="/register" element={<PublicOnly><Register /></PublicOnly>} />

            <Route path="/" element={<SiteLayout />}>
                <Route index element={<Home />} />
                <Route path="menu" element={<Menu />} />
                <Route path="item/:id" element={<ItemDetail />} />
                <Route path="cart" element={<Cart />} />
                <Route
                    path="orders"
                    element={
                        <Protected>
                            <Orders />
                        </Protected>
                    }
                />
                <Route
                    path="profile"
                    element={
                        <Protected>
                            <Profile />
                        </Protected>
                    }
                />
            </Route>

            <Route path="*" element={<NotFound />} />
        </Routes>
    )
}
