import React from "react";
import { ToolBar } from "./ToolBar";

export const MainPanel = () => {
  return (
    <section className="flex h-full flex-1 flex-col rounded-xl bg-gray-200 p-6">
      <div className="flex-1 rounded-lg bg-gray-100" />
      <div className="mt-4">
        <ToolBar />
      </div>
    </section>
  );
};


