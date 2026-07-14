import React from 'react'
import { Link, useLocation } from "react-router-dom";

const Header = () => {
  const location = useLocation();

  const navItems = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/contact", label: "Contact" }
  ];

  return (
    <header className="flex items-center justify-between px-6 py-4 bg-slate-900/60 border border-slate-800 rounded-2xl backdrop-blur-md">
      <div className="flex items-center gap-2">
        <span className="text-xl animate-pulse text-indigo-400">⚛️</span>
        <span className="text-sm font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
          React Lazy App
        </span>
      </div>

      <nav className="flex gap-2">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all duration-200 ${
                isActive
                  ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/25"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/40 border border-transparent"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </header>
  )
}

export default Header