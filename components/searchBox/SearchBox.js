'use client'

import { FiSearch } from "react-icons/fi";

export default function SearchBox({serachBy}) {
  return (
    <>
      <div className="search-box flex justify-between items-center w-[60%] sm:w-[50%]">
        <div className="filter flex items-center gap-2">
        </div>
        <div className="input-box flex w-full sm:w-[90%] lg:w-[65%] justify-end">
          <input
            type="text"
            placeholder={`search by ${serachBy}`}
            className="bg-gray-800 outline-none rounded-3xl border border-gray-400 border-r-0 rounded-r-none caret-orange-400 pl-2 py-[6px] text-xs sm:text-sm w-[90%] text-gray-400"
          />
          <button className="bg-gray-800 rounded-r-3xl border border-l-0 pr-[9px] pb-[1px] border-gray-400">
            <FiSearch className="text-orange-400 text-lg sm:text-xl" />
          </button>
        </div>
      </div>
    </>
  );
}
