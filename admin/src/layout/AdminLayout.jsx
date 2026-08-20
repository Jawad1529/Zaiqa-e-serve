import { useState } from 'react'
import { Layout, Grid } from 'antd'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar.jsx'
import Header from './Header.jsx'

const { Content } = Layout
const { useBreakpoint } = Grid

export default function AdminLayout() {
    const screens = useBreakpoint()
    const [collapsed, setCollapsed] = useState(false)
    const [mobileOpen, setMobileOpen] = useState(false)
    const isMobile = !screens.lg

    return (
        <Layout className="min-h-screen">
            <Sidebar
                collapsed={collapsed}
                isMobile={isMobile}
                mobileOpen={mobileOpen}
                onCloseMobile={() => setMobileOpen(false)}
            />
            <Layout
                style={{
                    marginLeft: isMobile ? 0 : collapsed ? 80 : 248,
                    transition: 'margin-left 0.2s',
                }}
            >
                <Header
                    collapsed={collapsed}
                    isMobile={isMobile}
                    onToggle={() =>
                        isMobile ? setMobileOpen(true) : setCollapsed((c) => !c)
                    }
                />
                <Content className="p-4 sm:p-6">
                    <div className="fade-in mx-auto max-w-[1440px]">
                        <Outlet />
                    </div>
                </Content>
            </Layout>
        </Layout>
    )
}
