import { useMemo, useState } from 'react'
import {
    Card,
    Table,
    Tag,
    Input,
    Avatar,
    Button,
    Row,
    Col,
    Statistic,
    Drawer,
    Descriptions,
    Space,
    Modal,
    InputNumber,
    App,
} from 'antd'
import { SearchOutlined, UserOutlined, EyeOutlined, WalletOutlined } from '@ant-design/icons'
import PageHeader from '../components/PageHeader.jsx'
import { students as seedStudents, statusColor } from '../data/dummyData.js'

export default function Students() {
    const { message } = App.useApp()
    const [students, setStudents] = useState(seedStudents)
    const [search, setSearch] = useState('')
    const [selected, setSelected] = useState(null)
    const [topUpOpen, setTopUpOpen] = useState(false)
    const [amount, setAmount] = useState(500)

    const data = useMemo(
        () =>
            students.filter(
                (s) =>
                    s.name.toLowerCase().includes(search.toLowerCase()) ||
                    s.roll.toLowerCase().includes(search.toLowerCase())
            ),
        [students, search]
    )

    const totalSpent = students.reduce((s, x) => s + x.spent, 0)
    const activeCount = students.filter((s) => s.status === 'active').length

    const confirmTopUp = () => {
        if (!amount || amount <= 0) {
            message.error('Enter a valid amount')
            return
        }
        setStudents((prev) =>
            prev.map((s) =>
                s.id === selected.id
                    ? { ...s, walletBalance: s.walletBalance + amount }
                    : s
            )
        )
        setSelected((s) => ({ ...s, walletBalance: s.walletBalance + amount }))
        message.success(`Rs ${amount.toLocaleString()} added to ${selected.name}'s wallet`)
        setTopUpOpen(false)
    }

    const toggleStatus = () => {
        const next = selected.status === 'active' ? 'suspended' : 'active'
        setStudents((prev) =>
            prev.map((s) => (s.id === selected.id ? { ...s, status: next } : s))
        )
        setSelected((s) => ({ ...s, status: next }))
        message.success(
            next === 'active' ? 'Account reactivated' : 'Account suspended'
        )
    }

    const columns = [
        {
            title: 'Student',
            dataIndex: 'name',
            render: (name, r) => (
                <div className="flex items-center gap-3">
                    <Avatar style={{ background: '#3b5bdb' }} icon={<UserOutlined />}>
                        {name[0]}
                    </Avatar>
                    <div className="leading-tight">
                        <div className="font-medium text-ink-800">{name}</div>
                        <div className="text-[11px] text-gray-400">{r.roll}</div>
                    </div>
                </div>
            ),
        },
        { title: 'Department', dataIndex: 'dept', responsive: ['md'] },
        {
            title: 'Orders',
            dataIndex: 'orders',
            align: 'center',
            sorter: (a, b) => a.orders - b.orders,
        },
        {
            title: 'Total Spent',
            dataIndex: 'spent',
            render: (v) => <span className="font-semibold">Rs {v.toLocaleString()}</span>,
            sorter: (a, b) => a.spent - b.spent,
        },
        {
            title: 'Wallet',
            dataIndex: 'walletBalance',
            render: (v) => (
                <Tag color={v > 0 ? 'green' : 'default'}>Rs {v.toLocaleString()}</Tag>
            ),
        },
        {
            title: 'Status',
            dataIndex: 'status',
            render: (s) => (
                <Tag color={statusColor[s]} className="capitalize">
                    {s}
                </Tag>
            ),
        },
        {
            title: '',
            key: 'action',
            width: 48,
            render: (_, r) => (
                <Button
                    type="text"
                    icon={<EyeOutlined />}
                    onClick={() => setSelected(r)}
                />
            ),
        },
    ]

    return (
        <>
            <PageHeader
                title="Students"
                subtitle="View student profiles, order history, and wallet balances."
                breadcrumb={['Home', 'Students']}
            />

            <Row gutter={[16, 16]} className="mb-4">
                <Col xs={24} sm={8}>
                    <Card variant="borderless" className="shadow-card">
                        <Statistic title="Registered Students" value={students.length} />
                    </Card>
                </Col>
                <Col xs={24} sm={8}>
                    <Card variant="borderless" className="shadow-card">
                        <Statistic
                            title="Active"
                            value={activeCount}
                            valueStyle={{ color: '#2b8a6b' }}
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={8}>
                    <Card variant="borderless" className="shadow-card">
                        <Statistic title="Lifetime Revenue" value={totalSpent} prefix="Rs " />
                    </Card>
                </Col>
            </Row>

            <Card variant="borderless" className="shadow-card">
                <div className="mb-4 flex justify-end">
                    <Input
                        allowClear
                        prefix={<SearchOutlined className="text-gray-400" />}
                        placeholder="Search by name or roll number"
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
                    scroll={{ x: 680 }}
                />
            </Card>

            <Drawer
                title="Student Profile"
                width={420}
                open={!!selected}
                onClose={() => setSelected(null)}
            >
                {selected && (
                    <>
                        <div className="mb-6 flex flex-col items-center text-center">
                            <Avatar size={72} style={{ background: '#3b5bdb' }} icon={<UserOutlined />}>
                                {selected.name[0]}
                            </Avatar>
                            <h3 className="mt-3 text-lg font-bold text-ink-900">{selected.name}</h3>
                            <Tag color={statusColor[selected.status]} className="capitalize">
                                {selected.status}
                            </Tag>
                        </div>
                        <Descriptions column={1} bordered size="small">
                            <Descriptions.Item label="Roll No">{selected.roll}</Descriptions.Item>
                            <Descriptions.Item label="Department">{selected.dept}</Descriptions.Item>
                            <Descriptions.Item label="Total Orders">{selected.orders}</Descriptions.Item>
                            <Descriptions.Item label="Total Spent">
                                Rs {selected.spent.toLocaleString()}
                            </Descriptions.Item>
                            <Descriptions.Item label="Wallet Balance">
                                Rs {selected.walletBalance.toLocaleString()}
                            </Descriptions.Item>
                        </Descriptions>
                        <Space className="mt-6 w-full" direction="vertical">
                            <Button
                                type="primary"
                                block
                                icon={<WalletOutlined />}
                                onClick={() => {
                                    setAmount(500)
                                    setTopUpOpen(true)
                                }}
                            >
                                Top up wallet
                            </Button>
                            <Button
                                block
                                danger={selected.status === 'active'}
                                onClick={toggleStatus}
                            >
                                {selected.status === 'active' ? 'Suspend account' : 'Reactivate account'}
                            </Button>
                        </Space>
                    </>
                )}
            </Drawer>

            <Modal
                open={topUpOpen}
                title="Top up wallet"
                okText="Add funds"
                onOk={confirmTopUp}
                onCancel={() => setTopUpOpen(false)}
                destroyOnClose
            >
                {selected && (
                    <div className="mt-4">
                        <p className="mb-2 text-sm text-gray-500">
                            Adding funds to <span className="font-semibold text-ink-800">{selected.name}</span>'s
                            wallet. Current balance: Rs {selected.walletBalance.toLocaleString()}
                        </p>
                        <InputNumber
                            autoFocus
                            min={1}
                            className="w-full"
                            value={amount}
                            onChange={setAmount}
                            prefix="Rs "
                            placeholder="Enter amount"
                        />
                        <div className="mt-3 flex gap-2">
                            {[100, 500, 1000, 2000].map((v) => (
                                <Button key={v} size="small" onClick={() => setAmount(v)}>
                                    +{v}
                                </Button>
                            ))}
                        </div>
                    </div>
                )}
            </Modal>
        </>
    )
}
