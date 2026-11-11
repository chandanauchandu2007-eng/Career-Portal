import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";

export default function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<h2>Login page coming next</h2>} />
          <Route path="/register" element={<h2>Signup page coming next</h2>} />
        </Routes>
      </main>
    </>
  );
}