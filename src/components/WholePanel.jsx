import React from "react";
import { SubPanel } from "./SubPanel";
import { MainPanel } from "./MainPanel";

export const WholePanel = () => {
  return (
    <div className="flex flex-1 gap-2 overflow-hidden p-2 pb-3">
      <SubPanel />
      <MainPanel />
    </div>
  );
};


