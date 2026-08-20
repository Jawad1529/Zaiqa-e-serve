import { NavLink } from 'react-router-dom'
import { Badge } from 'antd'
import {
    HomeOutlined,
    AppstoreOutlined,
    ShoppingCartOutlined,
    HistoryOutlined,
    UserOutlined,
} from '@ant-design/icons'
import { useCart } from '../context/CartContext.jsx'

const items = [
    { to: '/', label: 'Home', icon: <HomeOutlined />, end: true },
    { to: '/menu', label: 'Menu', icon: <AppstoreOutlined /> },
    { to: '/cart', label: 'Cart', icon: 'cart' },
    { to: '/orders', label: 'Orders', icon: <HistoryOutlined /> },
    { to: '/profile', label: 'Profile', icon: <UserOutlined /> },
]

export default function MobileNav() {
    const { count } = useCart()

    return (
        <nav className="fixed bottom-0 left-0 right-0 z-30 border-t border-gray-100 bg-white/95 backdrop-blur md:hidden">
            <div className="mx-auto flex max-w-md items-stretch justify-between px-2">
                {items.map((it) => (
                    <NavLink
                        key={it.to}
                        to={it.to}
                        end={it.end}
                        className={({ isActive }) =>
                            `flex flex-1 flex-col items-center gap-1 py-2 text-[11px] font-medium transition ${isActive ? 'text-brand-600' : 'text-gray-400'
                            }`
                        }
                    >
                        <span className="text-lg">
                            {it.icon === 'cart' ? (
                                <Badge count={count} size="small" offset={[2, -2]}>
                                    <ShoppingCartOutlined className="text-lg" />
                                </Badge>
                            ) : (
                                it.icon
                            )}
                        </span>
                        {it.label}
                    </NavLink>
                ))}
            </div>
        </nav>
    )
}
