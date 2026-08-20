import { Card } from 'antd'
import {
    WalletOutlined,
    ShoppingOutlined,
    ClockCircleOutlined,
    AlertOutlined,
    ArrowUpOutlined,
    ArrowDownOutlined,
} from '@ant-design/icons'

const icons = {
    wallet: <WalletOutlined />,
    shopping: <ShoppingOutlined />,
    clock: <ClockCircleOutlined />,
    alert: <AlertOutlined />,
}

export default function StatCard({ data }) {
    const positive = data.trend === 'up'
    // For wait time & low stock, "down" is good. We just show colored arrow.
    const good =
        data.key === 'avgwait' || data.key === 'lowstock'
            ? data.trend === 'down'
            : data.trend === 'up'

    return (
        <Card
            variant="borderless"
            className="overflow-hidden shadow-card"
            styles={{ body: { padding: 20 } }}
        >
            <div className="flex items-start justify-between">
                <div>
                    <div className="text-sm font-medium text-gray-500">{data.label}</div>
                    <div className="mt-2 text-2xl font-extrabold text-ink-900">
                        {data.prefix}
                        {data.value.toLocaleString()}
                        {data.suffix}
                    </div>
                    <div
                        className={`mt-2 inline-flex items-center gap-1 text-xs font-semibold ${good ? 'text-green-600' : 'text-red-500'
                            }`}
                    >
                        {positive ? <ArrowUpOutlined /> : <ArrowDownOutlined />}
                        {data.delta}
                        {typeof data.delta === 'number' && data.key !== 'lowstock'
                            ? '%'
                            : ''}
                        <span className="font-normal text-gray-400"> vs last week</span>
                    </div>
                </div>
                <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl text-xl text-white ${data.gradient}`}
                >
                    {icons[data.icon]}
                </div>
            </div>
        </Card>
    )
}
