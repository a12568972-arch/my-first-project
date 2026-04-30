'use client';
import React, { useState, useEffect } from "react";
import { FaBell, FaCog } from "react-icons/fa";
import SearchBar from "./SearchBar";

const Navbar = () => {
  const [searchValue, setSearchValue] = useState("");
  const [isMobile, setIsMobile] = useState(false);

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
    <div className="flex justify-between items-center px-4 py-0 border-b transition-colors duration-300 bg-[var(--bg-navbar)] border-[var(--border-light)]">
      <SearchBar 
        value={searchValue}
        onDebouncedChange={handleSearchChange}
        placeholder="Search..."
        className={isMobile ? "w-40" : "w-80"}
      />

      <div className="flex items-center gap-2 sm:gap-4 mr-2 sm:mr-4">
        <button className="flex items-center justify-center transition-colors relative p-1 text-[var(--text-muted)] hover:text-[var(--text-secondary)]">
          <FaBell size={isMobile ? 14 : 16} />
        </button>

        {!isMobile && (
          <button className="flex items-center justify-center transition-colors border rounded-full w-4 h-4 bg-[var(--bg-card)] border-[var(--border-medium)] hover:bg-[var(--bg-card-hover)]">
            <span className="text-xs font-semibold text-[var(--text-muted)]">?</span>
          </button>
        )}

        {!isMobile && (
          <button className="flex items-center justify-center transition-colors text-[var(--text-muted)] hover:text-[var(--text-secondary)]">
            <FaCog size={16} />
          </button>
        )}

        {!isMobile && <div className="h-8 w-px bg-[var(--border-light)]"></div>}

        <div className="flex items-center gap-2 sm:gap-3">
          <img
            src="https://randomuser.me/api/portraits/men/32.jpg"
            alt="user"
            className="w-7 h-7 sm:w-9 sm:h-9 rounded-full border-2 border-[var(--border-light)]"
          />
          
          {!isMobile && (
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-[var(--text-primary)]">Mark Anderson</span>
              <span className="text-xs text-[var(--text-muted)]">Super Admin</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;