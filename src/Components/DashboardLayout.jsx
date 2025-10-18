import React from 'react';
import { Outlet } from 'react-router-dom';
import DashHeader from "../Components/DashHeader"
import Nav from '../Components/Nav';

const DashboardLayout = () => {
  return (
    <div className="flex h-screen overflow-hidden">
      {/* Fixed Navbar on the left */}
      <Nav />
      
      {/* Main content area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Fixed Header on top */}
        <DashHeader />
        
        {/* Scrollable content area - This is where your Account component renders */}
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;