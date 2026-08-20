import { Link } from 'react-router-dom'
import {
    FacebookFilled,
    InstagramFilled,
    TwitterCircleFilled,
    EnvironmentOutlined,
    ClockCircleOutlined,
    PhoneOutlined,
} from '@ant-design/icons'

export default function Footer() {
    return (
        <footer className="mt-8 border-t border-gray-100 bg-ink-900 text-white">
            <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-4">
                <div>
                    <div className="flex items-center gap-2.5">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 font-bold">
                            Z
                        </div>
                        <div className="text-[15px] font-extrabold">Zaiqa-e-Serve</div>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-white/60">
                        Smart cafeteria ordering with nutrition insights and personalized
                        recommendations for your campus.
                    </p>
                    <div className="mt-4 flex gap-3 text-xl text-white/70">
                        <FacebookFilled className="cursor-pointer hover:text-white" />
                        <InstagramFilled className="cursor-pointer hover:text-white" />
                        <TwitterCircleFilled className="cursor-pointer hover:text-white" />
                    </div>
                </div>

                <div>
                    <h4 className="mb-3 text-sm font-bold uppercase tracking-wide text-white/80">
                        Quick Links
                    </h4>
                    <ul className="space-y-2 text-sm text-white/60">
                        <li><Link to="/" className="hover:text-white">Home</Link></li>
                        <li><Link to="/menu" className="hover:text-white">Menu</Link></li>
                        <li><Link to="/orders" className="hover:text-white">My Orders</Link></li>
                        <li><Link to="/profile" className="hover:text-white">Profile</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="mb-3 text-sm font-bold uppercase tracking-wide text-white/80">
                        Categories
                    </h4>
                    <ul className="space-y-2 text-sm text-white/60">
                        <li>Main Course</li>
                        <li>Beverages</li>
                        <li>Snacks</li>
                        <li>Desserts</li>
                    </ul>
                </div>

                <div>
                    <h4 className="mb-3 text-sm font-bold uppercase tracking-wide text-white/80">
                        Visit Us
                    </h4>
                    <ul className="space-y-2.5 text-sm text-white/60">
                        <li className="flex items-start gap-2">
                            <EnvironmentOutlined className="mt-0.5" />
                            University Campus, Main Block, Cafeteria Floor
                        </li>
                        <li className="flex items-center gap-2">
                            <ClockCircleOutlined /> Mon–Sat · 8:00 AM – 9:00 PM
                        </li>
                        <li className="flex items-center gap-2">
                            <PhoneOutlined /> +92 300 1234567
                        </li>
                    </ul>
                </div>
            </div>

            <div className="border-t border-white/10 py-4 text-center text-xs text-white/40">
                © 2026 BIS Zaiqa-e-Serve · Built with the MERN stack
            </div>
        </footer>
    )
}
