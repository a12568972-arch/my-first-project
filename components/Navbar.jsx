'use client';
import React, { useState, useEffect } from "react";
import { FaBell, FaCog } from "react-icons/fa";
import SearchBar from "./SearchBar";

const Navbar = () => {
  const [searchValue, setSearchValue] = useState("");
  const [isMobile, setIsMobile] = useState(false);

  // Check screen size
  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 640);
    };
    
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  const handleSearchChange = (value) => {
    setSearchValue(value);
    console.log("Searching:", value);
  };

  return (
    <div className="flex justify-between items-center bg-white px-4 py-0 border-b border-gray-200">
      {/* Left - Search Bar */}
      <SearchBar 
        value={searchValue}
        onDebouncedChange={handleSearchChange}
        placeholder="Search..."
        className={isMobile ? "w-40" : "w-80"}
      />

      {/* Right Icons Section */}
      <div className="flex items-center gap-2 sm:gap-4 mr-2 sm:mr-4">
        {/* Bell Icon */}
        <button className="flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors relative p-1">
          <FaBell size={isMobile ? 14 : 16} />
        </button>

        {/* Question Mark Icon - Hide on mobile */}
        {!isMobile && (
          <button className="flex items-center justify-center transition-colors bg-white border border-gray-400 rounded-full w-4 h-4 hover:bg-gray-50">
            <span className="text-gray-400 text-xs font-semibold">?</span>
          </button>
        )}

        {/* Settings Icon - Hide on mobile */}
        {!isMobile && (
          <button className="flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors">
            <FaCog size={16} />
          </button>
        )}

        {/* Vertical Divider - Hide on mobile */}
        {!isMobile && <div className="h-8 w-px bg-gray-200"></div>}

        {/* User Profile */}
        <div className="flex items-center gap-2 sm:gap-3">
          <img
            src="https://randomuser.me/api/portraits/men/32.jpg"
            alt="user"
            className="w-7 h-7 sm:w-9 sm:h-9 rounded-full border-2 border-gray-100"
          />
          
          {/* User Info - Hide on mobile */}
          {!isMobile && (
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-gray-800">Mark Anderson</span>
              <span className="text-xs text-gray-400">Super Admin</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;

