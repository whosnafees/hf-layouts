import React from "react";
import {
  Box,
  Map,
  Minus,
  Plus,
} from "lucide-react";

export const ToolBar = () => {
  return (
    <div className="flex w-full items-end justify-between">
      <div className="flex items-center gap-2 rounded-xl bg-white p-1 shadow-sm">
        <button className="flex h-9 w-9 items-center justify-center rounded-md bg-blue-50">
          <Box className="h-5 w-5 text-blue-600" />
        </button>
        <button className="flex h-9 w-9 items-center justify-center rounded-md">
          <Map className="h-4 w-4 text-gray-500" />
        </button>
      </div>
      <div className="flex items-center gap-3 rounded-xl bg-white px-2 py-2">
        {["Entire Office", "Workstations", "Meeting Rooms", "Pantry", "Restroom", "Common Area"].map((label, index) => (
          <button
            key={label}
            className={
              "rounded-md px-2 py-1 text-sm " +
              (index === 0 ? "bg-blue-50 text-black" : "text-gray-500 hover:text-black")
            }
          >
            {label}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-2 rounded-xl bg-white p-1 shadow-sm">
        <button className="flex h-9 w-9 items-center justify-center rounded-md bg-blue-50">
          <Plus className="h-5 w-5 text-blue-600" />
        </button>
        <button className="flex h-9 w-9 items-center justify-center rounded-md">
          <Minus className="h-5 w-5 text-gray-500" />
        </button>
      </div>
    </div>
  );
};


