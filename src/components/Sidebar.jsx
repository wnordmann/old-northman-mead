import { Link } from 'react-router-dom';

const Sidebar = ({ isOpen, closeSidebar }) => {
  return (
    <>
      {/* Backdrop Overlay for Mobile / Tablet Drawer */}
      {isOpen && (
        <div
          onClick={closeSidebar}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden cursor-pointer"
        />
      )}

      {/* Left Sidebar Panel — always visible on lg+ when there is space, drawer on mobile */}
      <aside
        className={`w-64 h-screen fixed left-0 top-0 bg-[#161412] text-[#c69f69] border-r border-[#c69f69]/30 flex flex-col justify-between py-8 px-6 font-['Oswald'] tracking-wider z-50 transition-transform duration-300 ease-in-out lg:translate-x-0 overflow-y-auto ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div>
          {/* Brand Logo Header */}
          <div className="flex items-center mb-8 pb-4 border-b border-[#c69f69]/20">
            <Link to="/" onClick={closeSidebar} className="flex items-center gap-3">
              <img
                src={`${import.meta.env.BASE_URL}assets/home_logo.png`}
                alt="Old Northmen's Mead Logo"
                className="w-12 object-contain brightness-150 contrast-125"
              />
              <h1 className="text-sm font-bold leading-tight text-[#e6dfcc]">
                OLD<br />NORTHMEN&apos;S<br />MEAD
              </h1>
            </Link>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-col space-y-4">
            <Link to="/" onClick={closeSidebar} className="hover:text-white transition-colors duration-300 flex items-center gap-2">
              <span>🏰</span> THE HALL
            </Link>

            <div className="group relative">
              <Link to="/profiles" onClick={closeSidebar} className="hover:text-white transition-colors duration-300 flex items-center gap-2">
                <span>🍷</span> THE FIVE PROFILES
              </Link>
              <div className="pl-6 mt-2 space-y-2 text-sm text-[#d8cfaa]">
                <Link to="/profile/apple-spiced" onClick={closeSidebar} className="block hover:text-[#c69f69] transition-colors">Apple Spiced</Link>
                <Link to="/profile/herbal" onClick={closeSidebar} className="block hover:text-[#c69f69] transition-colors">Herbal</Link>
                <Link to="/profile/holiday-spiced" onClick={closeSidebar} className="block hover:text-[#c69f69] transition-colors">Holiday Spiced</Link>
                <Link to="/profile/oak-n-orange" onClick={closeSidebar} className="block hover:text-[#c69f69] transition-colors">Oak-N-Orange</Link>
                <Link to="/profile/odrerir" onClick={closeSidebar} className="block hover:text-[#c69f69] transition-colors">Óðrerir</Link>
              </div>
            </div>

            <Link to="/craft" onClick={closeSidebar} className="hover:text-white transition-colors duration-300 flex items-center gap-2">
              <span>⚒️</span> THE CRAFT
            </Link>

            <div className="group relative">
              <Link to="/announcements" onClick={closeSidebar} className="hover:text-white transition-colors duration-300 flex items-center gap-2">
                <span>📣</span> ANNOUNCEMENTS
              </Link>
              <div className="pl-6 mt-2 space-y-2 text-sm text-[#d8cfaa]">
                <Link to="/announcements/upcoming" onClick={closeSidebar} className="block hover:text-[#c69f69] transition-colors">Upcoming Events</Link>
                <Link to="/announcements/past" onClick={closeSidebar} className="block hover:text-[#c69f69] transition-colors">Past Events</Link>
              </div>
            </div>

            <Link to="/#fellowship" onClick={closeSidebar} className="hover:text-white transition-colors duration-300 flex items-center gap-2">
              <span>⚔️</span> FELLOWSHIP
            </Link>
            <Link to="/#credo" onClick={closeSidebar} className="hover:text-white transition-colors duration-300 flex items-center gap-2">
              <span>🛡️</span> THE FOUNDER&apos;S CREDO
            </Link>
          </nav>
        </div>

        {/* Footer Area */}
        <div className="pt-6">
          <div className="flex justify-center space-x-3 mb-4">
            <a href="#" className="w-8 h-8 rounded-full border border-[#c69f69] flex items-center justify-center hover:bg-[#c69f69] hover:text-[#161412] transition-colors duration-300">
              <span className="text-xs">ig</span>
            </a>
            <a href="#" className="w-8 h-8 rounded-full border border-[#c69f69] flex items-center justify-center hover:bg-[#c69f69] hover:text-[#161412] transition-colors duration-300">
              <span className="text-xs">fb</span>
            </a>
            <a href="#" className="w-8 h-8 rounded-full border border-[#c69f69] flex items-center justify-center hover:bg-[#c69f69] hover:text-[#161412] transition-colors duration-300">
              <span className="text-xs">yt</span>
            </a>
          </div>
          <div className="text-center text-[10px] text-[#c69f69]/60 font-['Inter'] tracking-wider uppercase">
            <p>© OLD NORTHMEN&apos;S MEAD</p>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
