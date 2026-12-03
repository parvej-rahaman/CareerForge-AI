
import { Link } from "react-router-dom";
import {
  BrainCircuit,
  Mail,
  Lock,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const Login = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Backend authentication will be connected soon!");
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-6 py-12 relative overflow-hidden">

      <div className="absolute top-10 left-10 w-72 h-72 bg-purple-600/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-cyan-500/10 blur-[120px] rounded-full" />

      <div className="relative z-10 w-full max-w-md">

        <Link to="/" className="flex items-center justify-center gap-3 mb-10">
          <div className="p-3 rounded-xl bg-purple-500/15">
            <BrainCircuit className="text-purple-400" size={28} />
          </div>

          <span className="text-2xl font-bold">
            CareerForge <span className="gradient-text">AI</span>
          </span>
        </Link>

        <div className="glass-card rounded-3xl p-8 md:p-10">

          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <Sparkles className="text-purple-400" size={30} />
            </div>

            <h1 className="text-3xl font-bold">
              Welcome Back
            </h1>

            <p className="text-gray-400 text-sm mt-3">
              Login to continue your career journey.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            <div>
              <label className="text-sm text-gray-300 block mb-2">
                Email Address
              </label>

              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />

                <input
                  type="email"
                  placeholder="you@example.com"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-white outline-none focus:border-purple-500 transition"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <label className="text-sm text-gray-300">
                  Password
                </label>

                <Link to="/forgot-password" className="text-xs text-purple-400 hover:text-purple-300">
                  Forgot Password?
                </Link>
              </div>

              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />

                <input
                  type="password"
                  placeholder="Enter your password"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-white outline-none focus:border-purple-500 transition"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-purple-600 hover:bg-purple-500 text-white font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 transition"
            >
              Login to Account
              <ArrowRight size={18} />
            </button>

          </form>

          <p className="text-center text-sm text-gray-400 mt-8">
            Don't have an account?{" "}
            <Link to="/register" className="text-purple-400 font-semibold hover:text-purple-300">
              Create Account
            </Link>
          </p>

        </div>

        <Link to="/" className="block text-center text-sm text-gray-500 hover:text-white mt-7">
          ← Back to Home
        </Link>

      </div>
    </div>
  );
};

export default Login;
