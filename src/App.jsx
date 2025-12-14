import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { LnadingPage } from './Components/LnadingPage';
import { DashboardLayout } from './Components/Dashboard/DashboardLayout';
import { ProdDetails } from './Components/Dashboard/ProdDetails';
import { Shops } from './Components/Dashboard/Shops';



export const App = () => {
  return (
    <Routes>
     
      <Route path="/" element={<LnadingPage />} />
      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route path="shops" element={<Shops/>} />
        <Route path="prodDetials/:id" element={<ProdDetails />} />
      </Route>
    </Routes>
  );
};