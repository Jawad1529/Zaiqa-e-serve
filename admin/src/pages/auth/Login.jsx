import { useState } from 'react'
import { Form, Input, Button, Checkbox, Divider, App } from 'antd'
import {
    MailOutlined,
    LockOutlined,
    GoogleOutlined,
    WindowsOutlined,
} from '@ant-design/icons'
import { Link, useNavigate } from 'react-router-dom'
import AuthShell from './AuthShell.jsx'
import { useAuth } from '../../context/AuthContext.jsx'

export default function Login() {
    const { login } = useAuth()
    const navigate = useNavigate()
    const { message } = App.useApp()
    const [loading, setLoading] = useState(false)

    const onFinish = async (values) => {
        setLoading(true)
        try {
            await login(values)
            message.success('Welcome back to Zaiqa-e-Serve!')
            navigate('/')
        } catch {
            message.error('Login failed. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <AuthShell>
            <div className="mb-8">
                <h1 className="text-2xl font-extrabold text-ink-900">Welcome back 👋</h1>
                <p className="mt-1 text-sm text-gray-500">
                    Sign in to your admin account to continue.
                </p>
            </div>

            <Form
                layout="vertical"
                onFinish={onFinish}
                requiredMark={false}
                initialValues={{ email: 'admin@zaiqaserve.edu', remember: true }}
            >
                <Form.Item
                    name="email"
                    label="Email address"
                    rules={[
                        { required: true, message: 'Please enter your email' },
                        { type: 'email', message: 'Enter a valid email' },
                    ]}
                >
                    <Input
                        size="large"
                        prefix={<MailOutlined className="text-gray-400" />}
                        placeholder="you@zaiqaserve.edu"
                    />
                </Form.Item>

                <Form.Item
                    name="password"
                    label="Password"
                    rules={[{ required: true, message: 'Please enter your password' }]}
                >
                    <Input.Password
                        size="large"
                        prefix={<LockOutlined className="text-gray-400" />}
                        placeholder="••••••••"
                    />
                </Form.Item>

                <div className="mb-4 flex items-center justify-between">
                    <Form.Item name="remember" valuePropName="checked" noStyle>
                        <Checkbox>Remember me</Checkbox>
                    </Form.Item>
                    <Link
                        to="/forgot-password"
                        className="text-sm font-medium text-brand-600 hover:text-brand-700"
                    >
                        Forgot password?
                    </Link>
                </div>

                <Button
                    type="primary"
                    htmlType="submit"
                    size="large"
                    block
                    loading={loading}
                >
                    Sign in
                </Button>
            </Form>

            <Divider plain className="!text-gray-400">
                or continue with
            </Divider>

            <div className="grid grid-cols-2 gap-3">
                <Button size="large" icon={<GoogleOutlined />}>
                    Google
                </Button>
                <Button size="large" icon={<WindowsOutlined />}>
                    Microsoft
                </Button>
            </div>

            <p className="mt-8 text-center text-sm text-gray-500">
                Don&apos;t have an account?{' '}
                <Link
                    to="/register"
                    className="font-semibold text-brand-600 hover:text-brand-700"
                >
                    Request access
                </Link>
            </p>
        </AuthShell>
    )
}
