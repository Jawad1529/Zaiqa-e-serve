import { useParams, useNavigate, Link } from 'react-router-dom'
import { Button, Tag, InputNumber, Divider, App, Progress } from 'antd'
import {
    StarFilled,
    FireOutlined,
    ClockCircleOutlined,
    ArrowLeftOutlined,
    ShoppingCartOutlined,
} from '@ant-design/icons'
import { useState } from 'react'
import { getById, menu, FALLBACK_FOOD_IMG } from '../data/menu.js'
import { useCart } from '../context/CartContext.jsx'
import FoodCard from '../components/FoodCard.jsx'

function NutrientBar({ label, value, max, color }) {
    return (
        <div>
            <div className="mb-1 flex justify-between text-xs">
                <span className="font-medium text-ink-800">{label}</span>
                <span className="text-gray-500">{value}g</span>
            </div>
            <Progress
                percent={Math.min(100, (value / max) * 100)}
                showInfo={false}
                strokeColor={color}
                size="small"
            />
        </div>
    )
}

export default function ItemDetail() {
    const { id } = useParams()
    const navigate = useNavigate()
    const { addItem } = useCart()
    const { message } = App.useApp()
    const [qty, setQty] = useState(1)

    const item = getById(id)

    if (!item) {
        return (
            <div className="mx-auto max-w-3xl px-4 py-20 text-center">
                <h2 className="text-xl font-bold">Item not found</h2>
                <Link to="/menu">
                    <Button type="primary" className="mt-4">
                        Back to menu
                    </Button>
                </Link>
            </div>
        )
    }

    const similar = menu
        .filter((m) => m.category === item.category && m.id !== item.id)
        .slice(0, 4)

    const addToCart = () => {
        addItem(item, qty)
        message.success(`${qty} × ${item.name} added to cart`)
    }

    return (
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
            <Button
                type="text"
                icon={<ArrowLeftOutlined />}
                onClick={() => navigate(-1)}
                className="mb-4 !px-0 text-gray-500"
            >
                Back
            </Button>

            <div className="grid gap-8 md:grid-cols-2">
                {/* Image */}
                <div className="flex h-72 items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-brand-50 via-white to-accent-50 shadow-card sm:h-96">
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

                {/* Info */}
                <div>
                    <div className="flex flex-wrap items-center gap-2">
                        <span
                            className={`flex h-5 w-5 items-center justify-center rounded border bg-white ${item.veg ? 'border-green-500' : 'border-red-500'
                                }`}
                        >
                            <span
                                className={`h-2.5 w-2.5 rounded-full ${item.veg ? 'bg-green-500' : 'bg-red-500'
                                    }`}
                            />
                        </span>
                        {item.tags.map((t) => (
                            <Tag key={t} color="#fde6e3" className="!text-brand-700">
                                {t}
                            </Tag>
                        ))}
                    </div>

                    <h1 className="mt-3 text-3xl font-extrabold text-ink-900">
                        {item.name}
                    </h1>

                    <div className="mt-2 flex items-center gap-4 text-sm text-gray-500">
                        <span className="flex items-center gap-1 font-semibold text-green-700">
                            <StarFilled className="text-xs" /> {item.rating}
                            <span className="font-normal text-gray-400">
                                ({item.reviews})
                            </span>
                        </span>
                        <span className="flex items-center gap-1">
                            <ClockCircleOutlined /> {item.prep} min
                        </span>
                        <span className="flex items-center gap-1">
                            <FireOutlined className="text-orange-400" /> {item.calories} kcal
                        </span>
                    </div>

                    <p className="mt-4 leading-relaxed text-gray-600">{item.desc}</p>

                    {/* Nutrition */}
                    <div className="mt-6 rounded-2xl border border-gray-100 bg-white p-5 shadow-card">
                        <h3 className="mb-4 text-sm font-bold text-ink-900">
                            Nutrition per serving
                        </h3>
                        <div className="mb-4 grid grid-cols-4 gap-2 text-center">
                            {[
                                ['Calories', `${item.calories}`, 'kcal'],
                                ['Protein', `${item.protein}`, 'g'],
                                ['Carbs', `${item.carbs}`, 'g'],
                                ['Fat', `${item.fat}`, 'g'],
                            ].map(([l, v, u]) => (
                                <div key={l} className="rounded-xl bg-gray-50 py-3">
                                    <div className="text-lg font-extrabold text-ink-900">{v}</div>
                                    <div className="text-[11px] text-gray-400">
                                        {l} ({u})
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="space-y-3">
                            <NutrientBar label="Protein" value={item.protein} max={50} color="#2b8a6b" />
                            <NutrientBar label="Carbs" value={item.carbs} max={100} color="#f5a623" />
                            <NutrientBar label="Fat" value={item.fat} max={50} color="#e2503d" />
                        </div>
                    </div>

                    {/* Add to cart */}
                    <div className="mt-6 flex items-center gap-4">
                        <div className="text-3xl font-extrabold text-brand-600">
                            Rs {item.price}
                        </div>
                        <InputNumber
                            size="large"
                            min={1}
                            max={20}
                            value={qty}
                            onChange={(v) => setQty(v || 1)}
                            className="w-20"
                        />
                        <Button
                            type="primary"
                            size="large"
                            icon={<ShoppingCartOutlined />}
                            onClick={addToCart}
                            className="flex-1"
                        >
                            Add to cart · Rs {item.price * qty}
                        </Button>
                    </div>
                </div>
            </div>

            {similar.length > 0 && (
                <>
                    <Divider className="!mt-12" />
                    <h2 className="mb-5 text-xl font-extrabold text-ink-900">
                        You might also like
                    </h2>
                    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                        {similar.map((s) => (
                            <FoodCard key={s.id} item={s} />
                        ))}
                    </div>
                </>
            )}
        </div>
    )
}
