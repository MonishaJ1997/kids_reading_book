import React, { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { HiMenu, HiX } from "react-icons/hi";
import { Link } from "react-router-dom";
const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
/*
  const blueMarginPaths = ["/", "/schools","/brief"];
  const isBlueMargin = blueMarginPaths.includes(location.pathname);*/

  const isBlueMargin = location.pathname.startsWith("/Brief/1") || 
                     ["/", "/schools"].includes(location.pathname);


  const navItems = [
    { name: "HOME", path: "/" },
    { name: "SCHOOLS", path: "/schools" },
    { name: "LIBRARY", path: "/library" },
    { name: "PRICING", path: "/pricing" },
    { name: "ABOUT", path: "/about" },
  ];

  return (
    <div className={`${isBlueMargin ? "bg-[#03194f]" : "bg-white"} w-full py-8`}>
      <header className="relative w-full border border-white bg-[#03194f] text-white flex items-center justify-between shadow-md">
        {/* Logo */}
        <div className="flex-shrink-0 px-4">
          <img src="/KIDS/logo.png" alt="Logo" className="w-13 h-auto" />
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center ml-auto space-x-6 px-4">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              end
              className={({ isActive }) =>
                `font-bold text-xl transition-colors duration-200 ${
                  isActive ? "text-[#6bb5ff]" : "text-white "
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
         <NavLink
  to="/trial"
  onClick={() => setIsOpen(false)} // close menu
  className="bg-[#f47c26] text-white px-6 py-2 rounded-md font-semibold hover:bg-[#ff8b3a] transition inline-block"
>
  LOGIN
</NavLink>


        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden ml-auto px-4">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <HiX size={30} /> : <HiMenu size={30} />}
          </button>
        </div>

        {/* Mobile Menu */}
        
          {isOpen && (
  <div className="absolute top-full left-0 w-full bg-[#03194f] border-t border-white flex flex-col items-center py-6 space-y-4 md:hidden z-50">
    {navItems.map((item) => (
      <NavLink
        key={item.name}
        to={item.path}
        end
        className={({ isActive }) =>
          `font-semibold text-xl transition ${
            isActive ? "text-[#6bb5ff]" : "text-white hover:text-[#f47c26]"
          }`
        }
        onClick={() => setIsOpen(false)} // close menu when link clicked
      >
        {item.name}
      </NavLink>
    ))}
    {/* LOGIN as a link */}
    <NavLink
      to="/trial"
      onClick={() => setIsOpen(false)} // close menu
      className="bg-[#f47c26] text-white px-6 py-2 rounded-md font-semibold hover:bg-[#ff8b3a] transition inline-block"
    >
      LOGIN
    </NavLink>
  </div>
)}

      
      </header>
    </div>
  );
};

export default Header;
