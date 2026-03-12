import { useState } from "react";
import {
  Menu,
  X,
  Home,
  User,
  Code,
  Folder,
  Award,
  Mail,
} from "lucide-react";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: "#home", icon: <Home size={20} />, label: "Home" },
    { href: "#about", icon: <User size={20} />, label: "About" },
    { href: "#skills", icon: <Code size={20} />, label: "Skills" },
    { href: "#projects", icon: <Folder size={20} />, label: "Projects" },
    { href: "#certifications", icon: <Award size={20} />, label: "Certifications" },
    { href: "#contact", icon: <Mail size={20} />, label: "Contact" },
  ];

  return (
    <nav className="fixed top-4 left-0 right-0 z-50 px-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between">

        {/* LEFT NAME GLASS CONTAINER */}
        <div className="px-6 py-3 rounded-full
        bg-white/20 backdrop-blur-lg border border-white/30 shadow-lg">

          <a
            href="#home"
            className="text-lg sm:text-xl font-bold tracking-wider"
          >
            Yugananthan Palani - 
            <span className="ml-2 text-gray-600">SDE</span>
          </a>

        </div>

        {/* RIGHT ICON GLASS CONTAINER */}
        <div className="hidden md:flex items-center gap-6 px-6 py-3 rounded-full
        bg-white/20 backdrop-blur-lg border border-white/30 shadow-lg">

          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative flex items-center justify-center w-9 h-9 rounded-full
              hover:bg-white/20 transition-all duration-300"
            >
              {link.icon}

              {/* Tooltip */}
              <span className="absolute top-12 scale-0 group-hover:scale-100
              transition-all bg-black text-white text-xs px-2 py-1 rounded">
                {link.label}
              </span>
            </a>
          ))}
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          className="md:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      {isMobileMenuOpen && (
        <div className="md:hidden mt-4 rounded-xl bg-white/20 backdrop-blur-lg border border-white/30 shadow-lg p-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="flex items-center gap-3 py-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.icon}
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}