"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { UserButton } from "@clerk/nextjs";
import { usePathname } from "next/navigation";
import { ModeToggle } from "@/components/ModeToggle";
import Link from "next/link";
const Header = ({ logo }) => {
  const [isUserButtonLoaded, setUserButtonLoaded] = useState(false);
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = ()=>{
    setIsOpen(!isOpen)
  }

  const SkeletonLoader = () => (
    <div className="w-8 h-8 bg-gray-300 rounded-full animate-pulse"></div>
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      setUserButtonLoaded(true);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const path = usePathname();

  useEffect(() => {
    console.log(path);
  }, []);
  return (
    <div
      className="relative backdrop-blur-sm transition-all duration-300 w-full"
      style={{
        backgroundColor: '#E4D9FF',
        boxShadow: '0 8px 24px rgba(91,33,182,0.06)',
        // set HSL triples for tokens used by globals.css (nav hover underline and active color)
        // --primary is applied as `hsl(var(--primary))` in css, so supply the triple here
        ['--primary']: '263 69% 42%',
        ['--accent-1']: '275 78% 56%',
        ['--accent-2']: '330 85% 62%'
      }}>
      {/* subtle glow layer (transparent, blurred) — kept soft to match new lavender background */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <div className="absolute inset-0 bg-gradient-to-r from-pink-300/20 via-purple-300/12 to-pink-200/8 blur-2xl opacity-70" />
      </div>

      <div className="w-full flex gap-4 items-center justify-between py-3 px-6 text-[#5B21B6]">
        <Link className="flex items-center gap-3" href="/dashboard">
          <Image src={logo} width={56} height={56} alt="logo" className="rounded-lg" />
          <span className="text-lg font-bold text-[#5B21B6]">VocalHire-AI</span>
        </Link>
        <ul className="hidden md:flex gap-6 header-nav items-center">
          <li>
            <Link href="/dashboard" className={`nav-link ${path == "/dashboard" ? "active" : ""}`}>
              Dashboard
            </Link>
          </li>
          <li>
            <Link href="/dashboard/question" className={`nav-link ${path == "/dashboard/question" ? "active" : ""}`}>
              Questions
            </Link>
          </li>
          <li>
            <Link href="/dashboard/upgrade" className={`nav-link ${path == "/dashboard/upgrade" ? "active" : ""}`}>
              Upgrade
            </Link>
          </li>
          <li>
            <Link href="/dashboard/howit" className={`nav-link ${path == "/dashboard/howit" ? "active" : ""}`}>
              How it works?
            </Link>
          </li>
        </ul>
        <div className="md:hidden">
          <button onClick={toggleMenu} className="inline-flex items-center justify-center p-2 rounded-md text-slate-600 dark:text-slate-300 hover:text-orange-500 hover:bg-white/10 dark:hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-orange-500">
            <span className="sr-only">Open main menu</span>
            {isOpen ? (
              <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            )}
          </button>
        </div>
        <div className="flex gap-6 items-center">
          <ModeToggle />
          {isUserButtonLoaded ? <UserButton /> : <SkeletonLoader />}
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden">
          <div className="px-5 py-4 bg-white/80 dark:bg-slate-900/70 backdrop-blur-sm border-t border-gray-100 dark:border-slate-700 rounded-b-lg">
          <ul className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <li>
              <Link href="/dashboard" className={`nav-link ${path == "/dashboard" ? "active" : ""}`}>
                Dashboard
              </Link>
            </li>
            <li>
              <Link href="/dashboard/question" className={`nav-link ${path == "/dashboard/question" ? "active" : ""}`}>
                Questions
              </Link>
            </li>
            <li>
              <Link href="/dashboard/upgrade" className={`nav-link ${path == "/dashboard/upgrade" ? "active" : ""}`}>
                Upgrade
              </Link>
            </li>
            <li>
              <Link href="/dashboard/howit" className={`nav-link ${path == "/dashboard/howit" ? "active" : ""}`}>
                How it works?
              </Link>
            </li>
          </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default Header;
