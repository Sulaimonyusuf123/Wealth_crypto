import React, { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { Search, Clock, Wallet, Bell, ChevronDown, LogOut, Menu, X, ChevronRight } from 'lucide-react';
import headImg from '../Images/frame.png';
import wiseLogo from '../Images/frame.png';
import homeIcon from '../Images/home.png';
import marketIcon from '../Images/market.png';
import exchangeIcon from '../Images/exchange.png';
import spotIcon from '../Images/spot.png';
import copyTradingIcon from '../Images/trade.png';
import teslaIcon from '../Images/tesla.png';
import walletIcon from '../Images/wallet.png';
import assetIcon from '../Images/asset.png';
import orderIcon from '../Images/spot.png';

// Sidebar Component
const Sidebar = ({ isMobileOpen, onClose }) => {
  const [expandedMenus, setExpandedMenus] = useState({ asset: false, orders: false });
  const navigate = useNavigate();
  const location = useLocation();

  const toggleMenu = (menu) => {
    setExpandedMenus(prev => ({ ...prev, [menu]: !prev[menu] }));
  };

  const menuItems = [
    { id: 'home', icon: homeIcon, label: 'Home', path: '/dashboard' },
    { id: 'market', icon: marketIcon, label: 'Market', path: '/dashboard/market' },
    { id: 'exchange', icon: exchangeIcon, label: 'Exchange', path: '/dashboard/exchange' },
    { id: 'spot', icon: spotIcon, label: 'Spot', path: '/dashboard/spot' },
    { id: 'shops', icon: spotIcon, label: 'Shop', path: '/dashboard/shops' },
    { id: 'copy-trading', icon: copyTradingIcon, label: 'Copy Trading', path: '/dashboard/copy-trading' },
    { id: 'tesla-news', icon: teslaIcon, label: 'Tesla News', path: '/dashboard/tesla-news' },
    { id: 'wallet', icon: walletIcon, label: 'Wallet', path: '/dashboard/wallet' },
    { 
      id: 'asset', 
      icon: assetIcon, 
      label: 'Asset',
      submenu: [
        { label: 'Overview', path: '/dashboard/asset/overview' },
        { label: 'Deposit', path: '/dashboard/asset/deposit' },
        { label: 'Withdraw', path: '/dashboard/asset/withdraw' }
      ]
    },
    { 
      id: 'orders', 
      icon: orderIcon, 
      label: 'Order & Trades',
      submenu: [
        { label: 'Open Orders', path: '/dashboard/orders/open' },
        { label: 'Order History', path: '/dashboard/orders/history' },
        { label: 'Trade History', path: '/dashboard/orders/trades' }
      ]
    }
  ];

  const handleNavigation = (path) => {
    navigate(path);
    if (onClose) onClose();
  };

  const handleLogout = () => {
    // Add your logout logic here
    navigate('/login');
    if (onClose) onClose();
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        w-64 bg-[#141416] border-r border-gray-800 flex flex-col h-screen
        fixed lg:relative z-50
        transform transition-transform duration-300 ease-in-out
        ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Mobile Close Button */}
        <button
          onClick={onClose}
          className="lg:hidden absolute top-4 right-4 text-gray-400 hover:text-white p-2 touch-manipulation active:bg-gray-800 rounded z-10"
          aria-label="Close menu"
        >
          <X size={24} />
        </button>

        {/* Logo */}
        <div className="p-6 flex items-center gap-3">
          <img src={wiseLogo} alt="Wealth Wise" className="h-8" />
          <h1 className="text-xl font-bold text-white">Wealth Wise</h1>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 overflow-y-auto scrollbar-hide">
          <style jsx>{`
            .scrollbar-hide::-webkit-scrollbar {
              display: none;
            }
            .scrollbar-hide {
              -ms-overflow-style: none;
              scrollbar-width: none;
            }
          `}</style>
          {menuItems.map((item) => (
            <div key={item.id} className="mb-1">
              <button
                onClick={() => {
                  if (item.submenu) {
                    toggleMenu(item.id);
                  } else {
                    handleNavigation(item.path);
                  }
                }}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-colors touch-manipulation ${
                  isActive(item.path) ? 'bg-[#8B4513] text-white' : 'text-gray-400 hover:bg-gray-800/50'
                }`}
              >
                <div className="flex items-center gap-3">
                  {typeof item.icon === 'string' ? (
                    <img src={item.icon} alt={item.label} className="w-5 h-5" />
                  ) : (
                    <item.icon size={20} />
                  )}
                  <span className="font-medium">{item.label}</span>
                </div>
                {item.submenu && (
                  <ChevronDown
                    size={16}
                    className={`transition-transform ${expandedMenus[item.id] ? 'rotate-180' : ''}`}
                  />
                )}
              </button>

              {/* Submenu */}
              {item.submenu && expandedMenus[item.id] && (
                <div className="ml-4 mt-1 space-y-1">
                  {item.submenu.map((subItem) => (
                    <button
                      key={subItem.path}
                      onClick={() => handleNavigation(subItem.path)}
                      className={`w-full text-left px-8 py-2 rounded-lg text-sm transition-colors touch-manipulation ${
                        isActive(subItem.path) ? 'text-white bg-gray-800/50' : 'text-gray-400 hover:text-white'
                      }`}
                    >
                      {subItem.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Logout Button */}
        <div className="p-4 border-t border-gray-800">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-500 hover:bg-gray-800/50 transition-colors touch-manipulation"
          >
            <LogOut size={20} />
            <span className="font-medium">Log out</span>
          </button>
        </div>
      </aside>
    </>
  );
};

// Header Component
const Header = ({ onMenuClick }) => {
  const handleClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    console.log('Menu button clicked!'); // Debug log
    if (onMenuClick) {
      onMenuClick();
    } else {
      console.error('onMenuClick is not defined!');
    }
  };

  return (
    <header className="bg-[#18191D] border-b border-gray-800 px-4 lg:px-8 py-4 relative z-30">
      <div className="flex items-center justify-between">
        {/* Mobile Menu Button */}
        <button
          onClick={handleClick}
          onTouchEnd={handleClick}
          type="button"
          className="lg:hidden text-gray-400 hover:text-white transition-colors p-2 -ml-2 touch-manipulation active:bg-gray-800 rounded-lg min-w-[44px] min-h-[44px] flex items-center justify-center"
          aria-label="Open menu"
          style={{ WebkitTapHighlightColor: 'rgba(255, 255, 255, 0.1)' }}
        >
          <Menu size={24} />
        </button>

        <h1 className="text-xl lg:text-2xl font-bold text-white">
          <span className="text-teal-400"></span>
        </h1>

        <div className="flex items-center gap-3 lg:gap-6">
          <button className="text-gray-400 hover:text-white transition-colors hidden sm:block p-2 touch-manipulation">
            <Search size={20} />
          </button>
          <button className="text-gray-400 hover:text-white transition-colors hidden sm:block p-2 touch-manipulation">
            <Clock size={20} />
          </button>
          <button className="text-gray-400 hover:text-white transition-colors hidden md:block p-2 touch-manipulation">
            <Wallet size={20} />
          </button>
          <button className="text-gray-400 hover:text-white transition-colors relative p-2 touch-manipulation">
            <Bell size={20} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
          <img
            src={headImg}
            alt="User"
            className="w-8 h-8 lg:w-10 lg:h-10 rounded-full object-cover cursor-pointer"
          />
        </div>
      </div>
    </header>
  );
};

// Layout Component (not used in your setup, but included for reference)
const DashboardLayout = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleMenuToggle = () => {
    console.log('Toggle called, current state:', isMobileMenuOpen); // Debug log
    setIsMobileMenuOpen(prev => {
      console.log('New state will be:', !prev); // Debug log
      return !prev;
    });
  };

  const handleMenuClose = () => {
    console.log('Close called'); // Debug log
    setIsMobileMenuOpen(false);
  };

  console.log('DashboardLayout render, menu open:', isMobileMenuOpen); // Debug log

  return (
    <div className="flex h-screen bg-black overflow-hidden">
      <Sidebar 
        isMobileOpen={isMobileMenuOpen} 
        onClose={handleMenuClose} 
      />
      <div className="flex-1 flex flex-col w-full lg:w-auto min-w-0">
        <Header onMenuClick={handleMenuToggle} />
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

// Export only Sidebar and Header since you're using them separately
export { Sidebar, Header };