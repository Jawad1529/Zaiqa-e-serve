import { Avatar, Button, Tag, Divider, Form, Input, App } from 'antd'
import {
    UserOutlined,
    WalletOutlined,
    ShoppingOutlined,
    FireOutlined,
    EditOutlined,
    LogoutOutlined,
} from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { orderHistory, recommendedIds, getById } from '../data/menu.js'
import FoodCard from '../components/FoodCard.jsx'

export default function Profile() {
    const { user, logout } = useAuth()
    const navigate = useNavigate()
    const { message } = App.useApp()

    const totalOrders = orderHistory.length
    const totalSpent = orderHistory
        .filter((o) => o.status === 'completed')
        .reduce((s, o) => s + o.total, 0)
    const recommended = recommendedIds.map(getById).filter(Boolean).slice(0, 4)

    const stats = [
        {
            icon: <ShoppingOutlined />,
            label: 'Total Orders',
            value: totalOrders,
            color: 'text-blue-600 bg-blue-50',
        },
        {
            icon: <WalletOutlined />,
            label: 'Wallet Balance',
            value: `Rs ${user.wallet.toLocaleString()}`,
            color: 'text-green-600 bg-green-50',
        },
        {
            icon: <FireOutlined />,
            label: 'Total Spent',
            value: `Rs ${totalSpent.toLocaleString()}`,
            color: 'text-brand-600 bg-brand-50',
        },
    ]

    return (
        <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
            {/* Header card */}
            <div className="overflow-hidden rounded-3xl bg-white shadow-card">
                <div className="hero-bg h-24" />
                <div className="px-6 pb-6">
                    <div className="-mt-10 flex flex-col items-center sm:flex-row sm:items-end sm:gap-5">
                        <Avatar
                            size={80}
                            style={{ background: '#c93a29', border: '4px solid #fff' }}
                            icon={<UserOutlined />}
                        >
                            {user.name[0]}
                        </Avatar>
                        <div className="mt-3 flex-1 text-center sm:mt-0 sm:text-left">
                            <h1 className="text-xl font-extrabold text-ink-900">
                                {user.name}
                            </h1>
                            <div className="flex flex-wrap justify-center gap-2 sm:justify-start">
                                <Tag>{user.roll}</Tag>
                                <Tag color="blue">{user.dept}</Tag>
                            </div>
                        </div>
                        <Button
                            danger
                            icon={<LogoutOutlined />}
                            className="mt-3 sm:mt-0"
                            onClick={() => {
                                logout()
                                navigate('/')
                            }}
                        >
                            Log out
                        </Button>
                    </div>
                </div>
            </div>

            {/* Stats */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {stats.map((s) => (
                    <div
                        key={s.label}
                        className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-card"
                    >
                        <div
                            className={`flex h-12 w-12 items-center justify-center rounded-xl text-xl ${s.color}`}
                        >
                            {s.icon}
                        </div>
                        <div>
                            <div className="text-xl font-extrabold text-ink-900">
                                {s.value}
                            </div>
                            <div className="text-xs text-gray-400">{s.label}</div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Account details */}
            <div className="mt-6 rounded-2xl bg-white p-6 shadow-card">
                <div className="mb-4 flex items-center justify-between">
                    <h2 className="text-lg font-bold text-ink-900">Account Details</h2>
                    <EditOutlined className="text-gray-400" />
                </div>
                <Form
                    layout="vertical"
                    initialValues={{
                        name: user.name,
                        email: user.email,
                        roll: user.roll,
                        phone: '+92 300 1234567',
                    }}
                    onFinish={() => message.success('Profile updated')}
                >
                    <div className="grid gap-x-4 sm:grid-cols-2">
                        <Form.Item name="name" label="Full name">
                            <Input />
                        </Form.Item>
                        <Form.Item name="email" label="Email">
                            <Input />
                        </Form.Item>
                        <Form.Item name="roll" label="Roll number">
                            <Input disabled />
                        </Form.Item>
                        <Form.Item name="phone" label="Phone">
                            <Input />
                        </Form.Item>
                    </div>
                    <Button type="primary" htmlType="submit">
                        Save changes
                    </Button>
                </Form>
            </div>

            {/* Recommendations */}
            <Divider className="!mt-10" />
            <div className="mb-5">
                <h2 className="text-xl font-extrabold text-ink-900">
                    Recommended for you
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                    Based on your favorite orders.
                </p>
            </div>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {recommended.map((item) => (
                    <FoodCard key={item.id} item={item} />
                ))}
            </div>
        </div>
    )
}
