import { useMemo, useState } from 'react'
import {
    Card,
    Row,
    Col,
    Tag,
    Button,
    Input,
    Segmented,
    Rate,
    Modal,
    Form,
    InputNumber,
    Select,
    Switch,
    App,
    Empty,
    Dropdown,
} from 'antd'
import {
    PlusOutlined,
    SearchOutlined,
    EditOutlined,
    DeleteOutlined,
    MoreOutlined,
    FireOutlined,
    MinusCircleOutlined,
} from '@ant-design/icons'
import PageHeader from '../components/PageHeader.jsx'
import { menuItems as seed, statusColor } from '../data/dummyData.js'

const categories = ['All', 'Main Course', 'Beverages', 'Snacks', 'Desserts']

export default function Menu() {
    const { message, modal } = App.useApp()
    const [items, setItems] = useState(seed)
    const [cat, setCat] = useState('All')
    const [search, setSearch] = useState('')
    const [open, setOpen] = useState(false)
    const [editing, setEditing] = useState(null)
    const [form] = Form.useForm()

    const data = useMemo(
        () =>
            items.filter((i) => {
                const mc = cat === 'All' || i.category === cat
                const ms = i.name.toLowerCase().includes(search.toLowerCase())
                return mc && ms
            }),
        [items, cat, search]
    )

    const openAdd = () => {
        setEditing(null)
        form.resetFields()
        form.setFieldsValue({
            category: 'Main Course',
            veg: false,
            status: 'available',
            nutrition: [],
        })
        setOpen(true)
    }

    const openEdit = (item) => {
        setEditing(item)
        form.setFieldsValue(item)
        setOpen(true)
    }

    const onSubmit = async () => {
        const values = await form.validateFields()
        if (editing) {
            setItems((prev) =>
                prev.map((i) => (i.id === editing.id ? { ...i, ...values } : i))
            )
            message.success('Item updated')
        } else {
            setItems((prev) => [
                {
                    ...values,
                    id: `ITM-${Math.floor(Math.random() * 9000 + 1000)}`,
                    rating: 4.5,
                    image: '🍽️',
                },
                ...prev,
            ])
            message.success('Item added to menu')
        }
        setOpen(false)
    }

    const remove = (item) => {
        modal.confirm({
            title: `Delete "${item.name}"?`,
            content: 'This action cannot be undone.',
            okText: 'Delete',
            okButtonProps: { danger: true },
            onOk: () => {
                setItems((prev) => prev.filter((i) => i.id !== item.id))
                message.success('Item removed')
            },
        })
    }

    return (
        <>
            <PageHeader
                title="Menu Management"
                subtitle="Add, edit, and manage food items with nutrition details."
                breadcrumb={['Home', 'Menu']}
                extra={
                    <Button type="primary" icon={<PlusOutlined />} onClick={openAdd}>
                        Add Item
                    </Button>
                }
            />

            <div className="mb-5 flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
                <Segmented options={categories} value={cat} onChange={setCat} />
                <Input
                    allowClear
                    prefix={<SearchOutlined className="text-gray-400" />}
                    placeholder="Search menu items"
                    className="lg:w-72"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            {data.length === 0 ? (
                <Empty description="No items found" className="py-16" />
            ) : (
                <Row gutter={[16, 16]}>
                    {data.map((item) => (
                        <Col xs={24} sm={12} lg={8} xl={6} key={item.id}>
                            <Card
                                variant="borderless"
                                className="h-full shadow-card transition hover:-translate-y-1 hover:shadow-soft"
                                styles={{ body: { padding: 16 } }}
                            >
                                <div className="mb-3 flex items-start justify-between">
                                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-50 to-accent-50 text-4xl">
                                        {item.image}
                                    </div>
                                    <Dropdown
                                        trigger={['click']}
                                        menu={{
                                            items: [
                                                {
                                                    key: 'edit',
                                                    icon: <EditOutlined />,
                                                    label: 'Edit',
                                                    onClick: () => openEdit(item),
                                                },
                                                {
                                                    key: 'delete',
                                                    icon: <DeleteOutlined />,
                                                    label: 'Delete',
                                                    danger: true,
                                                    onClick: () => remove(item),
                                                },
                                            ],
                                        }}
                                    >
                                        <Button type="text" size="small" icon={<MoreOutlined />} />
                                    </Dropdown>
                                </div>

                                <div className="mb-1 flex items-center gap-2">
                                    <h3 className="text-base font-bold text-ink-900">{item.name}</h3>
                                    <span
                                        className={`h-2.5 w-2.5 rounded-full border ${item.veg ? 'border-green-500' : 'border-red-500'
                                            }`}
                                    >
                                        <span
                                            className={`block h-full w-full scale-50 rounded-full ${item.veg ? 'bg-green-500' : 'bg-red-500'
                                                }`}
                                        />
                                    </span>
                                </div>

                                <div className="mb-2 flex items-center gap-2">
                                    <Tag color="default" className="!m-0">
                                        {item.category}
                                    </Tag>
                                    <Tag color={statusColor[item.status]} className="!m-0 capitalize">
                                        {item.status === 'out' ? 'Out of stock' : item.status}
                                    </Tag>
                                </div>

                                <div className="mb-3 flex items-center gap-1 text-xs text-gray-500">
                                    <FireOutlined className="text-orange-400" />
                                    {item.calories} kcal · {item.protein}g protein
                                </div>

                                {item.nutrition?.length > 0 && (
                                    <div className="mb-3 flex flex-wrap gap-1">
                                        {item.nutrition.map((n, idx) => (
                                            <Tag key={idx} className="!m-0 text-[11px]">
                                                {n.label}: {n.value}
                                            </Tag>
                                        ))}
                                    </div>
                                )}

                                <div className="flex items-center justify-between">
                                    <Rate disabled allowHalf defaultValue={item.rating} className="!text-sm" />
                                    <span className="text-xs text-gray-400">{item.rating}</span>
                                </div>

                                <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-3">
                                    <span className="text-lg font-extrabold text-brand-600">
                                        Rs {item.price}
                                    </span>
                                    <span className="text-xs text-gray-500">Stock: {item.stock}</span>
                                </div>
                            </Card>
                        </Col>
                    ))}
                </Row>
            )}

            <Modal
                open={open}
                title={editing ? 'Edit Menu Item' : 'Add Menu Item'}
                okText={editing ? 'Save changes' : 'Add item'}
                onOk={onSubmit}
                onCancel={() => setOpen(false)}
                destroyOnClose
            >
                <Form form={form} layout="vertical" className="mt-4">
                    <Form.Item name="name" label="Item name" rules={[{ required: true }]}>
                        <Input placeholder="e.g. Chicken Biryani" />
                    </Form.Item>
                    <Row gutter={12}>
                        <Col span={12}>
                            <Form.Item name="category" label="Category" rules={[{ required: true }]}>
                                <Select
                                    options={categories
                                        .filter((c) => c !== 'All')
                                        .map((c) => ({ value: c, label: c }))}
                                />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item name="status" label="Status">
                                <Select
                                    options={[
                                        { value: 'available', label: 'Available' },
                                        { value: 'low', label: 'Low stock' },
                                        { value: 'out', label: 'Out of stock' },
                                    ]}
                                />
                            </Form.Item>
                        </Col>
                    </Row>
                    <Row gutter={12}>
                        <Col span={8}>
                            <Form.Item name="price" label="Price (Rs)" rules={[{ required: true }]}>
                                <InputNumber min={0} className="w-full" />
                            </Form.Item>
                        </Col>
                        <Col span={8}>
                            <Form.Item name="calories" label="Calories">
                                <InputNumber min={0} className="w-full" />
                            </Form.Item>
                        </Col>
                        <Col span={8}>
                            <Form.Item name="protein" label="Protein (g)">
                                <InputNumber min={0} className="w-full" />
                            </Form.Item>
                        </Col>
                    </Row>
                    <Row gutter={12}>
                        <Col span={12}>
                            <Form.Item name="stock" label="Stock quantity" rules={[{ required: true }]}>
                                <InputNumber min={0} className="w-full" />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item name="veg" label="Vegetarian" valuePropName="checked">
                                <Switch />
                            </Form.Item>
                        </Col>
                    </Row>

                    <div className="mb-2 text-sm font-medium text-ink-800">Nutrition facts</div>
                    <Form.List name="nutrition">
                        {(fields, { add, remove }) => (
                            <div className="flex flex-col gap-2">
                                {fields.map(({ key, name, ...rest }) => (
                                    <Row gutter={8} key={key} align="middle">
                                        <Col span={11}>
                                            <Form.Item
                                                {...rest}
                                                name={[name, 'label']}
                                                className="!mb-0"
                                                rules={[{ required: true, message: 'Label' }]}
                                            >
                                                <Input placeholder="e.g. Carbs" />
                                            </Form.Item>
                                        </Col>
                                        <Col span={11}>
                                            <Form.Item
                                                {...rest}
                                                name={[name, 'value']}
                                                className="!mb-0"
                                                rules={[{ required: true, message: 'Value' }]}
                                            >
                                                <Input placeholder="e.g. 45g" />
                                            </Form.Item>
                                        </Col>
                                        <Col span={2} className="text-center">
                                            <MinusCircleOutlined
                                                className="cursor-pointer text-gray-400 hover:text-red-500"
                                                onClick={() => remove(name)}
                                            />
                                        </Col>
                                    </Row>
                                ))}
                                <Button
                                    type="dashed"
                                    onClick={() => add()}
                                    icon={<PlusOutlined />}
                                    block
                                >
                                    Add nutrition fact
                                </Button>
                            </div>
                        )}
                    </Form.List>
                </Form>
            </Modal>
        </>
    )
}
