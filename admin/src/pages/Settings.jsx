import {
    Card,
    Row,
    Col,
    Form,
    Input,
    Button,
    Switch,
    Avatar,
    Divider,
    Select,
    TimePicker,
    App,
    Tabs,
} from 'antd'
import { UserOutlined, SaveOutlined } from '@ant-design/icons'
import PageHeader from '../components/PageHeader.jsx'
import { useAuth } from '../context/AuthContext.jsx'

function ProfileTab() {
    const { user } = useAuth()
    const { message } = App.useApp()
    return (
        <Row gutter={[24, 24]}>
            <Col xs={24} md={8}>
                <Card variant="borderless" className="text-center shadow-card">
                    <Avatar size={96} style={{ background: '#c93a29' }} icon={<UserOutlined />}>
                        {user?.name?.[0]}
                    </Avatar>
                    <h3 className="mt-4 text-lg font-bold text-ink-900">{user?.name}</h3>
                    <p className="text-sm text-gray-400">{user?.role}</p>
                    <Button className="mt-4" block>
                        Change Photo
                    </Button>
                </Card>
            </Col>
            <Col xs={24} md={16}>
                <Card title="Personal Information" variant="borderless" className="shadow-card">
                    <Form
                        layout="vertical"
                        initialValues={{
                            name: user?.name,
                            email: user?.email,
                            phone: '+92 300 1234567',
                            role: user?.role,
                        }}
                        onFinish={() => message.success('Profile updated')}
                    >
                        <Row gutter={16}>
                            <Col xs={24} sm={12}>
                                <Form.Item name="name" label="Full name">
                                    <Input />
                                </Form.Item>
                            </Col>
                            <Col xs={24} sm={12}>
                                <Form.Item name="email" label="Email">
                                    <Input />
                                </Form.Item>
                            </Col>
                            <Col xs={24} sm={12}>
                                <Form.Item name="phone" label="Phone">
                                    <Input />
                                </Form.Item>
                            </Col>
                            <Col xs={24} sm={12}>
                                <Form.Item name="role" label="Role">
                                    <Input disabled />
                                </Form.Item>
                            </Col>
                        </Row>
                        <Button type="primary" htmlType="submit" icon={<SaveOutlined />}>
                            Save changes
                        </Button>
                    </Form>
                </Card>
            </Col>
        </Row>
    )
}

function CafeteriaTab() {
    const { message } = App.useApp()
    return (
        <Card title="Cafeteria Settings" variant="borderless" className="shadow-card">
            <Form
                layout="vertical"
                initialValues={{ name: 'BIS Zaiqa-e-Serve', currency: 'PKR', tax: 5 }}
                onFinish={() => message.success('Settings saved')}
            >
                <Row gutter={16}>
                    <Col xs={24} sm={12}>
                        <Form.Item name="name" label="Cafeteria name">
                            <Input />
                        </Form.Item>
                    </Col>
                    <Col xs={24} sm={12}>
                        <Form.Item name="currency" label="Currency">
                            <Select
                                options={[
                                    { value: 'PKR', label: 'PKR (Rs)' },
                                    { value: 'USD', label: 'USD ($)' },
                                ]}
                            />
                        </Form.Item>
                    </Col>
                    <Col xs={24} sm={12}>
                        <Form.Item name="tax" label="Tax rate (%)">
                            <Input type="number" />
                        </Form.Item>
                    </Col>
                    <Col xs={24} sm={12}>
                        <Form.Item label="Operating hours">
                            <TimePicker.RangePicker use12Hours format="h:mm a" className="w-full" />
                        </Form.Item>
                    </Col>
                </Row>
                <Button type="primary" htmlType="submit" icon={<SaveOutlined />}>
                    Save settings
                </Button>
            </Form>
        </Card>
    )
}

function NotificationRow({ title, desc, defaultChecked }) {
    return (
        <div className="flex items-center justify-between py-3">
            <div>
                <div className="font-medium text-ink-800">{title}</div>
                <div className="text-sm text-gray-400">{desc}</div>
            </div>
            <Switch defaultChecked={defaultChecked} />
        </div>
    )
}

function NotificationsTab() {
    return (
        <Card title="Notification Preferences" variant="borderless" className="shadow-card">
            <NotificationRow
                title="Low stock alerts"
                desc="Get notified when inventory items fall below reorder level."
                defaultChecked
            />
            <Divider className="!my-0" />
            <NotificationRow
                title="New order notifications"
                desc="Real-time alerts for every incoming order."
                defaultChecked
            />
            <Divider className="!my-0" />
            <NotificationRow
                title="Daily sales summary"
                desc="Receive an end-of-day report via email."
                defaultChecked
            />
            <Divider className="!my-0" />
            <NotificationRow
                title="Marketing updates"
                desc="Occasional product news and tips."
            />
        </Card>
    )
}

export default function Settings() {
    return (
        <>
            <PageHeader
                title="Settings"
                subtitle="Manage your profile, cafeteria configuration, and preferences."
                breadcrumb={['Home', 'Settings']}
            />
            <Tabs
                items={[
                    { key: 'profile', label: 'Profile', children: <ProfileTab /> },
                    { key: 'cafeteria', label: 'Cafeteria', children: <CafeteriaTab /> },
                    {
                        key: 'notifications',
                        label: 'Notifications',
                        children: <NotificationsTab />,
                    },
                ]}
            />
        </>
    )
}
