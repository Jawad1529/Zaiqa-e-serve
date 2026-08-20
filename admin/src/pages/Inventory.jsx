import { useMemo, useState } from 'react'
import {
    Card,
    Table,
    Tag,
    Progress,
    Button,
    Input,
    Row,
    Col,
    Statistic,
    Space,
    Alert,
} from 'antd'
import {
    SearchOutlined,
    PlusOutlined,
    WarningOutlined,
    ExportOutlined,
} from '@ant-design/icons'
import PageHeader from '../components/PageHeader.jsx'
import { inventory, statusColor } from '../data/dummyData.js'

export default function Inventory() {
    const [search, setSearch] = useState('')

    const data = useMemo(
        () =>
            inventory.filter(
                (i) =>
                    i.name.toLowerCase().includes(search.toLowerCase()) ||
                    i.supplier.toLowerCase().includes(search.toLowerCase())
            ),
        [search]
    )

    const lowCount = inventory.filter((i) => i.status !== 'ok').length
    const totalItems = inventory.length
    const criticalItems = inventory
        .filter((i) => i.status === 'critical')
        .map((i) => i.name)

    const columns = [
        {
            title: 'Item',
            dataIndex: 'name',
            render: (name, r) => (
                <div className="leading-tight">
                    <div className="font-medium text-ink-800">{name}</div>
                    <div className="text-[11px] text-gray-400">{r.id}</div>
                </div>
            ),
        },
        { title: 'Supplier', dataIndex: 'supplier', responsive: ['md'] },
        {
            title: 'Stock Level',
            dataIndex: 'inStock',
            render: (v, r) => {
                const pct = Math.min(100, Math.round((v / (r.reorder * 2)) * 100))
                const color =
                    r.status === 'critical'
                        ? '#e2503d'
                        : r.status === 'low'
                            ? '#f5a623'
                            : '#2b8a6b'
                return (
                    <div className="w-40">
                        <div className="mb-1 flex justify-between text-xs">
                            <span className="font-medium text-ink-800">
                                {v} {r.unit}
                            </span>
                            <span className="text-gray-400">reorder @ {r.reorder}</span>
                        </div>
                        <Progress percent={pct} showInfo={false} strokeColor={color} size="small" />
                    </div>
                )
            },
        },
        {
            title: 'Status',
            dataIndex: 'status',
            align: 'center',
            render: (s) => (
                <Tag color={statusColor[s]} className="capitalize">
                    {s === 'ok' ? 'In Stock' : s}
                </Tag>
            ),
            filters: [
                { text: 'In Stock', value: 'ok' },
                { text: 'Low', value: 'low' },
                { text: 'Critical', value: 'critical' },
            ],
            onFilter: (v, r) => r.status === v,
        },
        {
            title: 'Action',
            key: 'action',
            align: 'right',
            render: (_, r) => (
                <Button
                    size="small"
                    type={r.status === 'ok' ? 'default' : 'primary'}
                    ghost={r.status !== 'ok'}
                    danger={r.status === 'critical'}
                >
                    Restock
                </Button>
            ),
        },
    ]

    return (
        <>
            <PageHeader
                title="Inventory"
                subtitle="Monitor stock levels and get low-stock alerts automatically."
                breadcrumb={['Home', 'Inventory']}
                extra={
                    <Space>
                        <Button icon={<ExportOutlined />}>Export</Button>
                        <Button type="primary" icon={<PlusOutlined />}>
                            Add Stock
                        </Button>
                    </Space>
                }
            />

            {criticalItems.length > 0 && (
                <Alert
                    className="mb-4"
                    type="error"
                    showIcon
                    icon={<WarningOutlined />}
                    message="Critical stock alert"
                    description={`These items need immediate restocking: ${criticalItems.join(
                        ', '
                    )}.`}
                />
            )}

            <Row gutter={[16, 16]} className="mb-4">
                <Col xs={24} sm={8}>
                    <Card variant="borderless" className="shadow-card">
                        <Statistic title="Total Items Tracked" value={totalItems} />
                    </Card>
                </Col>
                <Col xs={24} sm={8}>
                    <Card variant="borderless" className="shadow-card">
                        <Statistic
                            title="Low / Critical"
                            value={lowCount}
                            valueStyle={{ color: '#f5a623' }}
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={8}>
                    <Card variant="borderless" className="shadow-card">
                        <Statistic
                            title="Suppliers"
                            value={new Set(inventory.map((i) => i.supplier)).size}
                            valueStyle={{ color: '#3b5bdb' }}
                        />
                    </Card>
                </Col>
            </Row>

            <Card variant="borderless" className="shadow-card">
                <div className="mb-4 flex justify-end">
                    <Input
                        allowClear
                        prefix={<SearchOutlined className="text-gray-400" />}
                        placeholder="Search items or suppliers"
                        className="lg:w-72"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
                <Table
                    rowKey="id"
                    columns={columns}
                    dataSource={data}
                    pagination={{ pageSize: 8, showSizeChanger: false }}
                    scroll={{ x: 640 }}
                />
            </Card>
        </>
    )
}
