import { useState } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from './Sidebar';

const Layout = ({ children }) => {
  // Only used on smaller viewports (< lg) where the sidebar slides over as a drawer.
  // On desktop (lg+), the sidebar stays visible automatically whenever there is space.
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  return (
    <div className="flex min-h-screen bg-[#1c1a17]">
      {/* Persistent on desktop (lg+), collapsible drawer on smaller viewports */}
      <Sidebar isOpen={isSidebarOpen} closeSidebar={closeSidebar} />

      {/* Main Content Area */}
      <div className="w-full min-w-0 relative lg:ml-64 flex flex-col min-h-screen">
        {/* Mobile / Tablet Menu Toggle on the Left (hidden when drawer is open or on desktop) */}
        {!isSidebarOpen && (
          <button
            type="button"
            onClick={toggleSidebar}
            aria-label="Open navigation menu"
            aria-expanded={isSidebarOpen}
            className="lg:hidden fixed top-4 left-4 z-40 min-h-[44px] flex items-center gap-3 cursor-pointer font-['Oswald'] tracking-widest text-sm text-[#c69f69] hover:text-white transition-colors bg-[#161412]/90 backdrop-blur-sm px-4 py-2 rounded-xl border border-[#c69f69]/40 shadow-2xl"
          >
            <div className="w-5 h-3.5 flex flex-col justify-between">
              <div className="w-full h-0.5 bg-current" />
              <div className="w-full h-0.5 bg-current" />
              <div className="w-full h-0.5 bg-current" />
            </div>
            <span>MENU</span>
          </button>
        )}

        <main className="w-full flex-1">{children}</main>

        {/* Footer Area */}
        <footer className="border-t border-[#1c1a17]/20 bg-[#d8cfaa] text-[#1c1a17] py-6 px-5 sm:px-10 font-['Oswald']">
          <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs tracking-[0.2em] uppercase text-[#2c2a27]/80 text-center sm:text-left">
              &copy; Old Northmen&apos;s Meadery &bull; St. Louis, Missouri
            </p>
            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm tracking-widest uppercase"
            >
              <Link to="/" className="py-1 hover:text-[#8c6735] transition-colors">
                The Hall
              </Link>
              <Link to="/profiles" className="py-1 hover:text-[#8c6735] transition-colors">
                Five Profiles
              </Link>
              <Link to="/craft" className="py-1 hover:text-[#8c6735] transition-colors">
                The Craft
              </Link>
              <Link to="/announcements" className="py-1 hover:text-[#8c6735] transition-colors">
                Announcements
              </Link>
            </nav>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Layout;
