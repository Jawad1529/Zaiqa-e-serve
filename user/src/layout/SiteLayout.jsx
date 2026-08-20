import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'
import MobileNav from './MobileNav.jsx'

export default function SiteLayout() {
    const location = useLocation()
    return (
        <div className="flex min-h-screen flex-col">
            <Navbar />
            <main key={location.pathname} className="fade-in flex-1 pb-20 md:pb-0">
                <Outlet />
            </main>
            <Footer />
            <MobileNav />
        </div>
    )
}
