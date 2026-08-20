import { useNavigate } from 'react-router-dom'
import { Button, Tag, App } from 'antd'
import {
    PlusOutlined,
    StarFilled,
    FireOutlined,
    ThunderboltFilled,
} from '@ant-design/icons'
import { useCart } from '../context/CartContext.jsx'
import { FALLBACK_FOOD_IMG } from '../data/menu.js'

export default function FoodCard({ item }) {
    const navigate = useNavigate()
    const { addItem } = useCart()
    const { message } = App.useApp()

    const add = (e) => {
        e.stopPropagation()
        addItem(item)
        message.success(`${item.name} added to cart`)
    }

    return (
        <div
            onClick={() => navigate(`/item/${item.id}`)}
            className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl bg-white shadow-card transition hover:-translate-y-1 hover:shadow-soft"
        >
            <div className="relative flex h-36 items-center justify-center overflow-hidden bg-gradient-to-br from-brand-50 via-white to-accent-50">
                <img
                    src={item.photo || FALLBACK_FOOD_IMG}
                    alt={item.name}
                    onError={(e) => {
                        if (e.currentTarget.src !== FALLBACK_FOOD_IMG) {
                            e.currentTarget.src = FALLBACK_FOOD_IMG
                        }
                    }}
                    className="h-full w-full object-cover transition group-hover:scale-110"
                />

                {item.aiReason && (
                    <Tag
                        color="#2b8a6b"
                        className="!absolute !bottom-3 !left-3 !z-10 !m-0 flex items-center gap-1 !rounded-full !border-0 !text-[10px]"
                    >
                        <ThunderboltFilled /> AI pick
                    </Tag>
                )}

                <span
                    className={`absolute left-3 top-3 flex h-5 w-5 items-center justify-center rounded border bg-white ${item.veg ? 'border-green-500' : 'border-red-500'
                        }`}
                    title={item.veg ? 'Vegetarian' : 'Non-vegetarian'}
                >
                    <span
                        className={`h-2.5 w-2.5 rounded-full ${item.veg ? 'bg-green-500' : 'bg-red-500'
                            }`}
                    />
                </span>

                {item.popular && !item.aiReason && (
                    <Tag
                        color="#c93a29"
                        className="!absolute !right-3 !top-3 !m-0 flex items-center gap-1 !rounded-full !border-0"
                    >
                        <FireOutlined /> Popular
                    </Tag>
                )}
            </div>

            <div className="flex flex-1 flex-col p-4">
                <div className="mb-1 flex items-start justify-between gap-2">
                    <h3 className="text-[15px] font-bold text-ink-900">{item.name}</h3>
                    <span className="flex shrink-0 items-center gap-1 rounded-md bg-green-50 px-1.5 py-0.5 text-xs font-bold text-green-700">
                        <StarFilled className="text-[10px]" />
                        {item.rating}
                    </span>
                </div>

                {item.aiReason ? (
                    <p className="mb-3 flex items-center gap-1 text-xs font-semibold text-green-700">
                        <ThunderboltFilled className="text-[10px]" />
                        {item.aiReason}
                    </p>
                ) : (
                    <p className="line-clamp-2 mb-3 text-xs leading-relaxed text-gray-500">
                        {item.desc}
                    </p>
                )}

                <div className="mb-3 flex items-center gap-3 text-[11px] text-gray-400">
                    <span className="flex items-center gap-1">
                        <FireOutlined className="text-orange-400" />
                        {item.calories} kcal
                    </span>
                    <span>{item.protein}g protein</span>
                </div>

                <div className="mt-auto flex items-center justify-between">
                    <span className="text-lg font-extrabold text-brand-600">
                        Rs {item.price}
                    </span>
                    <Button
                        type="primary"
                        size="small"
                        shape="round"
                        icon={<PlusOutlined />}
                        onClick={add}
                    >
                        Add
                    </Button>
                </div>
            </div>
        </div>
    )
}
