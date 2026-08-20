import { useState } from 'react'
import { Tag, Button, Segmented, Empty, App } from 'antd'
import {
    ReloadOutlined,
    CheckCircleOutlined,
    CloseCircleOutlined,
} from '@ant-design/icons'
import { orderHistory, statusColor, getById, FALLBACK_FOOD_IMG } from '../data/menu.js'
import { useCart } from '../context/CartContext.jsx'
import { useNavigate } from 'react-router-dom'

const filters = ['All', 'Completed', 'Cancelled']

export default function Orders() {
    const [filter, setFilter] = useState('All')
    const { addItem } = useCart()
    const { message } = App.useApp()
    const navigate = useNavigate()

    const orders = orderHistory.filter(
        (o) => filter === 'All' || o.status === filter.toLowerCase()
    )

    const reorder = (order) => {
        order.items.forEach((it) => {
            const full = getById(it.id)
            if (full) addItem(full, it.qty)
        })
        message.success('Items added to cart')
        navigate('/cart')
    }

    return (
        <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
            <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-extrabold text-ink-900">My Orders</h1>
                    <p className="mt-1 text-sm text-gray-500">
                        Track and reorder your past meals.
                    </p>
                </div>
                <Segmented options={filters} value={filter} onChange={setFilter} />
            </div>

            {orders.length === 0 ? (
                <Empty description="No orders in this category" className="py-16" />
            ) : (
                <div className="space-y-4">
                    {orders.map((order) => (
                        <div
                            key={order.id}
                            className="overflow-hidden rounded-2xl bg-white shadow-card"
                        >
                            <div className="flex items-center justify-between border-b border-gray-100 bg-gray-50/60 px-5 py-3">
                                <div>
                                    <div className="flex items-center gap-2">
                                        <span className="font-bold text-ink-900">{order.id}</span>
                                        <Tag
                                            color={statusColor[order.status]}
                                            className="capitalize"
                                            icon={
                                                order.status === 'completed' ? (
                                                    <CheckCircleOutlined />
                                                ) : (
                                                    <CloseCircleOutlined />
                                                )
                                            }
                                        >
                                            {order.status}
                                        </Tag>
                                    </div>
                                    <div className="text-xs text-gray-400">
                                        {order.date} · {order.time}
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="text-lg font-extrabold text-brand-600">
                                        Rs {order.total.toLocaleString()}
                                    </div>
                                    <div className="text-xs text-gray-400">
                                        {order.items.reduce((s, i) => s + i.qty, 0)} items
                                    </div>
                                </div>
                            </div>

                            <div className="px-5 py-3">
                                <div className="space-y-1.5">
                                    {order.items.map((it) => {
                                        const full = getById(it.id)
                                        return (
                                            <div
                                                key={it.id}
                                                className="flex items-center justify-between text-sm"
                                            >
                                                <span className="flex items-center gap-2 text-gray-700">
                                                    <img
                                                        src={full?.photo || FALLBACK_FOOD_IMG}
                                                        alt={it.name}
                                                        onError={(e) => {
                                                            if (e.currentTarget.src !== FALLBACK_FOOD_IMG) {
                                                                e.currentTarget.src = FALLBACK_FOOD_IMG
                                                            }
                                                        }}
                                                        className="h-7 w-7 rounded-md object-cover"
                                                    />
                                                    {it.name}
                                                    <span className="text-gray-400">× {it.qty}</span>
                                                </span>
                                                <span className="text-gray-500">
                                                    Rs {(it.price * it.qty).toLocaleString()}
                                                </span>
                                            </div>
                                        )
                                    })}
                                </div>

                                <div className="mt-3 flex justify-end">
                                    <Button
                                        icon={<ReloadOutlined />}
                                        onClick={() => reorder(order)}
                                    >
                                        Reorder
                                    </Button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
