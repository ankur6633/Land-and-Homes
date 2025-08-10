import React from 'react'
import { Search, CircleUser } from "lucide-react";
import { useNavigate } from 'react-router-dom';

const Header = () => {
  const navigate = useNavigate();
  return (
    <div>
      <header className="flex justify-between items-center px-8 py-4 bg-white/70 backdrop-blur-md">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <img onClick={() => navigate("/")} src="/Images/Logo.svg" alt="L&H Logo" className="h-12" />

          {/* Navigation */}
        <nav className="hidden md:flex text-xs space-x-8 text-gray-800 font-medium ml-5">
          <a onClick={() => navigate("/About")} href="#">About</a>
          <a onClick={() => navigate("/Advertisement")} href="#">Advertisement</a>
          <a onClick={() => navigate("/Services")} href="#">Services</a>
          <a onClick={() => navigate("/Demo")} href="#">Demo</a>
        </nav>

        </div>

        {/* Right Controls */}
        <div className="flex items-center space-x-3">
          <select className=" border border-gray-300 rounded-md px-3 py-2 text-sm">
            <option value="us">us English</option>
            <option value="us">us Hindi</option>
          </select>
          <button className="border border-[#004449] rounded-md px-4 py-2 text-[#004449] text-sm font-medium">
            Request Property
          </button>
          <button className="bg-[#004449] text-white rounded-md px-4 py-2 text-sm font-medium">
            Add Property
          </button>
          <CircleUser onClick={() => navigate("/new")} className="text-[#004449] h-17" />
        </div>
      </header>
    </div>
  )
}

export default Header
