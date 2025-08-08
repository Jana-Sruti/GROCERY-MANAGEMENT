import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Register from './Pages/Register';
import LoginSignup from './Pages/LoginSignup';  // Import LoginSignup component
import Dashboard from './Pages/Dashboard'; // Import Dashboard component
import PurchaseRequest from './Pages/PurchaseRequest'; // Import Resource component
import PurchaseRequest1 from './Pages/PurchaseRequest1'; // Import Resource component
import PurchaseRequest2 from './Pages/PurchaseRequest2'; // Import Resource component

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Register />} />
          <Route path="/LoginSignup" element={<LoginSignup />} />
          <Route path="/dashboard" element={<Dashboard />} />  {/* Route for Dashboard */}
          <Route path="/purchaserequest" element={<PurchaseRequest />} />   {/* Route for Resource */}
          <Route path="/purchaserequest1" element={<PurchaseRequest1 />} />   {/* Route for Resource */}
          <Route path="/purchaserequest2" element={<PurchaseRequest2 />} />   {/* Route for Resource */}
        </Routes>
      </div>
    </Router>
  );
}

export default App;
