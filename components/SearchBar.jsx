import React, { useState } from "react";
import { FaSearch } from "react-icons/fa";

const Navbar = () => {
  const [searchValue, setSearchValue] = useState("");

  return (
    <div className="flex justify-between items-center px-6 py-3 border-b transition-colors duration-300 bg-[var(--bg-navbar)] border-[var(--border-light)]">
      <div className="relative w-80 ml-0">
        <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
        <input
          type="text"
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          placeholder="Search..."
          className="pl-10 pr-12 h-10 w-full rounded-lg border transition-colors duration-300 bg-[var(--bg-input)] border-[var(--border-light)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)]"
        />
        <div className="absolute right-3 top-1/2 -translate-y-1/2 text-xs border rounded px-2 py-1 hidden md:block text-[var(--text-muted)] border-[var(--border-light)]">
          ⌘F
        </div>
      </div>
    </div>
  );
};

export default Navbar;