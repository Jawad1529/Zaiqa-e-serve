import { useState } from 'react'
import { Form, Input, Button, App, Result } from 'antd'
import { MailOutlined, ArrowLeftOutlined } from '@ant-design/icons'
import { Link } from 'react-router-dom'
import AuthShell from './AuthShell.jsx'

export default function ForgotPassword() {
    const { message } = App.useApp()
    const [loading, setLoading] = useState(false)
    const [sent, setSent] = useState(false)

    const onFinish = async () => {
        setLoading(true)
        await new Promise((r) => setTimeout(r, 800))
        setLoading(false)
        setSent(true)
        message.success('Reset link sent!')
    }

    if (sent) {
        return (
            <AuthShell>
                <Result
                    status="success"
                    title="Check your inbox"
                    subTitle="We've sent a password reset link to your email address. It expires in 30 minutes."
                    extra={
                        <Link to="/login">
                            <Button type="primary" size="large" block>
                                Back to sign in
                            </Button>
                        </Link>
                    }
                />
            </AuthShell>
        )
    }

    return (
        <AuthShell>
            <Link
                to="/login"
                className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-brand-600"
            >
                <ArrowLeftOutlined /> Back to sign in
            </Link>

            <div className="mb-8">
                <h1 className="text-2xl font-extrabold text-ink-900">
                    Forgot password?
                </h1>
                <p className="mt-1 text-sm text-gray-500">
                    No worries, we&apos;ll send you reset instructions.
                </p>
            </div>

            <Form layout="vertical" onFinish={onFinish} requiredMark={false}>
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

                <Button
                    type="primary"
                    htmlType="submit"
                    size="large"
                    block
                    loading={loading}
                >
                    Send reset link
                </Button>
            </Form>
        </AuthShell>
    )
}
