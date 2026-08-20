import { Link } from 'react-router-dom'

export default function AuthShell({ children }) {
    return (
        <div className="auth-bg flex min-h-screen items-center justify-center p-4">
            <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-2xl md:grid-cols-2">
                {/* Brand panel */}
                <div className="relative hidden flex-col justify-between bg-gradient-to-br from-brand-700 to-brand-500 p-10 text-white md:flex">
                    <Link to="/" className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 text-xl font-bold backdrop-blur">
                            Z
                        </div>
                        <div>
                            <div className="text-lg font-bold">Zaiqa-e-Serve</div>
                            <div className="text-xs text-white/70">Smart Cafeteria</div>
                        </div>
                    </Link>

                    <div>
                        <h2 className="text-3xl font-extrabold leading-tight">
                            Skip the line.
                            <br />
                            Eat what you love.
                        </h2>
                        <p className="mt-4 text-sm leading-relaxed text-white/80">
                            Order ahead, track your meals, and get personalized food
                            recommendations from your campus cafeteria.
                        </p>

                        <div className="mt-8 space-y-3">
                            {[
                                ['🍛', 'Order from 50+ menu items'],
                                ['⚡', 'Skip the queue, pick up fast'],
                                ['❤️', 'Recommendations just for you'],
                            ].map(([icon, text]) => (
                                <div key={text} className="flex items-center gap-3">
                                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-lg backdrop-blur">
                                        {icon}
                                    </span>
                                    <span className="text-sm text-white/90">{text}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="text-xs text-white/50">
                        © 2026 BIS Zaiqa-e-Serve
                    </div>

                    <div className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-white/10" />
                    <div className="pointer-events-none absolute -bottom-20 right-10 h-40 w-40 rounded-full bg-accent-500/30" />
                </div>

                {/* Form */}
                <div className="flex items-center justify-center p-8 sm:p-12">
                    <div className="w-full max-w-sm">{children}</div>
                </div>
            </div>
        </div>
    )
}
