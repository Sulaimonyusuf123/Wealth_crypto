import React, { useState, useRef, useEffect } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { Search, Clock, Wallet, Bell, ChevronDown, Heart, ShoppingCart, LogOut, Menu, X, ChevronRight, Trash2 } from 'lucide-react';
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
import { useCart } from '../Auth/CartContext';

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
      { id: 'shops', icon: spotIcon, label: 'Shop', path: '/dashboard/shops' },
    { id: 'market', icon: marketIcon, label: 'Market', path: '/dashboard/market' },
    { id: 'exchange', icon: exchangeIcon, label: 'Exchange', path: '/dashboard/exchange' },
    { id: 'spot', icon: spotIcon, label: 'Spot', path: '/dashboard/spot' },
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

const Header = ({ onMenuClick }) => {
  const { 
    cartItems, 
    cartCount, 
    cartTotal, 
    showCartDropdown, 
    setShowCartDropdown,
    removeFromCart,
    updateQuantity,
    shortlistItems,
    showShortlistDropdown,
    setShowShortlistDropdown,
    removeFromShortlist
  } = useCart();
  
  const navigate = useNavigate();
  const cartDropdownRef = useRef(null);
  const shortlistDropdownRef = useRef(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (cartDropdownRef.current && !cartDropdownRef.current.contains(event.target)) {
        setShowCartDropdown(false);
      }
      if (shortlistDropdownRef.current && !shortlistDropdownRef.current.contains(event.target)) {
        setShowShortlistDropdown(false);
      }
    };

    if (showCartDropdown || showShortlistDropdown) {
      // Use setTimeout to prevent immediate closing
      setTimeout(() => {
        document.addEventListener('mousedown', handleClickOutside);
      }, 0);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showCartDropdown, showShortlistDropdown, setShowCartDropdown, setShowShortlistDropdown]);

  const handleClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (onMenuClick) {
      onMenuClick();
    }
  };

  const toggleCartDropdown = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setShowCartDropdown(prev => !prev);
    setShowShortlistDropdown(false);
  };

  const toggleShortlistDropdown = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setShowShortlistDropdown(prev => !prev);
    setShowCartDropdown(false);
  };

  return (
    <header className="bg-[#18191D] border-b border-gray-800 px-4 lg:px-8 py-4 sticky top-0 z-50">
      <div className="flex items-center justify-between">
        {/* Mobile Menu Button */}
        <button
          onClick={handleClick}
          onTouchEnd={handleClick}
          type="button"
          className="lg:hidden text-gray-400 hover:text-white transition-colors p-2 -ml-2 touch-manipulation active:bg-gray-800 rounded-lg min-w-[44px] min-h-[44px] flex items-center justify-center"
          aria-label="Open menu"
        >
          <Menu size={24} />
        </button>

        <h1 className="text-xl lg:text-2xl font-bold text-white">
        </h1>

        <div className="flex items-center gap-2 sm:gap-3 lg:gap-6">
          <button className="text-gray-400 hover:text-white transition-colors hidden sm:block p-2">
            <Search size={20} />
          </button>
          <button className="text-gray-400 hover:text-white transition-colors hidden sm:block p-2">
            <Clock size={20} />
          </button>
          <button className="text-gray-400 hover:text-white transition-colors hidden md:block p-2">
            <Wallet size={20} />
          </button>

          {/* Shortlist Icon */}
          <div className="relative" ref={shortlistDropdownRef}>
            <button 
              onClick={toggleShortlistDropdown}
              className="text-gray-400 hover:text-white transition-colors relative p-2"
            >
              <Heart size={20} />
              {shortlistItems.length > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-pink-500 rounded-full text-white text-xs flex items-center justify-center">
                  {shortlistItems.length}
                </span>
              )}
            </button>

            {/* Shortlist Dropdown */}
            {showShortlistDropdown && (
              <div className="fixed sm:absolute right-2 sm:right-0 left-2 sm:left-auto top-16 sm:top-auto sm:mt-2 w-auto sm:w-80 md:w-96 bg-[#18191D] border border-gray-700 rounded-lg shadow-2xl z-50 max-h-[calc(100vh-80px)] sm:max-h-[600px] flex flex-col">
                <div className="p-3 sm:p-4 border-b border-gray-700 flex justify-between items-center flex-shrink-0">
                  <h3 className="font-bold text-white text-sm sm:text-base">My Shortlist ({shortlistItems.length})</h3>
                  <button 
                    onClick={() => setShowShortlistDropdown(false)}
                    className="text-gray-400 hover:text-white"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto">
                  {shortlistItems.length === 0 ? (
                    <div className="p-8 text-center text-gray-400">
                      <Heart size={48} className="mx-auto mb-2 opacity-50" />
                      <p>Your shortlist is empty</p>
                    </div>
                  ) : (
                    shortlistItems.map((item) => (
                      <div key={item.id} className="p-3 border-b border-gray-800 hover:bg-gray-800/50 flex gap-3">
                        <img src={item.image} alt={item.name} className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <h4 className="text-white font-medium text-sm truncate">{item.name}</h4>
                          <p className="text-orange-500 font-bold text-sm sm:text-base">${item.price.toLocaleString()}</p>
                        </div>
                        <button
                          onClick={() => removeFromShortlist(item.id)}
                          className="text-red-500 hover:text-red-400 flex-shrink-0"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    ))
                  )}
                </div>

                {shortlistItems.length > 0 && (
                  <div className="p-3 sm:p-4 border-t border-gray-700 flex-shrink-0">
                    <button 
                      onClick={() => {
                        navigate('/dashboard/shops');
                        setShowShortlistDropdown(false);
                      }}
                      style={{backgroundColor: '#FF9A27'}}
                      className="w-full hover:bg-orange-600 text-white py-2 sm:py-2.5 rounded-lg font-medium transition-colors text-sm sm:text-base"
                    >
                      View All Shortlist
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Cart Icon */}
          <div className="relative" ref={cartDropdownRef}>
            <button 
              onClick={toggleCartDropdown}
              className="text-gray-400 hover:text-white transition-colors relative p-2"
            >
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-orange-500 rounded-full text-white text-xs flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Cart Dropdown */}
            {showCartDropdown && (
              <div className="fixed sm:absolute right-2 sm:right-0 left-2 sm:left-auto top-16 sm:top-auto sm:mt-2 w-auto sm:w-96 md:w-[420px] bg-[#18191D] border border-gray-700 rounded-lg shadow-2xl z-50 max-h-[calc(100vh-80px)] sm:max-h-[600px] flex flex-col">
                <div className="p-3 sm:p-4 border-b border-gray-700 flex justify-between items-center flex-shrink-0">
                  <h3 className="font-bold text-white text-sm sm:text-base">Shopping Cart ({cartCount})</h3>
                  <button 
                    onClick={() => setShowCartDropdown(false)}
                    className="text-gray-400 hover:text-white"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto">
                  {cartItems.length === 0 ? (
                    <div className="p-8 text-center text-gray-400">
                      <ShoppingCart size={48} className="mx-auto mb-2 opacity-50" />
                      <p>Your cart is empty</p>
                    </div>
                  ) : (
                    cartItems.map((item) => (
                      <div key={item.id} className="p-3 border-b border-gray-800 hover:bg-gray-800/50">
                        <div className="flex gap-3">
                          <img src={item.image} alt={item.name} className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded flex-shrink-0" />
                          <div className="flex-1 min-w-0">
                            <h4 className="text-white font-medium text-sm truncate">{item.name}</h4>
                            <p className="text-orange-500 font-bold text-sm sm:text-base">${item.price.toLocaleString()}</p>
                            <div className="flex items-center gap-2 mt-2">
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                className="w-7 h-7 bg-gray-700 hover:bg-gray-600 rounded text-white text-sm flex items-center justify-center"
                              >
                                -
                              </button>
                              <span className="text-white text-sm min-w-[20px] text-center">{item.quantity}</span>
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="w-7 h-7 bg-gray-700 hover:bg-gray-600 rounded text-white text-sm flex items-center justify-center"
                              >
                                +
                              </button>
                            </div>
                          </div>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="text-red-500 hover:text-red-400 self-start flex-shrink-0"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {cartItems.length > 0 && (
                  <div className="p-3 sm:p-4 border-t border-gray-700 flex-shrink-0">
                    <div className="flex justify-between mb-3">
                      <span className="text-gray-400 text-sm sm:text-base">Total:</span>
                      <span className="text-white font-bold text-base sm:text-lg">${cartTotal.toLocaleString()}</span>
                    </div>
                    <button 
                      onClick={() => {
                        navigate('/dashboard/checkout');
                        setShowCartDropdown(false);
                      }}
                      style={{backgroundColor: '#FF9A27'}}
                      className="w-full hover:bg-orange-600 text-white py-2 sm:py-2.5 rounded-lg font-medium transition-colors text-sm sm:text-base"
                    >
                      Checkout
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          <button className="text-gray-400 hover:text-white transition-colors relative p-2 hidden sm:block">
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

// Layout Component
const DashboardLayout = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleMenuToggle = () => {
    console.log('Toggle called, current state:', isMobileMenuOpen);
    setIsMobileMenuOpen(prev => {
      console.log('New state will be:', !prev);
      return !prev;
    });
  };

  const handleMenuClose = () => {
    console.log('Close called');
    setIsMobileMenuOpen(false);
  };

  console.log('DashboardLayout render, menu open:', isMobileMenuOpen);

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

// Export components
export { Sidebar, Header };
export default DashboardLayout;