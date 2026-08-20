import { Card, Col, Row, Segmented, List, Tag, Progress, Button, Avatar } from 'antd'
import {
    AreaChart,
    Area,
    BarChart,
    Bar,
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
} from 'recharts'
import { useState } from 'react'
import {
    ShoppingCartOutlined,
    InboxOutlined,
    UserAddOutlined,
    AppstoreOutlined,
} from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import StatCard from '../components/StatCard.jsx'
import {
    kpis,
    salesTrend,
    categorySplit,
    hourlyOrders,
    topItems,
    recentActivity,
    statusColor,
} from '../data/dummyData.js'

const activityIcon = {
    order: <ShoppingCartOutlined className="text-blue-500" />,
    stock: <InboxOutlined className="text-red-500" />,
    menu: <AppstoreOutlined className="text-amber-500" />,
    user: <UserAddOutlined className="text-green-500" />,
}

export default function Dashboard() {
    const navigate = useNavigate()
    const [range, setRange] = useState('This Week')

    return (
        <>
            <PageHeader
                title="Dashboard"
                subtitle="Welcome back, Ayesha — here's what's happening today."
                breadcrumb={['Home', 'Dashboard']}
                extra={
                    <Segmented
                        options={['Today', 'This Week', 'This Month']}
                        value={range}
                        onChange={setRange}
                    />
                }
            />

            <Row gutter={[16, 16]}>
                {kpis.map((k) => (
                    <Col xs={24} sm={12} xl={6} key={k.key}>
                        <StatCard data={k} />
                    </Col>
                ))}
            </Row>

            <Row gutter={[16, 16]} className="mt-4">
                <Col xs={24} lg={16}>
                    <Card
                        title="Sales Overview"
                        variant="borderless"
                        className="shadow-card"
                        extra={<span className="text-xs text-gray-400">Rs (thousands)</span>}
                    >
                        <ResponsiveContainer width="100%" height={300}>
                            <AreaChart data={salesTrend}>
                                <defs>
                                    <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#c93a29" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#c93a29" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                                <XAxis dataKey="day" tickLine={false} axisLine={false} />
                                <YAxis
                                    tickLine={false}
                                    axisLine={false}
                                    tickFormatter={(v) => `${v / 1000}k`}
                                />
                                <Tooltip
                                    formatter={(v) => [`Rs ${v.toLocaleString()}`, 'Sales']}
                                    contentStyle={{ borderRadius: 10, border: '1px solid #eee' }}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="sales"
                                    stroke="#c93a29"
                                    strokeWidth={2.5}
                                    fill="url(#colorSales)"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </Card>
                </Col>

                <Col xs={24} lg={8}>
                    <Card title="Category Split" variant="borderless" className="shadow-card">
                        <ResponsiveContainer width="100%" height={220}>
                            <PieChart>
                                <Pie
                                    data={categorySplit}
                                    dataKey="value"
                                    nameKey="name"
                                    innerRadius={55}
                                    outerRadius={85}
                                    paddingAngle={3}
                                >
                                    {categorySplit.map((entry) => (
                                        <Cell key={entry.name} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip formatter={(v) => `${v}%`} />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="mt-2 space-y-2">
                            {categorySplit.map((c) => (
                                <div key={c.name} className="flex items-center justify-between text-sm">
                                    <span className="flex items-center gap-2 text-gray-600">
                                        <span
                                            className="inline-block h-2.5 w-2.5 rounded-full"
                                            style={{ background: c.color }}
                                        />
                                        {c.name}
                                    </span>
                                    <span className="font-semibold text-ink-800">{c.value}%</span>
                                </div>
                            ))}
                        </div>
                    </Card>
                </Col>
            </Row>

            <Row gutter={[16, 16]} className="mt-4">
                <Col xs={24} lg={12}>
                    <Card title="Orders by Hour" variant="borderless" className="shadow-card">
                        <ResponsiveContainer width="100%" height={260}>
                            <BarChart data={hourlyOrders}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                                <XAxis dataKey="hour" tickLine={false} axisLine={false} />
                                <YAxis tickLine={false} axisLine={false} />
                                <Tooltip
                                    contentStyle={{ borderRadius: 10, border: '1px solid #eee' }}
                                    cursor={{ fill: '#fef7f5' }}
                                />
                                <Bar dataKey="orders" fill="#f5a623" radius={[6, 6, 0, 0]} barSize={28} />
                            </BarChart>
                        </ResponsiveContainer>
                    </Card>
                </Col>

                <Col xs={24} lg={12}>
                    <Card
                        title="Top Selling Items"
                        variant="borderless"
                        className="shadow-card"
                        extra={
                            <Button type="link" onClick={() => navigate('/analytics')}>
                                View all
                            </Button>
                        }
                    >
                        <div className="space-y-4">
                            {topItems.map((item, i) => {
                                const max = topItems[0].sold
                                return (
                                    <div key={item.name}>
                                        <div className="mb-1 flex items-center justify-between text-sm">
                                            <span className="font-medium text-ink-800">
                                                {i + 1}. {item.name}
                                            </span>
                                            <span className="text-gray-500">{item.sold} sold</span>
                                        </div>
                                        <Progress
                                            percent={Math.round((item.sold / max) * 100)}
                                            showInfo={false}
                                            strokeColor={{ from: '#c93a29', to: '#f07a6b' }}
                                        />
                                    </div>
                                )
                            })}
                        </div>
                    </Card>
                </Col>
            </Row>

            <Row gutter={[16, 16]} className="mt-4">
                <Col xs={24}>
                    <Card title="Recent Activity" variant="borderless" className="shadow-card">
                        <List
                            dataSource={recentActivity}
                            renderItem={(item) => (
                                <List.Item>
                                    <List.Item.Meta
                                        avatar={
                                            <Avatar className="!bg-gray-50" icon={activityIcon[item.type]} />
                                        }
                                        title={<span className="text-sm text-ink-800">{item.text}</span>}
                                        description={<span className="text-xs">{item.time}</span>}
                                    />
                                    <Tag color={statusColor[item.type] || 'default'} className="capitalize">
                                        {item.type}
                                    </Tag>
                                </List.Item>
                            )}
                        />
                    </Card>
                </Col>
            </Row>
        </>
    )
}
