import { Breadcrumb } from 'antd'

export default function PageHeader({ title, subtitle, breadcrumb, extra }) {
    return (
        <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
                {breadcrumb && (
                    <Breadcrumb
                        className="mb-1"
                        items={breadcrumb.map((b) => ({ title: b }))}
                    />
                )}
                <h1 className="text-xl font-extrabold text-ink-900 sm:text-2xl">
                    {title}
                </h1>
                {subtitle && <p className="mt-1 text-sm text-gray-500">{subtitle}</p>}
            </div>
            {extra && <div className="flex flex-wrap items-center gap-2">{extra}</div>}
        </div>
    )
}
