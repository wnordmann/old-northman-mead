import { Link, useLocation } from 'react-router-dom';

const Sidebar = ({ isOpen, closeSidebar }) => {
  const { pathname, hash } = useLocation();

  const isActive = (targetPath, targetHash = '') => {
    if (targetHash) {
      return pathname === targetPath && hash === targetHash;
    }
    return pathname === targetPath && !hash;
  };

  const linkClass = (active) =>
    `min-h-[40px] py-1.5 transition-colors duration-200 flex items-center gap-2.5 ${
      active ? 'text-[#e6dfcc] font-bold' : 'text-[#c69f69] hover:text-white'
    }`;

  const subLinkClass = (active) =>
    `block py-1.5 transition-colors duration-200 ${
      active ? 'text-[#c69f69] font-semibold' : 'text-[#d8cfaa]/85 hover:text-[#c69f69]'
    }`;

  return (
    <>
      {/* Backdrop Overlay for Mobile / Tablet Drawer */}
      {isOpen && (
        <div
          onClick={closeSidebar}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden cursor-pointer"
          aria-hidden="true"
        />
      )}

      {/* Left Sidebar Panel — always visible on lg+ when there is space, drawer on mobile */}
      <aside
        aria-label="Primary Navigation"
        className={`w-64 h-screen fixed left-0 top-0 bg-[#161412] text-[#c69f69] border-r border-[#c69f69]/30 flex flex-col justify-between py-7 px-6 font-['Oswald'] tracking-wider z-50 transition-transform duration-300 ease-in-out lg:translate-x-0 overflow-y-auto ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div>
          {/* Brand Logo Header */}
          <div className="flex items-center mb-7 pb-5 border-b border-[#c69f69]/20">
            <Link to="/" onClick={closeSidebar} className="flex items-center gap-3 group">
              <img
                src={`${import.meta.env.BASE_URL}assets/home_logo.png`}
                alt="Old Northmen's Mead Logo"
                className="w-12 h-12 object-contain brightness-125 contrast-110 transition-transform duration-300 group-hover:scale-105"
              />
              <span className="text-sm font-bold leading-tight text-[#e6dfcc] tracking-widest">
                OLD
                <br />
                NORTHMEN&apos;S
                <br />
                MEAD
              </span>
            </Link>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-col space-y-2.5 text-sm">
            <Link to="/" onClick={closeSidebar} className={linkClass(isActive('/'))}>
              <span className="w-5 text-center text-xs text-[#c69f69]">&#9670;</span>
              <span>THE HALL</span>
            </Link>

            <div>
              <Link
                to="/profiles"
                onClick={closeSidebar}
                className={linkClass(pathname === '/profiles' || pathname.startsWith('/profile/'))}
              >
                <span className="w-5 text-center text-xs text-[#c69f69]">&#9670;</span>
                <span>THE FIVE PROFILES</span>
              </Link>
              <div className="pl-7 mt-1 space-y-0.5 text-xs tracking-widest uppercase border-l border-[#c69f69]/20 ml-2.5">
                <Link to="/profile/oak-n-orange" onClick={closeSidebar} className={subLinkClass(pathname === '/profile/oak-n-orange')}>
                  Oak-N-Orange
                </Link>
                <Link to="/profile/odrerir" onClick={closeSidebar} className={subLinkClass(pathname === '/profile/odrerir')}>
                  Óðrerir
                </Link>
                <Link to="/profile/herbal" onClick={closeSidebar} className={subLinkClass(pathname === '/profile/herbal')}>
                  Herbal
                </Link>
                <Link to="/profile/apple-spiced" onClick={closeSidebar} className={subLinkClass(pathname === '/profile/apple-spiced')}>
                  Apple-Spiced
                </Link>
                <Link to="/profile/holiday-spiced" onClick={closeSidebar} className={subLinkClass(pathname === '/profile/holiday-spiced')}>
                  Holiday-Spiced
                </Link>
              </div>
            </div>

            <Link to="/craft" onClick={closeSidebar} className={linkClass(pathname === '/craft')}>
              <span className="w-5 text-center text-xs text-[#c69f69]">&#9670;</span>
              <span>THE CRAFT</span>
            </Link>

            <div>
              <Link
                to="/announcements"
                onClick={closeSidebar}
                className={linkClass(pathname.startsWith('/announcements'))}
              >
                <span className="w-5 text-center text-xs text-[#c69f69]">&#9670;</span>
                <span>ANNOUNCEMENTS</span>
              </Link>
              <div className="pl-7 mt-1 space-y-0.5 text-xs tracking-widest uppercase border-l border-[#c69f69]/20 ml-2.5">
                <Link to="/announcements/upcoming" onClick={closeSidebar} className={subLinkClass(pathname === '/announcements/upcoming')}>
                  Upcoming Events
                </Link>
                <Link to="/announcements/past" onClick={closeSidebar} className={subLinkClass(pathname === '/announcements/past')}>
                  Past Events
                </Link>
              </div>
            </div>

            <Link to="/#fellowship" onClick={closeSidebar} className={linkClass(isActive('/', '#fellowship'))}>
              <span className="w-5 text-center text-xs text-[#c69f69]">&#9670;</span>
              <span>FELLOWSHIP</span>
            </Link>
            <Link to="/#credo" onClick={closeSidebar} className={linkClass(isActive('/', '#credo'))}>
              <span className="w-5 text-center text-xs text-[#c69f69]">&#9670;</span>
              <span>THE FOUNDER&apos;S CREDO</span>
            </Link>
          </nav>
        </div>

        {/* Brand Credo Footer */}
        <div className="pt-6 mt-6 border-t border-[#c69f69]/20 text-center space-y-3">
          <p className="text-[11px] leading-relaxed tracking-[0.18em] text-[#d8cfaa]/75 uppercase">
            Rooted in Heritage.
            <br />
            Forged Through Necessity.
            <br />
            Shared in Fellowship.
            <br />
            Guided by Honor.
          </p>
          <p className="text-[10px] text-[#c69f69]/60 font-['Inter'] tracking-wider uppercase">
            &copy; Old Northmen&apos;s Mead
          </p>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
