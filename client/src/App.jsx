
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

import Button from "./components/common/Button";
import Card from "./components/common/Card";

import Features from "./components/landing/Features";
import HowItWorks from "./components/landing/HowItWorks";
import DashboardPreview from "./components/landing/DashboardPreview";
import About from "./components/landing/About";
import FinalCTA from "./components/landing/FinalCTA";

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import ForgotPassword from "./pages/auth/ForgotPassword";

const Home = () => {
  return (
    <>
      <Navbar />

      <main>
        {/* Hero Section */}
        <section
          id="home"
          className="min-h-screen flex flex-col items-center justify-center px-6 pt-28 pb-20 relative overflow-hidden"
        >
          <div className="absolute top-20 left-1/4 w-72 h-72 bg-purple-600/10 blur-[120px] rounded-full pointer-events-none" />

          <div className="absolute bottom-20 right-1/4 w-72 h-72 bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none" />

          <div className="relative z-10 max-w-5xl mx-auto text-center">

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/20 bg-purple-500/10 mb-8">
              <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />

              <span className="text-purple-300 text-sm font-medium">
                AI-Powered Career Intelligence
              </span>
            </div>

            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-tight tracking-tight">
              Build Your Career
              <br />
              <span className="gradient-text">
                With Intelligence.
              </span>
            </h1>

            <p className="mt-7 text-gray-400 text-base md:text-lg leading-8 max-w-2xl mx-auto">
              Analyze your resume, discover skill gaps, and
              generate job-specific resumes with CareerForge AI.
              Take control of your career with intelligent
              insights and personalized guidance.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mt-10 justify-center">
              <Button onClick={() => window.location.href = "/register"}>
                Analyze My Resume
              </Button>

              <a href="#features">
                <Button variant="secondary">
                  Explore Features
                </Button>
              </a>
            </div>

            <div className="mt-20 max-w-2xl mx-auto">
              <Card className="text-center py-8 px-6 glow-purple">
                <h2 className="text-2xl md:text-3xl font-bold">
                  Welcome to CareerForge AI
                </h2>

                <p className="text-gray-400 mt-4">
                  Your intelligent career companion.
                </p>
              </Card>
            </div>

          </div>
        </section>

        <Features />
        <HowItWorks />
        <DashboardPreview />
        <About />
        <FinalCTA />
      </main>

      <Footer />
    </>
  );
};

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      <Route
        path="*"
        element={
          <div className="min-h-screen flex items-center justify-center text-center px-6">
            <div>
              <h1 className="text-6xl font-bold gradient-text">404</h1>
              <p className="text-gray-400 mt-4">Page not found.</p>
              <a href="/" className="text-purple-400 mt-6 inline-block">
                Back to Home
              </a>
            </div>
          </div>
        }
      />
    </Routes>
  );
}

export default App;
