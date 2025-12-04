import React from "react";
import {
  Bell,
  Home,
  Mail,
  Settings,
  Users,
} from "lucide-react";

export const SideBar = () => {
  return (
    <aside className="flex h-full w-20 flex-col justify-between bg-white">
      <div>
        <div className="flex items-center justify-center p-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-black">
            <span className="text-sm font-semibold text-white">HF</span>
          </div>
        </div>
        <nav className="flex flex-col items-center gap-7 px-5 py-4">
          <button className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 shadow">
            <span className="sr-only">Home</span>
            <Home className="h-5 w-5 text-gray-900" />
          </button>
          <button className="flex h-10 w-10 items-center justify-center rounded-lg">
            <span className="sr-only">Contact</span>
            <Mail className="h-5 w-5 text-gray-500" />
          </button>
          <button className="flex h-10 w-10 items-center justify-center rounded-lg">
            <span className="sr-only">Teams</span>
            <Users className="h-5 w-5 text-gray-500" />
          </button>
        </nav>
      </div>
      <div className="flex flex-col gap-4 px-5 py-4">
        <button className="flex h-10 w-10 items-center justify-center rounded-lg">
          <span className="sr-only">Notifications</span>
          <Bell className="h-5 w-5 text-gray-500" />
        </button>
        <button className="flex h-10 w-10 items-center justify-center rounded-lg">
          <span className="sr-only">Settings</span>
          <Settings className="h-5 w-5 text-gray-500" />
        </button>
        <div className="mt-2 flex h-12 w-12 items-center justify-center rounded-lg border border-gray-200">
          <span className="sr-only">Profile</span>
          <span className="h-8 w-8 rounded-full bg-yellow-300" />
        </div>
      </div>
    </aside>
  );
};


