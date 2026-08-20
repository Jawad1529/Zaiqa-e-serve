import { useMemo, useState } from 'react'
import {
    Card,
    Table,
    Tag,
    Input,
    Segmented,
    Button,
    Space,
    Avatar,
    Dropdown,
    Row,
    Col,
    Statistic,
    Select,
    App,
} from 'antd'
import {
    SearchOutlined,
    MoreOutlined,
    ReloadOutlined,
    ExportOutlined,
    UserOutlined,
} from '@ant-design/icons'
import PageHeader from '../components/PageHeader.jsx'
import { orders as seedOrders, statusColor } from '../data/dummyData.js'

const filters = ['All', 'Preparing', 'Ready', 'Completed', 'Cancelled']
const statusOptions = ['preparing', 'ready', 'completed', 'cancelled']

export default function Orders() {
    const { message } = App.useApp()
    const [orders, setOrders] = useState(seedOrders)
    const [filter, setFilter] = useState('All')
    const [search, setSearch] = useState('')

    const changeStatus = (id, status) => {
        setOrders((prev) =>
            prev.map((o) => (o.id === id ? { ...o, status } : o))
        )
        message.success(`Order ${id} marked as ${status}`)
    }

    const data = useMemo(() => {
        return orders.filter((o) => {
            const matchFilter =
                filter === 'All' || o.status === filter.toLowerCase()
            const matchSearch =
                o.id.toLowerCase().includes(search.toLowerCase()) ||
                o.customer.toLowerCase().includes(search.toLowerCase())
            return matchFilter && matchSearch
        })
    }, [filter, search])

    const summary = useMemo(() => {
        const total = orders.reduce((s, o) => s + o.total, 0)
        const completed = orders.filter((o) => o.status === 'completed').length
        const active = orders.filter((o) =>
            ['preparing', 'ready'].includes(o.status)
        ).length
        return { total, completed, active }
    }, [orders])

    const columns = [
        {
            title: 'Order ID',
            dataIndex: 'id',
            render: (id) => <span className="font-semibold text-brand-600">{id}</span>,
        },
        {
            title: 'Customer',
            dataIndex: 'customer',
            render: (name, r) => (
                <div className="flex items-center gap-2">
                    <Avatar size="small" style={{ background: '#c93a29' }} icon={<UserOutlined />}>
                        {name[0]}
                    </Avatar>
                    <div className="leading-tight">
                        <div className="text-sm font-medium text-ink-800">{name}</div>
                        <div className="text-[11px] text-gray-400">{r.roll}</div>
                    </div>
                </div>
            ),
        },
        { title: 'Items', dataIndex: 'items', align: 'center' },
        {
            title: 'Total',
            dataIndex: 'total',
            render: (t) => <span className="font-semibold">Rs {t.toLocaleString()}</span>,
            sorter: (a, b) => a.total - b.total,
        },
        {
            title: 'Payment',
            dataIndex: 'method',
            render: (m) => <Tag>{m}</Tag>,
        },
        {
            title: 'Status',
            dataIndex: 'status',
            render: (s, r) => (
                <Select
                    size="small"
                    value={s}
                    variant="borderless"
                    className="w-32"
                    onChange={(val) => changeStatus(r.id, val)}
                    options={statusOptions.map((v) => ({
                        value: v,
                        label: (
                            <Tag color={statusColor[v]} className="capitalize !m-0">
                                {v}
                            </Tag>
                        ),
                    }))}
                />
            ),
            filters: filters
                .filter((f) => f !== 'All')
                .map((f) => ({ text: f, value: f.toLowerCase() })),
            onFilter: (v, r) => r.status === v,
        },
        { title: 'Placed', dataIndex: 'time', responsive: ['md'] },
        {
            title: '',
            key: 'actions',
            width: 48,
            render: (_, r) => (
                <Dropdown
                    menu={{
                        items: [
                            { key: 'view', label: 'View details' },
                            { key: 'print', label: 'Print receipt' },
                            { type: 'divider' },
                            {
                                key: 'status',
                                label: 'Mark as',
                                children: statusOptions.map((s) => ({
                                    key: s,
                                    label: <span className="capitalize">{s}</span>,
                                    disabled: r.status === s,
                                    onClick: () => changeStatus(r.id, s),
                                })),
                            },
                        ],
                    }}
                    trigger={['click']}
                >
                    <Button type="text" icon={<MoreOutlined />} />
                </Dropdown>
            ),
        },
    ]

    return (
        <>
            <PageHeader
                title="Orders"
                subtitle="Track and manage all cafeteria orders in real time."
                breadcrumb={['Home', 'Orders']}
                extra={
                    <Space>
                        <Button icon={<ReloadOutlined />}>Refresh</Button>
                        <Button type="primary" icon={<ExportOutlined />}>
                            Export
                        </Button>
                    </Space>
                }
            />

            <Row gutter={[16, 16]} className="mb-4">
                <Col xs={24} sm={8}>
                    <Card variant="borderless" className="shadow-card">
                        <Statistic title="Total Sales (today)" value={summary.total} prefix="Rs " />
                    </Card>
                </Col>
                <Col xs={24} sm={8}>
                    <Card variant="borderless" className="shadow-card">
                        <Statistic
                            title="Active Orders"
                            value={summary.active}
                            valueStyle={{ color: '#f5a623' }}
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={8}>
                    <Card variant="borderless" className="shadow-card">
                        <Statistic
                            title="Completed"
                            value={summary.completed}
                            valueStyle={{ color: '#2b8a6b' }}
                        />
                    </Card>
                </Col>
            </Row>

            <Card variant="borderless" className="shadow-card">
                <div className="mb-4 flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
                    <Segmented options={filters} value={filter} onChange={setFilter} />
                    <Input
                        allowClear
                        prefix={<SearchOutlined className="text-gray-400" />}
                        placeholder="Search by order ID or customer"
                        className="lg:w-72"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <Table
                    rowKey="id"
                    columns={columns}
                    dataSource={data}
                    pagination={{ pageSize: 6, showSizeChanger: false }}
                    scroll={{ x: 720 }}
                />
            </Card>
        </>
    )
}
