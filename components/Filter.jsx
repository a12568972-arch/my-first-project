'use client';
import React, { useState } from "react";

const Filter = ({ 
  searchText, 
  setSearchText, 
  onSortChange, 
  sortBy, 
  sortOrder,
  onCreateTask
}) => {
  const [showSortDropdown, setShowSortDropdown] = useState(false);
  const [showFilterInput, setShowFilterInput] = useState(false);

  const handleSort = (type, order) => {
    onSortChange(type, order);
    setShowSortDropdown(false);
  };

  const handleFilterClose = () => {
    setShowFilterInput(false);
    setSearchText("");
  };

  return (
    <div className="p-4 rounded-lg">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-[500] -mt-3 text-[var(--text-primary)]">
            Tasks Management
          </h1>
          <p className="text-sm mt-1 text-[var(--text-secondary)]">
            Organizing, prioritizing, and tracking tasks.
          </p>
        </div>
                     
        <div className="flex items-center gap-3">
          <button 
            onClick={() => onCreateTask()}
            className="px-4 py-1 rounded-lg text-sm font-semibold transition-colors flex items-center gap-2 bg-[var(--accent)] text-[var(--accent-text)] hover:bg-[var(--accent-hover)]"
          >
            <span className="text-xl font-semibold">+</span>
            Create new tasks
          </button>

          <button className="px-4 py-1 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 bg-[var(--bg-card)] border border-[var(--border-light)] text-[var(--text-primary)] hover:bg-[var(--bg-card-hover)]">
            <span className="relative top-[-5px] font-bold text-lg">...</span>
            Actions
          </button>
        </div>
      </div>

      <div className="flex justify-between items-center relative pb-2">
        <div className="flex items-center gap-6 ml-4 mb-4">
          <div className="relative">
            <span className="text-sm font-medium text-[var(--text-primary)]">
              All Tasks
            </span>
            <div className="absolute bottom-[-13px] left-[-15px] right-[-18px] h-[2px] bg-[var(--text-primary)]" />
          </div>
          <span className="text-sm cursor-pointer text-[var(--text-muted)] hover:text-[var(--text-secondary)] transition-colors">
            My Task
          </span>
          <span className="text-sm cursor-pointer text-[var(--text-muted)] hover:text-[var(--text-secondary)] transition-colors">
            Looked Tasks
          </span>
          <span className="text-sm cursor-pointer text-[var(--text-muted)] hover:text-[var(--text-secondary)] transition-colors">
            Closing Tasks
          </span>
        </div>

        <div className="flex items-center gap-3">
          {/* Sort Button */}
          <div className="relative">
            <div 
              className="flex items-center gap-3 cursor-pointer -mt-2 mb-1 text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
              onClick={() => setShowSortDropdown(!showSortDropdown)}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
              </svg>
              <span className="text-sm font-medium">Sort</span>
            </div>

            {showSortDropdown && (
              <>
                <div 
                  className="fixed inset-0 z-10" 
                  onClick={() => setShowSortDropdown(false)}
                />
                <div className="absolute right-0 mt-2 w-56 rounded-lg shadow-lg py-2 z-20 bg-[var(--bg-card)] border border-[var(--border-light)]">
                  <div className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    Date
                  </div>
                  <button 
                    onClick={() => handleSort('dueDate', 'asc')}
                    className="w-full text-left px-4 py-2 text-sm flex items-center justify-between text-[var(--text-primary)] hover:bg-[var(--bg-card-hover)] transition-colors"
                  >
                    <span> Latest First</span>
                    {sortBy === 'dueDate' && sortOrder === 'asc' && <span className="text-[var(--accent)]">✓</span>}
                  </button>
                  <button 
                    onClick={() => handleSort('dueDate', 'desc')}
                    className="w-full text-left px-4 py-2 text-sm flex items-center justify-between text-[var(--text-primary)] hover:bg-[var(--bg-card-hover)] transition-colors"
                  >
                    <span> Oldest First</span>
                    {sortBy === 'dueDate' && sortOrder === 'desc' && <span className="text-[var(--accent)]">✓</span>}
                  </button>

                  <div className="border-t border-[var(--border-light)] my-2" />

                  <div className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    Alphabetical
                  </div>
                  <button 
                    onClick={() => handleSort('title', 'asc')}
                    className="w-full text-left px-4 py-2 text-sm flex items-center justify-between text-[var(--text-primary)] hover:bg-[var(--bg-card-hover)] transition-colors"
                  >
                    <span> A-Z</span>
                    {sortBy === 'title' && sortOrder === 'asc' && <span className="text-[var(--accent)]">✓</span>}
                  </button>
                  <button 
                    onClick={() => handleSort('title', 'desc')}
                    className="w-full text-left px-4 py-2 text-sm flex items-center justify-between text-[var(--text-primary)] hover:bg-[var(--bg-card-hover)] transition-colors"
                  >
                    <span> Z-A</span>
                    {sortBy === 'title' && sortOrder === 'desc' && <span className="text-[var(--accent)]">✓</span>}
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Filter Button */}
          <div className="relative">
            <div 
              className="flex items-center gap-3 cursor-pointer -mt-2 mb-1 text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
              onClick={() => setShowFilterInput(!showFilterInput)}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
              </svg>
              <span className="text-sm font-medium">Filter</span>
            </div>

            {showFilterInput && (
              <>
                <div 
                  className="fixed inset-0 z-10" 
                  onClick={handleFilterClose}
                />
                <div className="absolute right-0 mt-2 w-64 rounded-lg shadow-lg p-4 z-20 bg-[var(--bg-card)] border border-[var(--border-light)]">
                  <p className="text-xs mb-2 text-[var(--text-muted)]">
                    Filter by Title
                  </p>
                  <input
                    type="text"
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                    placeholder="Search tasks..."
                    className="w-full px-3 py-2 text-sm rounded-lg focus:outline-none transition-colors bg-[var(--bg-input)] border border-[var(--border-light)] text-[var(--text-primary)] focus:border-[var(--accent)]"
                    autoFocus
                  />
                </div>
              </>
            )}
          </div>

          {/* View Toggle Buttons */}
          <div className="flex items-center rounded-lg shadow-sm overflow-hidden h-9 -mt-2 mb-1 bg-[var(--bg-card)] border border-[var(--border-light)]">
            <button className="flex items-center justify-center px-2 h-full transition-colors hover:bg-[var(--bg-card-hover)]">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[var(--text-muted)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <button className="flex items-center justify-center px-2 h-full transition-colors hover:bg-[var(--bg-card-hover)]">
              <div className="p-1 rounded-md bg-[var(--bg-card-hover)]">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[var(--text-primary)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h12a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V6z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 4v16M16 4v16" />
                </svg>
              </div>
            </button>
          </div>
        </div>
      </div>

      <div className="h-px -mt-3 ml-3 mr-0 bg-[var(--border-light)]" />
    </div>
  );
};

export default Filter;