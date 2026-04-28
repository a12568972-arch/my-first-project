import React, { useState } from "react";
import { FaSearch } from "react-icons/fa";  // Agar SearchBar mein search icon chahiye

const Navbar = () => {
  const [searchValue, setSearchValue] = useState("");

  return (
    <div className="flex justify-between items-center bg-white px-6 py-3 border-gray-200">
      <div className="relative w-80 ml-0"> {/* ml-0 ensure karta hai left alignment */}
  <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
  <input
    type="text"
    value={searchValue}
    onChange={(e) => setSearchValue(e.target.value)}
    placeholder="Search..."
    className="pl-10 pr-12 h-10 w-full rounded-lg border border-gray-200 bg-white focus:outline-none focus:border-gray-400"
  />
  <div className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-500 border border-gray-200 rounded px-2 py-1 hidden md:block">
    ⌘F
  </div>
</div>
     
    </div>
  );
};

export default Navbar;