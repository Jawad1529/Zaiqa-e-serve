import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Badge, Button, Drawer, Dropdown, Avatar } from 'antd'
import {
    ShoppingCartOutlined,
    MenuOutlined,
    UserOutlined,
    HistoryOutlined,
    LogoutOutlined,
    HomeOutlined,
    AppstoreOutlined,
} from '@ant-design/icons'
import { useCart } from '../context/CartContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'

const links = [
    { to: '/', label: 'Home', end: true },
    { to: '/menu', label: 'Menu' },
    { to: '/orders', label: 'My Orders' },
]

export default function Navbar() {
    const { count } = useCart()
    const { user, logout } = useAuth()
    const navigate = useNavigate()
    const [open, setOpen] = useState(false)

    const userMenu = {
        items: [
            { key: 'profile', icon: <UserOutlined />, label: 'My Profile' },
            { key: 'orders', icon: <HistoryOutlined />, label: 'Order History' },
            { type: 'divider' },
            { key: 'logout', icon: <LogoutOutlined />, label: 'Log out', danger: true },
        ],
        onClick: ({ key }) => {
            if (key === 'logout') {
                logout()
                navigate('/')
            } else navigate(`/${key}`)
        },
    }

    return (
        <header className="sticky top-0 z-30 border-b border-gray-100 bg-white/90 backdrop-blur">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
                <Link to="/" className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 font-bold text-white">
                        Z
                    </div>
                    <div className="leading-tight">
                        <div className="text-[15px] font-extrabold text-ink-900">
                            Zaiqa-e-Serve
                        </div>
                        <div className="hidden text-[10px] font-medium text-gray-400 sm:block">
                            Smart Cafeteria
                        </div>
                    </div>
                </Link>

                {/* Desktop links */}
                <nav className="hidden items-center gap-1 md:flex">
                    {links.map((l) => (
                        <NavLink
                            key={l.to}
                            to={l.to}
                            end={l.end}
                            className={({ isActive }) =>
                                `rounded-lg px-4 py-2 text-sm font-semibold transition ${isActive
                                    ? 'bg-brand-50 text-brand-600'
                                    : 'text-gray-600 hover:bg-gray-50 hover:text-ink-900'
                                }`
                            }
                        >
                            {l.label}
                        </NavLink>
                    ))}
                </nav>

                <div className="flex items-center gap-2 sm:gap-3">
                    <Link to="/cart">
                        <Badge count={count} size="small" offset={[-2, 2]}>
                            <Button
                                type="text"
                                shape="circle"
                                size="large"
                                icon={<ShoppingCartOutlined className="text-lg" />}
                            />
                        </Badge>
                    </Link>

                    {user ? (
                        <Dropdown menu={userMenu} trigger={['click']} placement="bottomRight">
                            <div className="hidden cursor-pointer items-center gap-2 rounded-full border border-gray-200 py-1 pl-1 pr-3 transition hover:border-brand-300 md:flex">
                                <Avatar size={30} style={{ background: '#c93a29' }}>
                                    {user.name[0]}
                                </Avatar>
                                <span className="text-sm font-semibold text-ink-800">
                                    {user.name.split(' ')[0]}
                                </span>
                            </div>
                        </Dropdown>
                    ) : (
                        <Button
                            type="primary"
                            className="hidden md:inline-flex"
                            onClick={() => navigate('/login')}
                        >
                            Sign in
                        </Button>
                    )}

                    <Button
                        type="text"
                        shape="circle"
                        size="large"
                        className="md:hidden"
                        icon={<MenuOutlined />}
                        onClick={() => setOpen(true)}
                    />
                </div>
            </div>

            {/* Mobile drawer */}
            <Drawer
                open={open}
                onClose={() => setOpen(false)}
                width={280}
                title={
                    user ? (
                        <div className="flex items-center gap-3">
                            <Avatar style={{ background: '#c93a29' }}>{user.name[0]}</Avatar>
                            <div className="leading-tight">
                                <div className="text-sm font-bold">{user.name}</div>
                                <div className="text-[11px] text-gray-400">{user.roll}</div>
                            </div>
                        </div>
                    ) : (
                        'Menu'
                    )
                }
            >
                <div className="flex flex-col gap-1">
                    {[
                        { to: '/', label: 'Home', icon: <HomeOutlined /> },
                        { to: '/menu', label: 'Menu', icon: <AppstoreOutlined /> },
                        { to: '/orders', label: 'My Orders', icon: <HistoryOutlined /> },
                        { to: '/profile', label: 'Profile', icon: <UserOutlined /> },
                    ].map((l) => (
                        <NavLink
                            key={l.to}
                            to={l.to}
                            end={l.to === '/'}
                            onClick={() => setOpen(false)}
                            className={({ isActive }) =>
                                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold ${isActive ? 'bg-brand-50 text-brand-600' : 'text-gray-700'
                                }`
                            }
                        >
                            {l.icon}
                            {l.label}
                        </NavLink>
                    ))}
                </div>

                <div className="mt-6">
                    {user ? (
                        <Button
                            danger
                            block
                            icon={<LogoutOutlined />}
                            onClick={() => {
                                logout()
                                setOpen(false)
                                navigate('/')
                            }}
                        >
                            Log out
                        </Button>
                    ) : (
                        <Button
                            type="primary"
                            block
                            onClick={() => {
                                setOpen(false)
                                navigate('/login')
                            }}
                        >
                            Sign in
                        </Button>
                    )}
                </div>
            </Drawer>
        </header>
    )
}
