import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import WorkOrderList from './pages/WorkOrder/WorkOrderList';
import WorkOrderInternalCreate from './pages/WorkOrder/WorkOrderInternalCreate';
import WorkOrderExternalCreate from './pages/WorkOrder/WorkOrderExternalCreate';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/work-order" element={<WorkOrderList />} />
          <Route path="/work-order/create-internal" element={<WorkOrderInternalCreate />} />
          <Route path="/work-order/create-external" element={<WorkOrderExternalCreate />} />
          
          {/* Catch all for presentation */}
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
