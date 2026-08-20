import { useState } from 'react'
import { Form, Input, Button, App } from 'antd'
import {
    MailOutlined,
    LockOutlined,
    UserOutlined,
    IdcardOutlined,
} from '@ant-design/icons'
import { Link, useNavigate } from 'react-router-dom'
import AuthShell from './AuthShell.jsx'
import { useAuth } from '../../context/AuthContext.jsx'

export default function Register() {
    const { register } = useAuth()
    const navigate = useNavigate()
    const { message } = App.useApp()
    const [loading, setLoading] = useState(false)

    const onFinish = async (values) => {
        setLoading(true)
        try {
            await register(values)
            message.success('Account created! Welcome 🎉')
            navigate('/')
        } catch {
            message.error('Registration failed. Try again.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <AuthShell>
            <div className="mb-6">
                <h1 className="text-2xl font-extrabold text-ink-900">
                    Create your account
                </h1>
                <p className="mt-1 text-sm text-gray-500">
                    Join and start ordering in seconds.
                </p>
            </div>

            <Form layout="vertical" onFinish={onFinish} requiredMark={false}>
                <Form.Item
                    name="name"
                    label="Full name"
                    rules={[{ required: true, message: 'Please enter your name' }]}
                >
                    <Input
                        size="large"
                        prefix={<UserOutlined className="text-gray-400" />}
                        placeholder="e.g. Hamza Ali"
                    />
                </Form.Item>

                <Form.Item
                    name="roll"
                    label="Roll number"
                    rules={[{ required: true, message: 'Please enter your roll number' }]}
                >
                    <Input
                        size="large"
                        prefix={<IdcardOutlined className="text-gray-400" />}
                        placeholder="e.g. BSCS-F24-000"
                    />
                </Form.Item>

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
                        placeholder="you@student.edu"
                    />
                </Form.Item>

                <Form.Item
                    name="password"
                    label="Password"
                    rules={[
                        { required: true, message: 'Please enter a password' },
                        { min: 6, message: 'At least 6 characters' },
                    ]}
                >
                    <Input.Password
                        size="large"
                        prefix={<LockOutlined className="text-gray-400" />}
                        placeholder="Create a password"
                    />
                </Form.Item>

                <Button type="primary" htmlType="submit" size="large" block loading={loading}>
                    Create account
                </Button>
            </Form>

            <p className="mt-6 text-center text-sm text-gray-500">
                Already have an account?{' '}
                <Link
                    to="/login"
                    className="font-semibold text-brand-600 hover:text-brand-700"
                >
                    Sign in
                </Link>
            </p>
        </AuthShell>
    )
}
