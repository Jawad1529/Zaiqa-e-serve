import { Link, useNavigate } from 'react-router-dom'
import { Button } from 'antd'
import {
    ClockCircleOutlined,
    ThunderboltOutlined,
    HeartOutlined,
    ArrowRightOutlined,
} from '@ant-design/icons'
import FoodCard from '../components/FoodCard.jsx'
import SectionHeader from '../components/SectionHeader.jsx'
import AiRecommender from '../components/AiRecommender.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { menu, categories, recommendedIds, getById } from '../data/menu.js'

const perks = [
    {
        icon: <ThunderboltOutlined />,
        title: 'Skip the Line',
        desc: 'Order ahead and pick up without waiting.',
    },
    {
        icon: <HeartOutlined />,
        title: 'Smart Picks',
        desc: 'Recommendations based on your taste.',
    },
    {
        icon: <ClockCircleOutlined />,
        title: 'Live Prep Times',
        desc: 'Know exactly when your food is ready.',
    },
]

export default function Home() {
    const navigate = useNavigate()
    const { user } = useAuth()
    const popular = menu.filter((m) => m.popular).slice(0, 4)
    const recommended = recommendedIds.map(getById).filter(Boolean)

    return (
        <>
            {/* Hero */}
            <section className="hero-bg text-white">
                <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-14 sm:px-6 md:grid-cols-2 md:py-20">
                    <div>
                        <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur">
                            🎓 Your Campus Cafeteria, Digitized
                        </span>
                        <h1 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl">
                            {user ? `Hungry, ${user.name.split(' ')[0]}?` : 'Delicious food,'}
                            <br />
                            order in seconds.
                        </h1>
                        <p className="mt-4 max-w-md text-sm leading-relaxed text-white/80 sm:text-base">
                            Browse the menu, check nutrition info, and get meals recommended
                            just for you — all without standing in line.
                        </p>
                        <div className="mt-6 flex flex-wrap gap-3">
                            <Button size="large" onClick={() => navigate('/menu')}>
                                Browse Menu <ArrowRightOutlined />
                            </Button>
                            {!user && (
                                <Button
                                    size="large"
                                    ghost
                                    onClick={() => navigate('/login')}
                                >
                                    Sign in
                                </Button>
                            )}
                        </div>

                        <div className="mt-8 flex gap-6">
                            {[
                                ['50+', 'Menu items'],
                                ['6 min', 'Avg. wait'],
                                ['4.8★', 'Avg. rating'],
                            ].map(([v, l]) => (
                                <div key={l}>
                                    <div className="text-2xl font-extrabold">{v}</div>
                                    <div className="text-xs text-white/70">{l}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="hidden justify-center md:flex">
                        <div className="relative">
                            <div className="flex h-64 w-64 items-center justify-center rounded-[2.5rem] bg-white/10 text-[10rem] backdrop-blur">
                                🍛
                            </div>
                            <div className="absolute -left-8 top-6 flex items-center gap-2 rounded-2xl bg-white p-3 text-ink-900 shadow-soft">
                                <span className="text-2xl">☕</span>
                                <div className="text-xs">
                                    <div className="font-bold">Doodh Patti</div>
                                    <div className="text-gray-400">Rs 80</div>
                                </div>
                            </div>
                            <div className="absolute -right-6 bottom-8 flex items-center gap-2 rounded-2xl bg-white p-3 text-ink-900 shadow-soft">
                                <span className="text-2xl">🌯</span>
                                <div className="text-xs">
                                    <div className="font-bold">Chicken Roll</div>
                                    <div className="text-gray-400">Rs 180</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <div className="mx-auto max-w-7xl px-4 sm:px-6">
                {/* Perks */}
                <section className="-mt-8 grid gap-4 sm:grid-cols-3">
                    {perks.map((p) => (
                        <div
                            key={p.title}
                            className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-card"
                        >
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-xl text-brand-600">
                                {p.icon}
                            </div>
                            <div>
                                <div className="text-sm font-bold text-ink-900">{p.title}</div>
                                <div className="text-xs text-gray-500">{p.desc}</div>
                            </div>
                        </div>
                    ))}
                </section>

                {/* AI Meal Assistant */}
                <section className="mt-12">
                    <AiRecommender />
                </section>

                {/* Categories */}
                <section className="mt-12">
                    <SectionHeader
                        title="Browse by category"
                        subtitle="Find exactly what you're craving."
                    />
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
                        {categories
                            .filter((c) => c.key !== 'all')
                            .map((c) => (
                                <Link
                                    key={c.key}
                                    to={`/menu?cat=${encodeURIComponent(c.key)}`}
                                    className="flex flex-col items-center gap-2 rounded-2xl bg-white p-5 text-center shadow-card transition hover:-translate-y-1 hover:shadow-soft"
                                >
                                    <span className="text-3xl">{c.icon}</span>
                                    <span className="text-sm font-semibold text-ink-800">
                                        {c.label}
                                    </span>
                                </Link>
                            ))}
                    </div>
                </section>

                {/* Recommended (logged-in only) */}
                {user && (
                    <section className="mt-12">
                        <SectionHeader
                            title="Recommended for you"
                            subtitle="Picked based on your order history and taste."
                            action="See menu"
                            to="/menu"
                        />
                        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                            {recommended.map((item) => (
                                <FoodCard key={item.id} item={item} />
                            ))}
                        </div>
                    </section>
                )}

                {/* Popular */}
                <section className="mt-12 mb-8">
                    <SectionHeader
                        title="Popular right now"
                        subtitle="What everyone on campus is ordering."
                        action="View all"
                        to="/menu"
                    />
                    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                        {popular.map((item) => (
                            <FoodCard key={item.id} item={item} />
                        ))}
                    </div>
                </section>

                {!user && (
                    <section className="mb-12 overflow-hidden rounded-3xl bg-ink-900 px-6 py-10 text-center text-white sm:px-10">
                        <h3 className="text-2xl font-extrabold">
                            Sign in for personalized picks
                        </h3>
                        <p className="mx-auto mt-2 max-w-md text-sm text-white/70">
                            Track your orders, view history, and get meals recommended just
                            for you.
                        </p>
                        <Button
                            type="primary"
                            size="large"
                            className="mt-5"
                            onClick={() => navigate('/login')}
                        >
                            Get started
                        </Button>
                    </section>
                )}
            </div>
        </>
    )
}
