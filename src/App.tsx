import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import { ServiceProvider } from "./contexts/ServiceContext"
import { AuthProvider } from "./contexts/AuthContext"
import HomePage from "./pages/HomePage"
import ServicesPage from "./pages/ServicesPage"
import ProviderProfilePage from "./pages/ProviderProfilePage"
import DashboardPage from "./pages/DashboardPage"
import PaymentPage from "./pages/PaymentPage"
import LoginPage from "./pages/LoginPage"
import RegisterPage from "./pages/RegisterPage"
import "./App.css"

function App() {
  return (
    <AuthProvider>
      <ServiceProvider>
        <Router>
          <div className="App">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/provider/:id" element={<ProviderProfilePage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/payment" element={<PaymentPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
            </Routes>
          </div>
        </Router>
      </ServiceProvider>
    </AuthProvider>
  )
}

export default App
