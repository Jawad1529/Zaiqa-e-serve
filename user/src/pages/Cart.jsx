import { Link, useNavigate } from 'react-router-dom'
import { Button, InputNumber, Empty, Divider, App, Radio } from 'antd'
import {
    DeleteOutlined,
    ShoppingCartOutlined,
    ArrowLeftOutlined,
    TagOutlined,
} from '@ant-design/icons'
import { useState } from 'react'
import { useCart } from '../context/CartContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { FALLBACK_FOOD_IMG } from '../data/menu.js'

export default function Cart() {
    const { items, updateQty, removeItem, subtotal, clear } = useCart()
    const { user, updateWallet } = useAuth()
    const navigate = useNavigate()
    const { message, modal } = App.useApp()
    const [method, setMethod] = useState('wallet')

    const tax = Math.round(subtotal * 0.05)
    const total = subtotal + tax

    const checkout = () => {
        if (!user) {
            message.info('Please sign in to place your order')
            navigate('/login')
            return
        }

        if (method === 'wallet') {
            if (user.wallet < total) {
                modal.warning({
                    title: 'Insufficient wallet balance',
                    content: `Your order total is Rs ${total.toLocaleString()} but your wallet has only Rs ${user.wallet.toLocaleString()}. Top up your wallet or choose another payment method.`,
                    okText: 'Got it',
                })
                return
            }
            updateWallet(-total)
        }

        const paidLine =
            method === 'wallet'
                ? `Rs ${total.toLocaleString()} was deducted from your Campus Wallet. Remaining balance: Rs ${(user.wallet - total).toLocaleString()}.`
                : `Rs ${total.toLocaleString()} to be paid via ${method === 'card' ? 'card' : 'cash at counter'}.`

        modal.success({
            title: 'Order placed! 🎉',
            content: `${paidLine} Estimated ready time: 8–12 minutes.`,
            okText: 'View my orders',
            onOk: () => {
                clear()
                navigate('/orders')
            },
        })
    }

    if (items.length === 0) {
        return (
            <div className="mx-auto max-w-2xl px-4 py-20 text-center">
                <Empty
                    image={<ShoppingCartOutlined className="text-6xl text-gray-300" />}
                    description={
                        <div>
                            <div className="text-lg font-bold text-ink-900">
                                Your cart is empty
                            </div>
                            <div className="text-sm text-gray-400">
                                Add some delicious items to get started.
                            </div>
                        </div>
                    }
                >
                    <Link to="/menu">
                        <Button type="primary" size="large" className="mt-4">
                            Browse Menu
                        </Button>
                    </Link>
                </Empty>
            </div>
        )
    }

    return (
        <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
            <Button
                type="text"
                icon={<ArrowLeftOutlined />}
                onClick={() => navigate('/menu')}
                className="mb-4 !px-0 text-gray-500"
            >
                Continue shopping
            </Button>

            <h1 className="mb-6 text-2xl font-extrabold text-ink-900">Your Cart</h1>

            <div className="grid gap-6 lg:grid-cols-3">
                {/* Items */}
                <div className="space-y-3 lg:col-span-2">
                    {items.map((item) => (
                        <div
                            key={item.id}
                            className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-card"
                        >
                            <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-brand-50 to-accent-50">
                                <img
                                    src={item.photo || FALLBACK_FOOD_IMG}
                                    alt={item.name}
                                    onError={(e) => {
                                        if (e.currentTarget.src !== FALLBACK_FOOD_IMG) {
                                            e.currentTarget.src = FALLBACK_FOOD_IMG
                                        }
                                    }}
                                    className="h-full w-full object-cover"
                                />
                            </div>
                            <div className="min-w-0 flex-1">
                                <h3 className="truncate font-bold text-ink-900">{item.name}</h3>
                                <div className="text-sm text-gray-400">Rs {item.price} each</div>
                                <div className="mt-1 font-bold text-brand-600">
                                    Rs {(item.price * item.qty).toLocaleString()}
                                </div>
                            </div>
                            <div className="flex flex-col items-end gap-2">
                                <InputNumber
                                    min={1}
                                    max={20}
                                    value={item.qty}
                                    onChange={(v) => updateQty(item.id, v || 1)}
                                    className="w-16"
                                    size="small"
                                />
                                <Button
                                    type="text"
                                    size="small"
                                    danger
                                    icon={<DeleteOutlined />}
                                    onClick={() => removeItem(item.id)}
                                />
                            </div>
                        </div>
                    ))}
                </div>

                {/* Summary */}
                <div className="lg:col-span-1">
                    <div className="sticky top-20 rounded-2xl bg-white p-5 shadow-card">
                        <h3 className="mb-4 text-lg font-bold text-ink-900">
                            Order Summary
                        </h3>

                        <div className="mb-4 flex items-center gap-2 rounded-xl border border-dashed border-gray-200 p-2.5 text-sm text-gray-400">
                            <TagOutlined />
                            Apply promo code at pickup
                        </div>

                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between text-gray-600">
                                <span>Subtotal</span>
                                <span>Rs {subtotal.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>Tax (5%)</span>
                                <span>Rs {tax.toLocaleString()}</span>
                            </div>
                        </div>

                        <Divider className="!my-3" />

                        <div className="mb-4 flex justify-between text-base font-extrabold text-ink-900">
                            <span>Total</span>
                            <span className="text-brand-600">Rs {total.toLocaleString()}</span>
                        </div>

                        <div className="mb-4">
                            <div className="mb-2 text-sm font-semibold text-ink-800">
                                Payment method
                            </div>
                            <Radio.Group
                                value={method}
                                onChange={(e) => setMethod(e.target.value)}
                                className="flex flex-col gap-2"
                            >
                                <Radio value="wallet">
                                    Campus Wallet{' '}
                                    {user && (
                                        <span
                                            className={`text-xs ${user.wallet < total ? 'text-red-500' : 'text-gray-400'
                                                }`}
                                        >
                                            (Rs {user.wallet.toLocaleString()})
                                            {user.wallet < total && ' — low balance'}
                                        </span>
                                    )}
                                </Radio>
                                <Radio value="card">Card</Radio>
                                <Radio value="cash">Cash at counter</Radio>
                            </Radio.Group>
                        </div>

                        <Button type="primary" size="large" block onClick={checkout}>
                            Place Order
                        </Button>
                        <p className="mt-3 text-center text-xs text-gray-400">
                            Est. ready in 8–12 min after confirmation
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}
