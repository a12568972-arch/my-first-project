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
    <div className=" p-4 rounded-lg">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-[500] text-black -mt-3">Tasks Management</h1>
          <p className="text-sm text-gray-500 mt-1">
            Organizing, prioritizing, and tracking tasks.
          </p>
        </div>
                     
        <div className="flex items-center gap-3">
          <button 
            onClick={() => onCreateTask()}
            className="bg-blue-600 text-white px-4 py-1 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors flex items-center gap-2"
          >
            <span className="text-xl font-semibold">+</span>
            Create new tasks
          </button>

          <button className="bg-white border border-gray-300 text-gray-700 px-4 py-1 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors flex items-center gap-2">
            <span className="relative top-[-5px] font-bold text-lg">...</span>
            Actions
          </button>
        </div>
      </div>

      <div className="flex justify-between items-center relative pb-2">
        <div className="flex items-center gap-6 ml-4 mb-4">
          <div className="relative">
            <span className="text-sm font-medium text-gray-900">All Tasks</span>
            <div className="absolute bottom-[-13px] left-[-15px] right-[-18px] h-[2px] bg-gray-900"></div>
          </div>
          <span className="text-sm text-gray-500 hover:text-gray-600 cursor-pointer">My Task</span>
          <span className="text-sm text-gray-500 hover:text-gray-600 cursor-pointer">Looked Tasks</span>
          <span className="text-sm text-gray-500 hover:text-gray-600 cursor-pointer">Closing Tasks</span>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <div 
              className="flex items-center gap-3 text-gray-500 hover:text-gray-900 cursor-pointer -mt-2 mb-1"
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
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-20">
                  <div className="px-3 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                    Date
                  </div>
                  <button 
                    onClick={() => handleSort('dueDate', 'asc')}
                    className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center justify-between"
                  >
                    <span> Latest First</span>
                    {sortBy === 'dueDate' && sortOrder === 'asc' && <span className="text-blue-600">✓</span>}
                  </button>
                  <button 
                    onClick={() => handleSort('dueDate', 'desc')}
                    className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center justify-between"
                  >
                    <span> Oldest First</span>
                    {sortBy === 'dueDate' && sortOrder === 'desc' && <span className="text-blue-600">✓</span>}
                  </button>

                  <div className="border-t border-gray-200 my-2"></div>

                  <div className="px-3 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                    Alphabetical
                  </div>
                  <button 
                    onClick={() => handleSort('title', 'asc')}
                    className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center justify-between"
                  >
                    <span> A-Z</span>
                    {sortBy === 'title' && sortOrder === 'asc' && <span className="text-blue-600">✓</span>}
                  </button>
                  <button 
                    onClick={() => handleSort('title', 'desc')}
                    className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center justify-between"
                  >
                    <span> Z-A</span>
                    {sortBy === 'title' && sortOrder === 'desc' && <span className="text-blue-600">✓</span>}
                  </button>

                  {/* <div className="border-t border-gray-200 my-2"></div> */}

                  {/* Progress Section */}
                  {/* <div className="px-3 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                    Progress
                  </div>
                  <button 
                    onClick={() => handleSort('progress', 'desc')}
                    className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center justify-between"
                  >
                    <span> High to Low</span>
                    {sortBy === 'progress' && sortOrder === 'desc' && <span className="text-blue-600">✓</span>}
                  </button> */}
                  {/* <button 
                    onClick={() => handleSort('progress', 'asc')}
                    className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center justify-between"
                  >
                    <span> Low to High</span>
                    {sortBy === 'progress' && sortOrder === 'asc' && <span className="text-blue-600">✓</span>}
                  </button> */}
                </div>
              </>
            )}
          </div>

          {/* Filter */}
          <div className="relative">
            <div 
              className="flex items-center gap-3 text-gray-500 hover:text-gray-900 cursor-pointer -mt-2 mb-1"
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
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 p-4 z-20">
                  <p className="text-xs text-gray-500 mb-2">Filter by Title</p>
                  <input
                    type="text"
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                    placeholder="Search tasks..."
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                    autoFocus
                  />
                </div>
              </>
            )}
          </div>

          {/* Menu + Window */}
          <div className="flex items-center bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden h-9 -mt-2 mb-1">
            <button className="flex items-center justify-center px-2 h-full hover:bg-gray-50 transition">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <button className="flex items-center justify-center px-2 h-full hover:bg-gray-50 transition">
              <div className="bg-gray-100 p-1 rounded-md">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h12a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V6z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 4v16M16 4v16" />
                </svg>
              </div>
            </button>
          </div>
        </div>
      </div>

      <div className="h-px bg-gray-200 -mt-3 ml-3 mr-0"></div>
    </div>
  );
};

export default Filter;
