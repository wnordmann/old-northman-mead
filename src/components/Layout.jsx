import { useState } from 'react';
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
      <div className="w-full min-w-0 relative lg:ml-64">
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

        <main className="w-full">
          {children}
        </main>

        {/* Footer Area */}
        <footer className="h-16 border-t border-[#c69f69]/30 flex items-center justify-between px-6 sm:px-12 text-[#1c1a17] text-sm font-['Oswald'] bg-[#d8cfaa]">
          <div className="flex items-center space-x-8 sm:space-x-12 mx-auto max-w-7xl w-full justify-end">
            <a href="#" className="hover:text-[#916d3b] transition-colors">CONTACT</a>
            <a href="#" className="hover:text-[#916d3b] transition-colors">PRIVACY</a>
            <a href="#" className="hover:text-[#916d3b] transition-colors">TERMS</a>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Layout;
