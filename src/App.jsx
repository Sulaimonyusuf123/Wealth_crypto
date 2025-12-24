import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Shop } from './Components/Shop';
import { LnadingPage } from './Components/LnadingPage';
import Nav from './Components/Nav';
import { Footer } from './Components/Footer';
import { DashboardLayout } from './Components/Dashboard/DashboardLayout';
import { ProdDetails } from './Components/Dashboard/ProdDetails';
import { Shops } from './Components/Dashboard/Shops';
import { ProductDetails } from "./Components/ProductDetails";

// Import BOTH components from the SAME file
import { LoginPage, RegisterPage } from './Components/Auth/SignUp';
import { CartProvider } from './Components/Auth/CartContext';

export const App = () => {
  return (
    <CartProvider>
      <Routes>
        <Route path="/" element={<LnadingPage />} />
        <Route path="/shop" element={
          <>
            <Nav />
            <Shop />
            <Footer />
          </>
        } />
        <Route path="/product/:id" element={
          <>
            <Nav />
            <ProductDetails />
            <Footer />
          </>
        } />
        
        {/* Two separate routes, but both components come from the same file */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        
        {/* Dashboard routes - nested routes */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route path="shops" element={<Shops />} />
          <Route path="prodDetials/:id" element={<ProdDetails />} />
        </Route>
      </Routes>
    </CartProvider>
  );
};