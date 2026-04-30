'use client';
import React, { useState, useEffect } from "react";
import {
  FaHome,
  FaUserAlt,
  FaProjectDiagram,
  FaTasks,
  FaFolder,
  FaBox,
  FaFileInvoice,
  FaChartBar,
  FaCog,
  FaEnvelope,
  FaBars,
} from "react-icons/fa";
import { BsChevronDoubleLeft } from "react-icons/bs";
import { FaBullhorn } from "react-icons/fa";
import { HiSun, HiMoon } from "react-icons/hi";

// F Image
const FIconImage = () => (
  <div className="w-7 h-7 bg-blue-600 rounded-md flex items-center justify-center">
    <span className="text-white font-bold text-sm">F</span>
  </div>
);

const Sidebar = () => {
  const [open, setOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState("Tasks");
  const [isMobile, setIsMobile] = useState(false);
  
  // DARK MODE STATE
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Check localStorage on mount
  useEffect(() => {
    const savedMode = localStorage.getItem('darkMode');
    if (savedMode === 'true') {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  // Toggle Dark Mode
  const toggleDarkMode = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    
    if (newMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('darkMode', 'true');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('darkMode', 'false');
    }
  };

  // Check screen size
  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth < 768) {
        setOpen(false);
      } else {
        setOpen(true);
      }
    };
    
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  const mainMenu = [
    { name: "Overview", icon: <FaHome /> },
    { name: "Leads", icon: <FaUserAlt /> },
    { name: "Deals", icon: <FaProjectDiagram /> },
    { name: "Projects", icon: <FaFolder /> },
    { name: "Tasks", icon: <FaTasks /> },
    { name: "Meetings", icon: <FaEnvelope /> },
    { name: "Products", icon: <FaBox /> },
    { name: "Invoice", icon: <FaFileInvoice /> },
  ];

  const insightsMenu = [
    { name: "Report", icon: <FaChartBar /> },
    { name: "Campaigns", icon: <FaBullhorn /> },
    { name: "Marketplace", icon: <FaBox /> },
    { name: "Setup", icon: <FaCog /> },
  ];

  const MenuItem = ({ item }) => {
    const isActive = active === item.name;
    
    return (
      <li
        onClick={() => {
          setActive(item.name);
          if (isMobile) setMobileOpen(false);
        }}
        className={`flex items-center gap-3 px-4 py-2.5 rounded-lg cursor-pointer transition-all ${
          isActive
            ? 'bg-[var(--accent-light)] border border-[var(--accent)] text-[var(--accent)]'
            : 'text-[var(--text-muted)] hover:bg-[var(--bg-card-hover)] hover:text-[var(--text-secondary)] border border-transparent'
        }`}
      >
        <span className="text-[18px]">
          {item.icon}
        </span>
        {open && (
          <span className="text-[14px] font-medium tracking-wide">
            {item.name}
          </span>
        )}
      </li>
    );
  };

  const handleOverlayClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      {/* Mobile Menu Button */}
      {isMobile && (
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="fixed top-4 left-4 z-50 p-3 rounded-lg shadow-lg transition-all duration-300 hover:scale-105 active:scale-95 bg-[var(--accent)] text-[var(--accent-text)]"
          aria-label="Toggle menu"
        >
          <FaBars size={20} className={`transition-transform duration-300 ${mobileOpen ? "rotate-90" : ""}`} />
        </button>
      )}

      {/* Overlay */}
      {isMobile && mobileOpen && (
        <div
          className="fixed inset-0 z-40 transition-opacity duration-300 bg-black/50 animate-[fadeIn_0.3s_ease-in-out_forwards]"
          onClick={handleOverlayClick} 
        />
      )}

      {/* Sidebar */}
      <div className={`min-h-screen p-5 transition-all duration-300 relative flex flex-col bg-[var(--bg-sidebar)] border-r border-[var(--border-light)] ${
        open ? "w-60" : "w-20"
      } ${
        isMobile ? 'fixed z-50 top-0 left-0 h-full shadow-2xl' : 'relative'
      } ${
        isMobile && !mobileOpen ? '-translate-x-full' : 'translate-x-0'
      } ${isMobile && mobileOpen ? 'animate-[slideIn_0.3s_ease-in-out]' : ''}`}>
        
        {/* Header */}
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <FIconImage />
            {open && (
              <h1 className="text-[17px] font-semibold tracking-wide text-[var(--text-primary)]">
                Fixoria CRM
              </h1>
            )}
          </div>

          {!isMobile && (
            <button
              onClick={() => setOpen(!open)}
              className="p-1 rounded-md transition-colors text-[var(--text-muted)] hover:bg-[var(--bg-card-hover)]"
              aria-label="Toggle sidebar"
            >
              <BsChevronDoubleLeft 
                size={18} 
                className={`transition-transform duration-300 ${!open ? "rotate-180" : ""}`}
              />
            </button>
          )}

          {isMobile && mobileOpen && (
            <button
              onClick={() => setMobileOpen(false)}
              className="p-1 rounded-md transition-colors text-[var(--text-muted)] hover:bg-[var(--bg-card-hover)]"
              aria-label="Close sidebar"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>

        {/* Border */}
        <div className="mt-4 mb-7 -mx-5 w-[calc(100%+40px)] border-b border-[var(--border-light)]" />

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {open && (
            <p className="text-[13px] font-bold uppercase tracking-[1px] mb-3 text-[var(--text-secondary)]">
              MAIN MENU
            </p>
          )}
          <ul className="space-y-1 mb-6">
            {mainMenu.map((item, i) => (
              <MenuItem key={i} item={item} />
            ))}
          </ul>

          {open && (
            <p className="text-[13px] font-bold uppercase tracking-[1px] mb-3 text-[var(--text-secondary)]">
              INSIGHTS MENU
            </p>
          )}
          <ul className="space-y-1">
            {insightsMenu.map((item, i) => (
              <MenuItem key={i} item={item} />
            ))}
          </ul>
        </div>

        {/* FOOTER WITH DARK MODE TOGGLE */}
        <div className="mt-auto pt-4 -mx-5 px-5 border-t border-[var(--border-light)]">
          {open ? (
            <div className="flex items-center justify-between px-4 py-2.5 rounded-lg transition-all cursor-pointer hover:bg-[var(--bg-card-hover)]">
              <div className="flex items-center gap-3">
                {isDarkMode ? (
                  <HiSun className="text-xl text-yellow-400 dark:text-yellow-300" />
                ) : (
                  <HiMoon className="text-xl text-[var(--text-secondary)]" />
                )}
                <span className="text-[14px] font-medium tracking-wide text-[var(--text-secondary)]">
                  {isDarkMode ? "Light Mode" : "Dark Mode"}
                </span>
              </div>
              
              <button
                onClick={toggleDarkMode}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300 focus:outline-none ${
                  isDarkMode ? 'bg-[var(--accent)]' : 'bg-[var(--border-medium)]'
                }`}
                aria-label="Toggle dark mode"
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-300 shadow-md ${
                    isDarkMode ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          ) : (
            <button
              onClick={toggleDarkMode}
              className="flex items-center justify-center w-full py-2.5 rounded-lg transition-all hover:bg-[var(--bg-card-hover)]"
              aria-label="Toggle dark mode"
            >
              {isDarkMode ? (
                <HiSun className="text-xl text-yellow-400 dark:text-yellow-300" />
              ) : (
                <HiMoon className="text-xl text-[var(--text-secondary)]" />
              )}
            </button>
          )}
        </div>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideIn {
          from { transform: translateX(-100%); }
          to { transform: translateX(0); }
        }
      `}</style>
    </>
  );
};

export default Sidebar;