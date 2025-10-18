import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Home, ArrowLeftRight, Users, DollarSign, Settings, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { to: '/dashboard', icon: Home, label: 'Dashboard', end: true },
    { to: '/dashboard/transactions', icon: ArrowLeftRight, label: 'Transactions' },
    { to: '/dashboard/accounts', icon: Users, label: 'Accounts' },
    { to: '/dashboard/loans', icon: DollarSign, label: 'Loans' },
    { to: '/dashboard/settings', icon: Settings, label: 'Setting' }
  ];

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow-lg"
      >
        {isOpen ? <X size={24} className="text-gray-600" /> : <Menu size={24} className="text-gray-600" />}
      </button>

      {/* Overlay */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed lg:relative w-56 bg-white border-r border-gray-200 flex flex-col h-full z-40 transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Logo */}
        <div className="p-6 flex items-center gap-3 border-b border-gray-200">
          <div className="w-10 h-10 bg-teal-500 rounded-lg flex items-center justify-center text-white text-xl">
            🏛️
          </div>
          <span className="font-bold text-teal-600 text-lg">TURKRYISBANK</span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4">
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-colors ${
                    isActive ? 'bg-teal-50 text-teal-600 font-medium' : 'text-gray-600 hover:bg-gray-50'
                  }`
                }
              >
                <Icon size={20} />
                <span>{link.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>
    </>
  );
};

export default Navbar;