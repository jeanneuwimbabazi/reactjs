import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Sidebar from "./Component/Sidebar";
import Home from "./Component/Home";
import Contact from "./Component/Contact";
import Footer from "./Component/Footer";
import About from "./Component/About";
import Login from "./Component/Login";
import Signup from "./Component/Signup";
import ForgotPassword from "./Component/ForgotPassword";
import Team from "./Component/Team";
import AdminDashboard from "./Component/AdminDashboard";
import Users from "./Component/Users";
import { AuthProvider } from "./Component/AuthContext";
import "./App.css";

function AppContent() {
  const location = useLocation();
  const isAuthPage = location.pathname === "/" || location.pathname === "/login" || location.pathname === "/signup" || location.pathname === "/forgot-password";

  return (
    <div className="app-container">
      {!isAuthPage && <Sidebar />}

      <div className="main-content">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/home" element={<Home />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
          <Route path="/team" element={<Team />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/users" element={<Users />} />
        </Routes>
      </div>

      {!isAuthPage && <Footer />}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
