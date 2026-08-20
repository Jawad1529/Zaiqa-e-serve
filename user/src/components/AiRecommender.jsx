import { useState } from 'react'
import { Input, Button, Spin } from 'antd'
import {
    ThunderboltFilled,
    SendOutlined,
    RedoOutlined,
} from '@ant-design/icons'
import FoodCard from './FoodCard.jsx'
import { getAiRecommendations, goalSuggestions } from '../data/aiRecommend.js'

const { TextArea } = Input

export default function AiRecommender() {
    const [goal, setGoal] = useState('')
    const [loading, setLoading] = useState(false)
    const [result, setResult] = useState(null)

    const ask = async (text) => {
        const q = (text ?? goal).trim()
        if (!q) return
        setGoal(q)
        setLoading(true)
        setResult(null)
        const res = await getAiRecommendations(q)
        setResult(res)
        setLoading(false)
    }

    const reset = () => {
        setResult(null)
        setGoal('')
    }

    return (
        <section className="overflow-hidden rounded-3xl bg-ink-900 p-6 text-white shadow-soft sm:p-8">
            <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500 text-xl">
                    <ThunderboltFilled />
                </div>
                <div>
                    <h2 className="text-lg font-extrabold sm:text-xl">
                        AI Meal Assistant
                    </h2>
                    <p className="text-xs text-white/60 sm:text-sm">
                        Tell me your goal for today and I'll recommend the right meals.
                    </p>
                </div>
            </div>

            {/* Input */}
            <div className="mt-5 rounded-2xl bg-white/5 p-3 backdrop-blur">
                <TextArea
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    onPressEnter={(e) => {
                        e.preventDefault()
                        ask()
                    }}
                    autoSize={{ minRows: 2, maxRows: 4 }}
                    placeholder="e.g. I'm on a diet today and want something light but filling…"
                    variant="borderless"
                    className="!bg-transparent !text-white placeholder:!text-white/40"
                    style={{ color: '#fff', resize: 'none' }}
                />
                <div className="mt-2 flex justify-end">
                    <Button
                        type="primary"
                        icon={<SendOutlined />}
                        onClick={() => ask()}
                        loading={loading}
                        disabled={!goal.trim()}
                    >
                        Get recommendations
                    </Button>
                </div>
            </div>

            {/* Suggestions */}
            {!result && !loading && (
                <div className="mt-4 flex flex-wrap gap-2">
                    {goalSuggestions.map((s) => (
                        <button
                            key={s}
                            onClick={() => ask(s)}
                            className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-white/80 transition hover:border-brand-400 hover:bg-white/10"
                        >
                            {s}
                        </button>
                    ))}
                </div>
            )}

            {/* Loading */}
            {loading && (
                <div className="mt-8 flex flex-col items-center justify-center gap-3 py-6 text-white/70">
                    <Spin />
                    <span className="text-sm">Analyzing your goal and the menu…</span>
                </div>
            )}

            {/* Result */}
            {result && !loading && (
                <div className="mt-6 fade-in">
                    <div className="mb-4 rounded-2xl bg-white/5 p-4">
                        <div className="flex items-start gap-3">
                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-500 text-sm">
                                <ThunderboltFilled />
                            </div>
                            <div>
                                <div className="text-sm font-semibold text-white">
                                    {result.goalTitle}
                                </div>
                                <p className="mt-1 text-sm leading-relaxed text-white/70">
                                    {result.reply}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                        {result.items.map((item) => (
                            <FoodCard key={item.id} item={item} />
                        ))}
                    </div>

                    <div className="mt-4 flex justify-center">
                        <Button
                            ghost
                            icon={<RedoOutlined />}
                            onClick={reset}
                            className="!border-white/30 !text-white"
                        >
                            Ask something else
                        </Button>
                    </div>
                </div>
            )}
        </section>
    )
}
