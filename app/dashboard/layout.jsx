"use client";

import { createContext, useState } from "react";
import { usePathname } from "next/navigation";
import PracticeTour from "./_components/PracticeTour";
import SnowBackground from "../_components/SnowBackground";
import Header from "./_components/Header";
import DashboardSideText from "./_components/DashboardSideText";

export const WebCamContext = createContext();

export default function DashboardLayout({ children }) {
  const pathname = usePathname();
  const inStudio = /^\/dashboard\/interview\/[^/]+\/start\/?$/.test(pathname);
  const [webCamEnabled, setWebCamEnabled] = useState(false);

  return (
    <WebCamContext.Provider value={{ webCamEnabled, setWebCamEnabled }}>
      <div className="vh-theme vh-workspace vh-snow-scene">
        {!inStudio && <SnowBackground maxFrameRate={30} />}
        {!inStudio && <Header />}
        {!inStudio && <DashboardSideText />}
        <div className={inStudio ? undefined : "vh-workspace-content"}><PracticeTour />{children}</div>
      </div>
    </WebCamContext.Provider>
  );
}
