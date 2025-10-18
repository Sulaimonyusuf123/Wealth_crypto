import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import BankingLandingPage from './Components/Header';
import Footer from './Components/Footer';
import { SignUp } from './Components/SignUp';
import { Login } from './Components/Login';
import DashboardLayout from './Components/DashboardLayout';
import AccountComponent from './Components/Account';
import { Settings } from './Components/Settings';
import { Loans } from './Components/Loans';
import { Transactions } from './Components/Transactions';
import { Dashboard } from './Components/Dashboard';





const App = () => {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-white">
        <Routes>
          {/* Home Page Route */}
          <Route 
            path="/" 
            element={
              <>
                <BankingLandingPage />
              </>
            } 
          />
          
          {/* Sign Up Route */}
          <Route path="/signup" element={<SignUp />} />
          
          {/* Login Route */}
          <Route path="/login" element={<Login />} />
          
          {/* Dashboard Routes - All use the DashboardLayout */}
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="accounts" element={<AccountComponent />} />
            <Route path="transactions" element={<Transactions />} />
            <Route path="loans" element={<Loans />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default App;