import React from 'react';
import { useLocation } from 'react-router-dom';
import { Search, Settings, Bell } from 'lucide-react';

const Header = () => {
  const location = useLocation();
  
  // Get page title based on current route
  const getPageTitle = () => {
    const path = location.pathname;
    if (path === '/dashboard') return 'Dashboard';
    if (path.includes('accounts')) return 'Accounts';
    if (path.includes('transactions')) return 'Transactions';
    if (path.includes('loans')) return 'Loans';
    if (path.includes('settings')) return 'Settings';
    return 'Dashboard';
  };

  return (
    <div className="bg-white border-b border-gray-200 px-4 md:px-8 py-4 flex items-center justify-between">
      <h1 className="text-xl md:text-3xl font-bold text-gray-800 ml-12 lg:ml-0">{getPageTitle()}</h1>
      
      <div className="flex items-center gap-2 md:gap-6">
        {/* Search Bar */}
        <div className="relative hidden sm:block">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search for something"
            className="pl-10 pr-4 py-2 w-40 md:w-60 lg:w-80 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
          />
        </div>
        
        {/* Mobile Search Icon */}
        <button className="sm:hidden p-2 hover:bg-gray-100 rounded-full transition-colors">
          <Search className="text-gray-600" size={20} />
        </button>
        
        {/* Settings Icon */}
        <button className="p-2 hover:bg-gray-100 rounded-full transition-colors hidden md:block">
          <Settings className="text-gray-600" size={24} />
        </button>
        
        {/* Notifications Icon */}
        <button className="p-2 hover:bg-gray-100 rounded-full transition-colors relative">
          <Bell className="text-gray-600" size={20} md:size={24} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        
        {/* User Avatar */}
        <button className="w-8 h-8 md:w-10 md:h-10 rounded-full overflow-hidden border-2 border-gray-200 hover:border-teal-500 transition-colors">
          <img 
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop" 
            alt="User" 
            className="w-full h-full object-cover"
          />
        </button>
      </div>
    </div>
  );
};

export default Header;