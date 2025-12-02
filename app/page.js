import React from 'react'
import { Button } from '@/components/ui/button';
import Head from 'next/head';
import Contect from './_components/Contect';
import HomeModeToggle from '@/components/HomeModeToggle';
import Features from '@/components/Features';
import Link from 'next/link';
import { FaGithub } from "react-icons/fa";

const page = () => {
  return (
    // <div className='p-10 flex flex-col items-center justify-center' >
    //   <h1 className='red font-bold text-[22px]'>Welcome to AI Mock Interview</h1>
    // <a  ><h1><Button>Start</Button></h1></a>
    // </div>

    <div>
      <Head>
        <title>VocalHire-AI</title>
        <meta name="description" content="Ace your next interview with AI-powered mock interviews" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

  <main className="min-h-screen transition-all duration-300">
        {/* Header Section */}
        <header className="w-full py-6 bg-white/60 dark:bg-slate-900/60 backdrop-blur-md shadow-sm border-b border-gray-100 dark:border-slate-700 transition-all duration-300">
          <div className="container mx-auto flex items-center justify-between px-6">
            <h1 className="text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-orange-500 to-red-500">VocalHire-AI</h1>

            {/* Desktop nav (visible md+) */}
            <nav className="hidden md:flex items-center space-x-6 header-nav">
              <a
                target="_blank"
                rel="noopener noreferrer"
                href="https://github.com/codingkush/VocalHire-AI.git"
                className="text-slate-700 dark:text-slate-200 hover:text-indigo-500 transition-colors duration-200"
              >
                <FaGithub className="w-8 h-8" />
              </a>

              <div className="flex items-center space-x-4">
                <a href="#features" className="nav-link text-lg">Features</a>
                <a href="#testimonials" className="nav-link text-lg">Testimonials</a>
                <a href="#contact" className="nav-link text-lg">Contact</a>
              </div>

              <div className="ml-4">
                <HomeModeToggle />
              </div>
            </nav>

            {/* Mobile: hamburger using details/summary for no-JS toggle (visible < md) */}
            <div className="md:hidden">
              <details className="relative">
                <summary className="list-none flex items-center p-2 rounded-md bg-white/95 dark:bg-slate-800/80 shadow-sm ring-1 ring-gray-100/60 dark:ring-slate-800/60 w-10 h-10 items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-700 dark:text-gray-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </summary>
                <div className="fixed inset-x-4 top-16 sm:relative sm:right-0 sm:left-auto sm:mt-2 w-auto sm:w-64 max-w-[calc(100vw-32px)] bg-white/95 dark:bg-slate-900/90 rounded-lg shadow-[0_10px_30px_rgba(0,0,0,0.12)] p-4 z-50 ring-1 ring-gray-100/60 dark:ring-slate-800/60 backdrop-blur-sm overflow-hidden">
                  <div className="flex flex-col space-y-3">
                    <a href="#features" className="block w-full py-3 px-3 text-gray-900 dark:text-gray-100 font-medium break-words border-b-2 border-transparent hover:border-[#ff6a00] transition-colors">Features</a>
                    <a href="#testimonials" className="block w-full py-3 px-3 text-gray-900 dark:text-gray-100 font-medium break-words border-b-2 border-transparent hover:border-[#ff6a00] transition-colors">Testimonials</a>
                    <a href="#contact" className="block w-full py-3 px-3 text-gray-900 dark:text-gray-100 font-medium break-words border-b-2 border-transparent hover:border-[#ff6a00] transition-colors">Contact</a>
                    <a target="_blank" rel="noopener noreferrer" href="https://github.com/codingkush/VocalHire-AI.git" className="flex items-center text-gray-900 dark:text-gray-100 font-medium">
                      <FaGithub className="w-5 h-5 mr-2" /> View on GitHub
                    </a>
                    <div className="pt-2 border-t border-gray-100/60 dark:border-slate-800/40 mt-2">
                      <HomeModeToggle />
                    </div>
                  </div>
                </div>
              </details>
            </div>
          </div>
        </header>

  {/* Hero Section */}
  <section className="relative flex items-center justify-center text-center min-h-[70vh] overflow-hidden px-6 md:px-0">
    {/* clean dark gradient background layer (no overlapping blobs) */}
    <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-br from-[#071033] via-[#3b0a7a] to-[#f7c7d9] opacity-95 dark:opacity-95" />

    {/* subtle radial vignette to soften edges */}
    <div aria-hidden className="absolute inset-0 -z-9 bg-[radial-gradient(ellipse_at_center,_rgba(0,0,0,0.15),_transparent_35%)]" />

    <div className="w-full max-w-4xl mx-auto rounded-2xl p-8 md:p-12 bg-white dark:bg-slate-800/75 border border-gray-100 dark:border-slate-700 shadow-xl">
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-orange-500 to-rose-500">Ace Your Next Interview</h2>
      <p className="mt-4 text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">Practice with AI-powered mock interviews and get personalized feedback</p>

      <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
        <a
          href="/dashboard"
          className="inline-flex items-center justify-center px-8 py-3 text-lg font-semibold rounded-xl bg-gradient-to-r from-orange-500 to-rose-500 text-white shadow-[0_10px_30px_rgba(249,115,22,0.16)] hover:shadow-[0_12px_40px_rgba(249,115,22,0.22)] transform hover:scale-105 transition-all duration-300"
        >
          Get Started
        </a>

        <a
          href="#features"
          className="inline-flex items-center justify-center px-6 py-3 text-lg font-semibold rounded-xl border border-gray-200 dark:border-white/30 text-orange-600 dark:text-white bg-transparent transition-all duration-300 hover:from-orange-500 hover:to-rose-500 hover:bg-gradient-to-r hover:text-white hover:border-transparent hover:shadow-[0_12px_40px_rgba(249,115,22,0.22)] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-400 active:from-orange-500 active:to-rose-500 active:bg-gradient-to-r active:text-white z-20"
        >
          Learn More
        </a>
      </div>
    </div>
  </section>

  {/* Features Section (moved to component) */}
  <Features />
  {/* Testimonials Section - cool lilac-white tint with purple→pink gradient glass cards */}
  <section id="testimonials" className="py-20 bg-[#f9f6ff] dark:bg-[#120427] px-6 md:px-0 transition-colors duration-300">
    <div className="container mx-auto text-center">
      <h2 className="text-4xl font-bold text-gray-900 dark:text-white">What Our Users Say</h2>
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        <div>
          <div className="rounded-2xl p-6 bg-gradient-to-r from-[#7f00ff] to-[#e100ff] bg-opacity-90 backdrop-blur-md text-white shadow-md transform transition-all duration-300 hover:scale-105 hover:shadow-[0_0_25px_rgba(127,0,255,0.4)] dark:shadow-[0_8px_28px_rgba(200,160,255,0.06)] dark:hover:shadow-[0_18px_60px_rgba(160,50,255,0.28)]">
            <p className="text-base">"The AI mock interviews were incredibly helpful. I felt much more confident going into my real interview."</p>
            <h4 className="mt-4 text-lg font-semibold">- Alex Johnson</h4>
          </div>
        </div>

        <div>
          <div className="rounded-2xl p-6 bg-gradient-to-r from-[#7f00ff] to-[#e100ff] bg-opacity-90 backdrop-blur-md text-white shadow-md transform transition-all duration-300 hover:scale-105 hover:shadow-[0_0_25px_rgba(127,0,255,0.4)] dark:shadow-[0_8px_28px_rgba(200,160,255,0.06)] dark:hover:shadow-[0_18px_60px_rgba(160,50,255,0.28)]">
            <p className="text-base">"The feedback was spot on and helped me improve my answers. Highly recommend this service!"</p>
            <h4 className="mt-4 text-lg font-semibold">- Sarah Williams</h4>
          </div>
        </div>
      </div>
    </div>
  </section>

  {/* Contact Section */}
  <section id="contact" className="py-16 bg-transparent px-6 md:px-0">
    <div className="container mx-auto">
      <div className="max-w-4xl mx-auto">
        <Contect />
      </div>
    </div>
  </section>

  </main>
      <footer className="py-8 bg-secondary text-foreground text-center">
        <p>© 2025 VocalHire-AI. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default page