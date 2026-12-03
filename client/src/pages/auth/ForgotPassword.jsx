
import { Link } from "react-router-dom";
import { BrainCircuit, Mail, ArrowLeft } from "lucide-react";

const ForgotPassword = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Password reset will be connected to the backend soon!");
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-6">

      <div className="w-full max-w-md glass-card rounded-3xl p-8 md:p-10">

        <Link to="/" className="flex justify-center mb-8">
          <BrainCircuit className="text-purple-400" size={40} />
        </Link>

        <h1 className="text-3xl font-bold text-center">
          Forgot Password?
        </h1>

        <p className="text-gray-400 text-sm text-center mt-3 leading-7">
          Enter your registered email address. We'll help you
          reset your password once email services are configured.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">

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

          <button
            type="submit"
            className="w-full bg-purple-600 hover:bg-purple-500 text-white font-semibold py-3.5 rounded-xl transition"
          >
            Send Reset Instructions
          </button>

        </form>

        <Link to="/login" className="flex items-center justify-center gap-2 text-sm text-purple-400 mt-7 hover:text-purple-300">
          <ArrowLeft size={16} />
          Back to Login
        </Link>

      </div>
    </div>
  );
};

export default ForgotPassword;
