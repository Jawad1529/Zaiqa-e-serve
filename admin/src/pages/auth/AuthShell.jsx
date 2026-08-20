export default function AuthShell({ children }) {
    return (
        <div className="auth-bg flex min-h-screen items-center justify-center p-4">
            <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-2xl md:grid-cols-2">
                {/* Brand panel */}
                <div className="relative hidden flex-col justify-between bg-gradient-to-br from-brand-700 to-brand-500 p-10 text-white md:flex">
                    <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 text-xl font-bold backdrop-blur">
                            Z
                        </div>
                        <div>
                            <div className="text-lg font-bold">Zaiqa-e-Serve</div>
                            <div className="text-xs text-white/70">Smart Cafeteria System</div>
                        </div>
                    </div>

                    <div>
                        <h2 className="text-3xl font-extrabold leading-tight">
                            Manage your cafeteria the smart way.
                        </h2>
                        <p className="mt-4 text-sm leading-relaxed text-white/80">
                            Real-time orders, automated inventory, smart recommendations, and
                            analytics — all from one integrated admin console.
                        </p>

                        <div className="mt-8 grid grid-cols-3 gap-3">
                            {[
                                ['342', 'Orders today'],
                                ['6.2m', 'Avg wait'],
                                ['Rs 84k', 'Revenue'],
                            ].map(([v, l]) => (
                                <div key={l} className="rounded-xl bg-white/10 p-3 backdrop-blur">
                                    <div className="text-lg font-bold">{v}</div>
                                    <div className="text-[11px] text-white/70">{l}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="text-xs text-white/50">
                        © 2026 BIS Zaiqa-e-Serve · MERN Stack
                    </div>

                    <div className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-white/10" />
                    <div className="pointer-events-none absolute -bottom-20 right-10 h-40 w-40 rounded-full bg-accent-500/30" />
                </div>

                {/* Form panel */}
                <div className="flex items-center justify-center p-8 sm:p-12">
                    <div className="w-full max-w-sm">{children}</div>
                </div>
            </div>
        </div>
    )
}
