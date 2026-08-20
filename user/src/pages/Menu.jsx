import { useMemo, useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Input, Select, Empty, Segmented } from 'antd'
import { SearchOutlined } from '@ant-design/icons'
import FoodCard from '../components/FoodCard.jsx'
import { menu, categories } from '../data/menu.js'

export default function Menu() {
    const [params, setParams] = useSearchParams()
    const [cat, setCat] = useState(params.get('cat') || 'all')
    const [search, setSearch] = useState('')
    const [sort, setSort] = useState('popular')
    const [diet, setDiet] = useState('All')

    useEffect(() => {
        const c = params.get('cat')
        if (c) setCat(c)
    }, [params])

    const onCat = (value) => {
        setCat(value)
        if (value === 'all') setParams({})
        else setParams({ cat: value })
    }

    const items = useMemo(() => {
        let list = menu.filter((m) => {
            const mc = cat === 'all' || m.category === cat
            const ms = m.name.toLowerCase().includes(search.toLowerCase())
            const md =
                diet === 'All' ||
                (diet === 'Veg' && m.veg) ||
                (diet === 'Non-veg' && !m.veg)
            return mc && ms && md
        })
        list = [...list].sort((a, b) => {
            if (sort === 'price-low') return a.price - b.price
            if (sort === 'price-high') return b.price - a.price
            if (sort === 'rating') return b.rating - a.rating
            return Number(b.popular) - Number(a.popular)
        })
        return list
    }, [cat, search, sort, diet])

    return (
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
            <div className="mb-6">
                <h1 className="text-2xl font-extrabold text-ink-900 sm:text-3xl">
                    Our Menu
                </h1>
                <p className="mt-1 text-sm text-gray-500">
                    {items.length} item{items.length !== 1 ? 's' : ''} available today
                </p>
            </div>

            {/* Controls */}
            <div className="mb-6 flex flex-col gap-3">
                <Input
                    allowClear
                    size="large"
                    prefix={<SearchOutlined className="text-gray-400" />}
                    placeholder="Search for dishes, drinks, snacks…"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="max-w-xl"
                />
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1">
                        {categories.map((c) => (
                            <button
                                key={c.key}
                                onClick={() => onCat(c.key)}
                                className={`flex shrink-0 items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-semibold transition ${cat === c.key
                                        ? 'border-brand-600 bg-brand-600 text-white'
                                        : 'border-gray-200 bg-white text-gray-600 hover:border-brand-300'
                                    }`}
                            >
                                <span>{c.icon}</span>
                                {c.label}
                            </button>
                        ))}
                    </div>

                    <div className="flex items-center gap-2">
                        <Segmented
                            options={['All', 'Veg', 'Non-veg']}
                            value={diet}
                            onChange={setDiet}
                        />
                        <Select
                            value={sort}
                            onChange={setSort}
                            style={{ width: 150 }}
                            options={[
                                { value: 'popular', label: 'Most Popular' },
                                { value: 'rating', label: 'Top Rated' },
                                { value: 'price-low', label: 'Price: Low to High' },
                                { value: 'price-high', label: 'Price: High to Low' },
                            ]}
                        />
                    </div>
                </div>
            </div>

            {items.length === 0 ? (
                <Empty description="No dishes match your filters" className="py-20" />
            ) : (
                <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
                    {items.map((item) => (
                        <FoodCard key={item.id} item={item} />
                    ))}
                </div>
            )}
        </div>
    )
}
