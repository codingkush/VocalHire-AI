"use client";
import React from "react";
import Header from "./_components/Header";
import GalaxyBg from "@/components/GalaxyBg";
import logo from "../../public/logo.svg";
import { createContext, useState } from "react";
import { useTheme } from 'next-themes';
export const WebCamContext = createContext();

const DashboardLayout = ({ children }) => {
  const [webCamEnabled, setWebCamEnabled] = useState(false);
  const { resolvedTheme } = useTheme();
  const [isDark, setIsDark] = React.useState(false);

  React.useEffect(() => {
    // next-themes exposes resolvedTheme which reflects user selection
    setIsDark(resolvedTheme === 'dark');
  }, [resolvedTheme]);

  return (
    <div>
      {/* full-viewport gradient layer (behind particles) */}
      <div className={`fixed inset-0 pointer-events-none ${isDark ? 'bg-transparent' : 'bg-gradient-to-br from-[#fff4f0] via-[#fff0ff] to-[#f9f0ff]'}`} />

      {/* particles canvas fills viewport (above gradient) */}
      <GalaxyBg isDark={isDark} className="z-10" />

      {/* content (header + page) sits above particles */}
      <div className="relative z-20">
        {/* Header is full-bleed (spans the full window). Page content remains centered below. */}
        <WebCamContext.Provider value={{ webCamEnabled, setWebCamEnabled }}>
          <Header logo={logo} />

          <div className="mx-5 md:mx-20 lg:mx-36">
            {children}
          </div>
        </WebCamContext.Provider>
      </div>
    </div>
  );
};

export default DashboardLayout;
