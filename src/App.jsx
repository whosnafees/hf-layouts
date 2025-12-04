import React from "react";
import { SideBar } from "./components/SideBar";
import { TopBar } from "./components/TopBar";
import { WholePanel } from "./components/WholePanel";

export default function App() {
  return (
    <div className="flex h-screen bg-white">
      <SideBar />
      <main className="flex flex-1 flex-col">
        <TopBar />
        <WholePanel />
      </main>
    </div>
  );
}


