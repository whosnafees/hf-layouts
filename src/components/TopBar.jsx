import React from "react";
import { Search } from "lucide-react";

export const TopBar = () => {
  return (
    <header className="flex items-center justify-between bg-white px-4 py-3">
      <h1 className="text-xl font-medium text-black">HF Office Layout</h1>
      <div className="flex flex-1 justify-center">
        <div className="flex w-full max-w-xl items-center gap-3 rounded-xl border border-gray-300 bg-gray-50 px-3 py-2 text-sm text-gray-500">
          <Search className="h-5 w-5 text-gray-400" />
          <span>Search for people, Office Room and others</span>
        </div>
      </div>
      <div className="rounded-xl border border-gray-300 bg-gray-50 px-3 py-2 text-sm text-gray-500">
        Version 0.0.1
      </div>
    </header>
  );
};


