import { Link } from 'react-router-dom'

export default function SectionHeader({ title, subtitle, action, to }) {
    return (
        <div className="mb-5 flex items-end justify-between gap-3">
            <div>
                <h2 className="text-xl font-extrabold text-ink-900 sm:text-2xl">
                    {title}
                </h2>
                {subtitle && <p className="mt-1 text-sm text-gray-500">{subtitle}</p>}
            </div>
            {action && to && (
                <Link
                    to={to}
                    className="shrink-0 text-sm font-semibold text-brand-600 hover:text-brand-700"
                >
                    {action} →
                </Link>
            )}
        </div>
    )
}
