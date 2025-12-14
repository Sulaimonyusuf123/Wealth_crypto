import React, { useState } from 'react';
import { Outlet } from 'react-router-dom'; 
import { Sidebar } from '../Dashboard/SideBar';
import { Header } from '../Dashboard/SideBar';

export const DashboardLayout = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleMenuToggle = () => {
    setIsMobileMenuOpen(prev => !prev);
  };

  const handleMenuClose = () => {
    setIsMobileMenuOpen(false);
  };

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