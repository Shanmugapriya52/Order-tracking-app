import { BrowserRouter, Routes, Route } from "react-router-dom";
import Intro from "./pages/Intro";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import PlaceOrderPage from "./pages/PlaceOrderPage";

// Company pages
import CompanyDashboard from "./pages/CompanyDashboard";
import CompanyLogin from "./pages/CompanyLogin";
import CompanyRegister from "./pages/CompanyRegister";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Intro / User Auth */}
        <Route path="/" element={<Intro />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* User Dashboard */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/place-order/:productId" element={<PlaceOrderPage />} />

        {/* Company Routes */}
        <Route path="/company-register" element={<CompanyRegister />} />
        <Route path="/company-login" element={<CompanyLogin />} />
        <Route path="/company-dashboard" element={<CompanyDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;