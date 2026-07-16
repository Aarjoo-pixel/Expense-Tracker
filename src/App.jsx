import "./App.css";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Footer from "./components/Footer";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import AIAssistant from "./pages/AIAssistant";


function App() {
  return (
    <Routes>

      <Route
        path="/"
        element={
          <>
            <Navbar />
            <Hero />
            <Features />
            <Footer />
          </>
        }
      />


      <Route
        path="/login"
        element={<Login />}
      />


      <Route
        path="/signup"
        element={<Signup />}
      />


      <Route
        path="/dashboard"
        element={<Dashboard />}
      />


      <Route
        path="/ai"
        element={<AIAssistant />}
      />


    </Routes>
  );
}


export default App;