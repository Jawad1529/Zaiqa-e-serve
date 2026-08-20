import { Layout, Menu, Drawer } from 'antd'
import {
    DashboardOutlined,
    ShoppingCartOutlined,
    AppstoreOutlined,
    InboxOutlined,
    TeamOutlined,
    BarChartOutlined,
    FileTextOutlined,
    SettingOutlined,
} from '@ant-design/icons'
import { useNavigate, useLocation } from 'react-router-dom'

const { Sider } = Layout

const items = [
    { key: '/', icon: <DashboardOutlined />, label: 'Dashboard' },
    { key: '/orders', icon: <ShoppingCartOutlined />, label: 'Orders' },
    { key: '/menu', icon: <AppstoreOutlined />, label: 'Menu' },
    { key: '/inventory', icon: <InboxOutlined />, label: 'Inventory' },
    { key: '/students', icon: <TeamOutlined />, label: 'Students' },
    { key: '/analytics', icon: <BarChartOutlined />, label: 'Analytics' },
    { key: '/billing', icon: <FileTextOutlined />, label: 'Billing' },
    { key: '/settings', icon: <SettingOutlined />, label: 'Settings' },
]

function Brand({ collapsed }) {
    return (
        <div className="flex h-16 items-center gap-3 px-5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-lg font-bold text-white shadow-soft">
                Z
            </div>
            {!collapsed && (
                <div className="leading-tight">
                    <div className="text-[15px] font-bold text-white">Zaiqa-e-Serve</div>
                    <div className="text-[11px] font-medium text-white/50">
                        Admin Console
                    </div>
                </div>
            )}
        </div>
    )
}

function MenuContent({ onNavigate }) {
    const navigate = useNavigate()
    const location = useLocation()

    return (
        <Menu
            theme="dark"
            mode="inline"
            selectedKeys={[location.pathname]}
            items={items}
            onClick={({ key }) => {
                navigate(key)
                onNavigate?.()
            }}
            style={{ background: 'transparent', border: 'none', marginTop: 8 }}
        />
    )
}

export default function Sidebar({ collapsed, isMobile, mobileOpen, onCloseMobile }) {
    if (isMobile) {
        return (
            <Drawer
                placement="left"
                open={mobileOpen}
                onClose={onCloseMobile}
                width={248}
                closable={false}
                styles={{ body: { padding: 0, background: '#161622' } }}
            >
                <Brand collapsed={false} />
                <MenuContent onNavigate={onCloseMobile} />
            </Drawer>
        )
    }

    return (
        <Sider
            collapsible
            collapsed={collapsed}
            trigger={null}
            width={248}
            collapsedWidth={80}
            className="sidebar-scroll"
            style={{
                overflow: 'auto',
                height: '100vh',
                position: 'fixed',
                left: 0,
                top: 0,
                bottom: 0,
            }}
        >
            <Brand collapsed={collapsed} />
            <MenuContent />
            {!collapsed && (
                <div className="absolute bottom-4 left-3 right-3 rounded-xl bg-white/5 p-3 text-center">
                    <div className="text-[11px] font-medium text-white/60">
                        BIS Zaiqa-e-Serve
                    </div>
                    <div className="text-[11px] text-white/40">v1.0.0 · MERN</div>
                </div>
            )}
        </Sider>
    )
}
