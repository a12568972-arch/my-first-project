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

// F Image (Blue icon with white F)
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

  // Check screen size on mount and resize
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

  const MenuItem = ({ item }) => (
    <li
      onClick={() => {
        setActive(item.name);
        if (isMobile) setMobileOpen(false);
      }}
      className={`flex items-center gap-3 px-4 py-2.5 rounded-lg cursor-pointer transition-all
      ${
        active === item.name
          ? item.name === "Tasks" 
            ? "bg-white border border-blue-200 text-blue-500 shadow-sm shadow-blue-100"
            : "bg-white border border-blue-200 text-blue-500"
          : "text-gray-400 hover:bg-gray-50 hover:text-gray-600"
      }`}
    >
      <span className={`text-[18px] ${item.name === "Tasks" && active === item.name ? "text-blue-500" : "text-gray-400"}`}>
        {item.icon}
      </span>
      {open && (
        <span className="text-[14px] font-medium tracking-wide">
          {item.name}
        </span>
      )}
    </li>
  );

  const handleOverlayClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      {/* Mobile Menu Button - Sirf icon with animation */}
      {isMobile && (
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="fixed top-4 left-4 z-50 bg-blue-600 text-white p-3 rounded-lg shadow-lg hover:bg-blue-700 transition-all duration-300 hover:scale-105 active:scale-95"
          aria-label="Toggle menu"
        >
          <FaBars size={20} className={`transition-transform duration-300 ${mobileOpen ? "rotate-90" : ""}`} />
        </button>
      )}

      {/* Overlay for mobile with fade animation - using Tailwind classes */}
      {isMobile && mobileOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300 opacity-0 animate-[fadeIn_0.3s_ease-in-out_forwards]"
          onClick={handleOverlayClick} 
        />
      )}

      {/* Sidebar with slide animation */}
      <div
        className={`bg-white border-r border-gray-200 min-h-screen p-5 transition-all duration-300 relative
        ${open ? "w-60" : "w-20"}
        ${isMobile ? 'fixed z-50 top-0 left-0 h-full shadow-2xl' : 'relative'}
        ${isMobile && !mobileOpen ? '-translate-x-full' : 'translate-x-0'}
        ${isMobile && mobileOpen ? 'animate-[slideIn_0.3s_ease-in-out]' : ''}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <FIconImage />
            {open && (
              <h1 className="text-[17px] font-semibold text-gray-800 tracking-wide">
                Fixoria CRM
              </h1>
            )}
          </div>

          {/* Toggle Button - Desktop */}
          {!isMobile && (
            <button
              onClick={() => setOpen(!open)}
              className="text-gray-400 hover:text-gray-900 transition-colors p-1 rounded-md hover:bg-gray-100"  
              aria-label="Toggle sidebar"
            >
              <BsChevronDoubleLeft 
                size={18} 
                className={`transition-transform duration-300 ${!open ? "rotate-180" : ""}`}
              />
            </button>
          )}

          {/* Mobile Close Button - Only when sidebar is open */}
          {isMobile && mobileOpen && (
            <button
              onClick={() => setMobileOpen(false)}
              className="text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-md hover:bg-gray-100"
              aria-label="Close sidebar"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>

        {/* Border */}
        <div className="border-b border-gray-100 mt-4 mb-7 -mx-5 w-[calc(100%+40px)]"></div>

        {/* MAIN MENU */}
        {open && (
          <p className="text-[13px] font-bold text-gray-600 uppercase tracking-[1px] mb-3">
            MAIN MENU
          </p>
        )}
        <ul className="space-y-1 mb-6">
          {mainMenu.map((item, i) => (
            <MenuItem key={i} item={item} />
          ))}
        </ul>

        {/* INSIGHTS MENU */}
        {open && (
          <p className="text-[13px] font-bold text-gray-600 uppercase tracking-[1px] mb-3">
            INSIGHTS MENU
          </p>
        )}
        <ul className="space-y-1">
          {insightsMenu.map((item, i) => (
            <MenuItem key={i} item={item} />
          ))}
        </ul>
      </div>
    </>
  );
};

export default Sidebar; 