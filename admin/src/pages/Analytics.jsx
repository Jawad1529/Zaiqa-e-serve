import { Card, Row, Col, Table, Segmented, Statistic } from 'antd'
import { useState } from 'react'
import {
    LineChart,
    Line,
    BarChart,
    Bar,
    ResponsiveContainer,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    Legend,
} from 'recharts'
import PageHeader from '../components/PageHeader.jsx'
import { salesTrend, topItems, categorySplit } from '../data/dummyData.js'

export default function Analytics() {
    const [range, setRange] = useState('This Week')

    const columns = [
        {
            title: 'Rank',
            key: 'rank',
            width: 60,
            render: (_, __, i) => (
                <span className="font-bold text-brand-600">#{i + 1}</span>
            ),
        },
        { title: 'Item', dataIndex: 'name' },
        {
            title: 'Units Sold',
            dataIndex: 'sold',
            sorter: (a, b) => a.sold - b.sold,
            render: (v) => v.toLocaleString(),
        },
        {
            title: 'Revenue',
            dataIndex: 'revenue',
            render: (v) => <span className="font-semibold">Rs {v.toLocaleString()}</span>,
            sorter: (a, b) => a.revenue - b.revenue,
        },
    ]

    return (
        <>
            <PageHeader
                title="Analytics"
                subtitle="Sales performance, trends, and product insights."
                breadcrumb={['Home', 'Analytics']}
                extra={
                    <Segmented
                        options={['This Week', 'This Month', 'This Year']}
                        value={range}
                        onChange={setRange}
                    />
                }
            />

            <Row gutter={[16, 16]} className="mb-4">
                <Col xs={24} sm={12} lg={6}>
                    <Card variant="borderless" className="shadow-card">
                        <Statistic title="Total Revenue" value={476000} prefix="Rs " />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card variant="borderless" className="shadow-card">
                        <Statistic title="Total Orders" value={1886} />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card variant="borderless" className="shadow-card">
                        <Statistic
                            title="Avg Order Value"
                            value={252}
                            prefix="Rs "
                            valueStyle={{ color: '#2b8a6b' }}
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card variant="borderless" className="shadow-card">
                        <Statistic
                            title="Food Waste Saved"
                            value={18}
                            suffix="%"
                            valueStyle={{ color: '#3b5bdb' }}
                        />
                    </Card>
                </Col>
            </Row>

            <Row gutter={[16, 16]}>
                <Col xs={24} lg={14}>
                    <Card title="Sales vs Orders" variant="borderless" className="shadow-card">
                        <ResponsiveContainer width="100%" height={320}>
                            <LineChart data={salesTrend}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                                <XAxis dataKey="day" tickLine={false} axisLine={false} />
                                <YAxis
                                    yAxisId="left"
                                    tickLine={false}
                                    axisLine={false}
                                    tickFormatter={(v) => `${v / 1000}k`}
                                />
                                <YAxis
                                    yAxisId="right"
                                    orientation="right"
                                    tickLine={false}
                                    axisLine={false}
                                />
                                <Tooltip contentStyle={{ borderRadius: 10, border: '1px solid #eee' }} />
                                <Legend />
                                <Line
                                    yAxisId="left"
                                    type="monotone"
                                    dataKey="sales"
                                    name="Sales (Rs)"
                                    stroke="#c93a29"
                                    strokeWidth={2.5}
                                    dot={{ r: 3 }}
                                />
                                <Line
                                    yAxisId="right"
                                    type="monotone"
                                    dataKey="orders"
                                    name="Orders"
                                    stroke="#3b5bdb"
                                    strokeWidth={2.5}
                                    dot={{ r: 3 }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </Card>
                </Col>

                <Col xs={24} lg={10}>
                    <Card title="Revenue by Category" variant="borderless" className="shadow-card">
                        <ResponsiveContainer width="100%" height={320}>
                            <BarChart data={categorySplit} layout="vertical" margin={{ left: 20 }}>
                                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#eee" />
                                <XAxis type="number" tickLine={false} axisLine={false} />
                                <YAxis
                                    type="category"
                                    dataKey="name"
                                    tickLine={false}
                                    axisLine={false}
                                    width={90}
                                />
                                <Tooltip
                                    formatter={(v) => `${v}%`}
                                    contentStyle={{ borderRadius: 10, border: '1px solid #eee' }}
                                    cursor={{ fill: '#fef7f5' }}
                                />
                                <Bar dataKey="value" fill="#c93a29" radius={[0, 6, 6, 0]} barSize={22} />
                            </BarChart>
                        </ResponsiveContainer>
                    </Card>
                </Col>
            </Row>

            <Card
                title="Best Performing Items"
                variant="borderless"
                className="mt-4 shadow-card"
            >
                <Table
                    rowKey="name"
                    columns={columns}
                    dataSource={topItems}
                    pagination={false}
                />
            </Card>
        </>
    )
}
