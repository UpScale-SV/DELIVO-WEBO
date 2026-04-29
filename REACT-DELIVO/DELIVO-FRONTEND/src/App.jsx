import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import './App.css';

import RegisterPage from './RegisterPage';
import LoginPage from './LoginPage';
import CourierDashboard from './CourierDashboard';
import HomePage from "./HomePage"; 
import ActiveDelivery from './ActiveDelivery';
import SenderDashboard from './SenderDashboard';
import Shipment from "./Shipment";
import CompleteDelivery from './CompleteDelivery';
import ForgotpasPage from './ForgotpasPage';
import ProfilePage from "./ProfilePage";
import DeliveryHistory from "./DeliveryHistory";
import ContactPage from "./ContactPage";



function App() {
  return (
    <Router>
      <Routes>

        {/* AUTH */}
        <Route path="/" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot" element={<ForgotpasPage />} />

        {/* MAIN FLOW */}
        <Route path="/home" element={<HomePage />} /> 
        <Route path="/courier-dashboard" element={<CourierDashboard />} />

        {/* OPTIONAL / EXTRA */}
        <Route path="/active" element={<ActiveDelivery />} />
        <Route path="/sender" element={<SenderDashboard />} />
        <Route path="/shipment" element={<Shipment />} />
        <Route path="/complete" element={<CompleteDelivery />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/profile/history" element={<DeliveryHistory />} />
        <Route path="/contact" element={<ContactPage />} />
     
        {/* REDIRECT */}
        <Route path="*" element={<Navigate to="/" />} />

      </Routes>
    </Router>
  );
}

export default App;