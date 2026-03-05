import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { SecondaryNav } from './SecondaryNav';
import { Footer } from './Footer';
import './PageLayout.css';

export function PageLayout() {
    return (
        <div className="page-layout">
            {/* Skip-to-content link for keyboard/screen-reader users */}
            <a href="#main-content" className="skip-to-content">
                Skip to main content
            </a>

            <Navbar />
            <SecondaryNav />

            <main id="main-content" className="page-layout__main">
                <Outlet />
            </main>

            <Footer />
        </div>
    );
}
