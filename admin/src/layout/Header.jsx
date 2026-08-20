import { Layout, Button, Input, Badge, Dropdown, Avatar, Popover, List, Tag } from 'antd'
import {
    MenuUnfoldOutlined,
    MenuFoldOutlined,
    BellOutlined,
    SearchOutlined,
    UserOutlined,
    LogoutOutlined,
    SettingOutlined,
    ProfileOutlined,
} from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { recentActivity } from '../data/dummyData.js'

const { Header: AntHeader } = Layout

function Notifications() {
    return (
        <div className="w-80">
            <div className="mb-2 flex items-center justify-between px-1">
                <span className="font-semibold text-ink-800">Notifications</span>
                <Tag color="red">{recentActivity.length} new</Tag>
            </div>
            <List
                size="small"
                dataSource={recentActivity}
                renderItem={(item) => (
                    <List.Item className="!px-1">
                        <div>
                            <div className="text-[13px] text-ink-800">{item.text}</div>
                            <div className="text-[11px] text-gray-400">{item.time}</div>
                        </div>
                    </List.Item>
                )}
            />
        </div>
    )
}

export default function Header({ collapsed, isMobile, onToggle }) {
    const navigate = useNavigate()
    const { user, logout } = useAuth()

    const menu = {
        items: [
            { key: 'profile', icon: <ProfileOutlined />, label: 'My Profile' },
            { key: 'settings', icon: <SettingOutlined />, label: 'Settings' },
            { type: 'divider' },
            { key: 'logout', icon: <LogoutOutlined />, label: 'Log out', danger: true },
        ],
        onClick: ({ key }) => {
            if (key === 'logout') {
                logout()
                navigate('/login')
            } else if (key === 'settings') {
                navigate('/settings')
            }
        },
    }

    return (
        <AntHeader className="sticky top-0 z-10 flex items-center justify-between gap-3 !bg-white px-4 shadow-sm sm:px-6">
            <div className="flex items-center gap-3">
                <Button
                    type="text"
                    icon={
                        collapsed || isMobile ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />
                    }
                    onClick={onToggle}
                />
                <Input
                    allowClear
                    prefix={<SearchOutlined className="text-gray-400" />}
                    placeholder="Search orders, items, students…"
                    className="hidden w-72 md:flex"
                />
            </div>

            <div className="flex items-center gap-2 sm:gap-4">
                <Popover content={<Notifications />} trigger="click" placement="bottomRight">
                    <Badge count={recentActivity.length} size="small">
                        <Button type="text" shape="circle" icon={<BellOutlined />} />
                    </Badge>
                </Popover>

                <Dropdown menu={menu} trigger={['click']} placement="bottomRight">
                    <div className="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1 transition hover:bg-gray-50">
                        <Avatar
                            size={36}
                            style={{ background: '#c93a29' }}
                            icon={<UserOutlined />}
                        >
                            {user?.name?.[0]}
                        </Avatar>
                        <div className="hidden leading-tight sm:block">
                            <div className="text-[13px] font-semibold text-ink-800">
                                {user?.name}
                            </div>
                            <div className="text-[11px] text-gray-400">{user?.role}</div>
                        </div>
                    </div>
                </Dropdown>
            </div>
        </AntHeader>
    )
}
