import { useState } from "react";
import { Menu, X, BrainCircuit } from "lucide-react";
import Button from "../common/Button";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: "Features", href: "#features" },
    { name: "How It Works", href: "#how-it-works" },
    { name: "About", href: "#about" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 border-b border-white/10 bg-[#08090D]/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        <a href="/" className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-purple-500/15">
            <BrainCircuit className="text-purple-400" size={25} />
          </div>

          <span className="text-xl font-bold font-heading">
            CareerForge <span className="gradient-text">AI</span>
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm text-gray-400 hover:text-white transition"
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <a href="/login" className="text-sm text-gray-300 hover:text-white">
            Login
          </a>

          <Button>Get Started</Button>
        </div>

        <button
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation"
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-[#11131B] border-t border-white/10 p-6 flex flex-col gap-5">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-gray-300 hover:text-white"
            >
              {link.name}
            </a>
          ))}

          <a href="/login" className="text-gray-300">
            Login
          </a>

          <Button className="w-full">Get Started</Button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;