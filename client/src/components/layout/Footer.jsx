
import {
  BrainCircuit,
  Code2,
  Users,
  Mail,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-[#08090D] px-6 pt-16 pb-8">
      <div className="max-w-7xl mx-auto">

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 pb-12">

          {/* Branding */}
          <div>
            <a href="#home" className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-purple-500/15">
                <BrainCircuit className="text-purple-400" size={25} />
              </div>

              <span className="text-xl font-bold">
                CareerForge <span className="gradient-text">AI</span>
              </span>
            </a>

            <p className="text-gray-500 text-sm leading-7 mt-5 max-w-xs">
              Your intelligent career companion.
              Analyze, improve and prepare for your next opportunity.
            </p>
          </div>

          {/* Product */}
          <div>
            <h3 className="font-semibold text-white mb-5">
              Product
            </h3>

            <div className="flex flex-col gap-4 text-sm text-gray-400">
              <a href="#features" className="hover:text-purple-400 transition">
                Features
              </a>
              <a href="#how-it-works" className="hover:text-purple-400 transition">
                How It Works
              </a>
              <a href="#dashboard-preview" className="hover:text-purple-400 transition">
                Dashboard Preview
              </a>
            </div>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-white mb-5">
              Company
            </h3>

            <div className="flex flex-col gap-4 text-sm text-gray-400">
              <a href="#about" className="hover:text-purple-400 transition">
                About Us
              </a>
              <a href="/login" className="hover:text-purple-400 transition">
                Login
              </a>
              <a href="/register" className="hover:text-purple-400 transition">
                Get Started
              </a>
            </div>
          </div>

          {/* Connect */}
          <div>
            <h3 className="font-semibold text-white mb-5">
              Connect
            </h3>

            <div className="flex flex-col gap-4 text-sm text-gray-400">

              <a
                href="mailto:contact@careerforge.ai"
                className="flex items-center gap-2 hover:text-purple-400 transition"
              >
                <Mail size={17} />
                Contact Us
              </a>

              <a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 hover:text-purple-400 transition"
              >
                <Code2 size={17} />
                GitHub
              </a>

              <a
                href="https://linkedin.com/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 hover:text-purple-400 transition"
              >
                <Users size={17} />
                LinkedIn
              </a>

            </div>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="border-t border-white/10 pt-7 flex flex-col md:flex-row items-center justify-between gap-4">

          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} CareerForge AI. All rights reserved.
          </p>

          <p className="text-gray-600 text-xs">
            Built to help you move forward.
          </p>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
