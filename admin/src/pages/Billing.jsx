import { useMemo, useState } from 'react'
import {
    Card,
    Table,
    Tag,
    Input,
    Button,
    Row,
    Col,
    Statistic,
    Space,
    DatePicker,
} from 'antd'
import {
    SearchOutlined,
    PrinterOutlined,
    DownloadOutlined,
    FileTextOutlined,
} from '@ant-design/icons'
import PageHeader from '../components/PageHeader.jsx'
import { orders } from '../data/dummyData.js'

// Build invoices from orders
const invoices = orders.map((o, i) => ({
    invoiceNo: `INV-${9000 + i}`,
    order: o.id,
    customer: o.customer,
    amount: o.total,
    tax: Math.round(o.total * 0.05),
    method: o.method,
    paid: o.status !== 'cancelled',
    date: o.date,
}))

export default function Billing() {
    const [search, setSearch] = useState('')

    const data = useMemo(
        () =>
            invoices.filter(
                (i) =>
                    i.invoiceNo.toLowerCase().includes(search.toLowerCase()) ||
                    i.customer.toLowerCase().includes(search.toLowerCase())
            ),
        [search]
    )

    const totalBilled = invoices.reduce((s, i) => s + i.amount + i.tax, 0)
    const paidCount = invoices.filter((i) => i.paid).length
    const pending = invoices.filter((i) => !i.paid).reduce((s, i) => s + i.amount, 0)

    const columns = [
        {
            title: 'Invoice',
            dataIndex: 'invoiceNo',
            render: (v) => (
                <span className="flex items-center gap-2 font-semibold text-brand-600">
                    <FileTextOutlined /> {v}
                </span>
            ),
        },
        { title: 'Order', dataIndex: 'order' },
        { title: 'Customer', dataIndex: 'customer', responsive: ['md'] },
        {
            title: 'Amount',
            dataIndex: 'amount',
            render: (v, r) => (
                <div className="leading-tight">
                    <div className="font-semibold">Rs {(v + r.tax).toLocaleString()}</div>
                    <div className="text-[11px] text-gray-400">incl. Rs {r.tax} tax</div>
                </div>
            ),
        },
        {
            title: 'Method',
            dataIndex: 'method',
            render: (m) => <Tag>{m}</Tag>,
        },
        {
            title: 'Status',
            dataIndex: 'paid',
            render: (paid) => (
                <Tag color={paid ? 'green' : 'red'}>{paid ? 'Paid' : 'Unpaid'}</Tag>
            ),
        },
        { title: 'Date', dataIndex: 'date', responsive: ['lg'] },
        {
            title: '',
            key: 'action',
            render: () => (
                <Space>
                    <Button type="text" size="small" icon={<PrinterOutlined />} />
                    <Button type="text" size="small" icon={<DownloadOutlined />} />
                </Space>
            ),
        },
    ]

    return (
        <>
            <PageHeader
                title="Billing & Invoices"
                subtitle="Generate, track, and export cafeteria invoices."
                breadcrumb={['Home', 'Billing']}
                extra={
                    <Space>
                        <DatePicker.RangePicker />
                        <Button type="primary" icon={<DownloadOutlined />}>
                            Export All
                        </Button>
                    </Space>
                }
            />

            <Row gutter={[16, 16]} className="mb-4">
                <Col xs={24} sm={8}>
                    <Card variant="borderless" className="shadow-card">
                        <Statistic title="Total Billed" value={totalBilled} prefix="Rs " />
                    </Card>
                </Col>
                <Col xs={24} sm={8}>
                    <Card variant="borderless" className="shadow-card">
                        <Statistic
                            title="Paid Invoices"
                            value={paidCount}
                            suffix={`/ ${invoices.length}`}
                            valueStyle={{ color: '#2b8a6b' }}
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={8}>
                    <Card variant="borderless" className="shadow-card">
                        <Statistic
                            title="Pending Amount"
                            value={pending}
                            prefix="Rs "
                            valueStyle={{ color: '#e2503d' }}
                        />
                    </Card>
                </Col>
            </Row>

            <Card variant="borderless" className="shadow-card">
                <div className="mb-4 flex justify-end">
                    <Input
                        allowClear
                        prefix={<SearchOutlined className="text-gray-400" />}
                        placeholder="Search invoice or customer"
                        className="lg:w-72"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
                <Table
                    rowKey="invoiceNo"
                    columns={columns}
                    dataSource={data}
                    pagination={{ pageSize: 8, showSizeChanger: false }}
                    scroll={{ x: 720 }}
                />
            </Card>
        </>
    )
}
