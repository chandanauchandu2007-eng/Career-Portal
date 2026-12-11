import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import ForgotPassword from "./pages/ForgotPassword.jsx";
import ResetPassword from "./pages/ResetPassword.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Careers from "./pages/Careers.jsx";
import CareerDetail from "./pages/CareerDetail.jsx";
import Test from "./pages/Test.jsx";
import Result from "./pages/Result.jsx";
import Calendar from "./pages/Calendar.jsx";
import Counselors from "./pages/Counselors.jsx";
import Alerts from "./pages/Alerts.jsx";
import About from "./pages/About.jsx";
import Trends from "./pages/Trends.jsx";

export default function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/careers/:slug" element={<CareerDetail />} />
          <Route path="/calendar" element={<Calendar />} />
          <Route path="/counselors" element={<Counselors />} />
          <Route path="/alerts" element={<Alerts />} />
          <Route path="/trends" element={<Trends />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password/:token" element={<ResetPassword />} />
          <Route
            path="/dashboard"
            element={<ProtectedRoute><Dashboard /></ProtectedRoute>}
          />
          <Route
            path="/test"
            element={<ProtectedRoute><Test /></ProtectedRoute>}
          />
          <Route
            path="/results"
            element={<ProtectedRoute><Result /></ProtectedRoute>}
          />
        </Routes>
      </main>
    </>
  );
}