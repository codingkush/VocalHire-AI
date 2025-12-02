"use client";
import React from "react";
import PricingPlan from "../_components/PricingPlan";
import { useUser } from "@clerk/nextjs";

const Upgrade = () => {
  const { user } = useUser();
  return (
    <div className="p-6">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <h1 className="text-center font-extrabold mb-3 text-3xl text-slate-900 dark:text-white">
          Upgrade your practice
        </h1>
        <p className="text-center text-sm text-slate-600 dark:text-slate-300 mb-8">
          Choose a plan to unlock advanced AI interview features and personalized feedback.
        </p>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:gap-8">
          {PricingPlan.map((item, index) => (
            <div
              key={index}
              className="rounded-xl p-6 sm:px-8 lg:p-10 bg-white/80 dark:bg-slate-800/60 border border-orange-100/20 dark:border-orange-900 shadow-md hover:scale-105 transition-all duration-300"
            >
              <div className="text-center">
                <h2 className="text-lg font-medium text-slate-800 dark:text-slate-100">
                  {item.duration}
                  <span className="sr-only"> Plan</span>
                </h2>

                <p className="mt-3 sm:mt-4">
                  <strong className="text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
                    {item.price}$
                  </strong>

                  <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
                    / {item.duration}
                  </span>
                </p>
              </div>

              <ul className="mt-6 space-y-3 text-slate-600 dark:text-slate-300">
                <li className="flex items-start gap-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    className="w-5 h-5 text-orange-500"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4.5 12.75l6 6 9-13.5"
                    />
                  </svg>

                  <span> 10 users included </span>
                </li>

                <li className="flex items-start gap-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    className="w-5 h-5 text-indigo-500"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4.5 12.75l6 6 9-13.5"
                    />
                  </svg>

                  <span> 2GB of storage </span>
                </li>

                <li className="flex items-start gap-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    className="w-5 h-5 text-indigo-500"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4.5 12.75l6 6 9-13.5"
                    />
                  </svg>

                  <span> Email support </span>
                </li>

                <li className="flex items-start gap-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    className="w-5 h-5 text-indigo-500"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4.5 12.75l6 6 9-13.5"
                    />
                  </svg>

                  <span> Help center access </span>
                </li>
              </ul>

              <a
                href={
                  item.link +
                  "?prefilled_email=" +
                  user?.primaryEmailAddress?.emailAddress
                }
                target="_blank"
                rel="noreferrer"
                className="mt-8 block rounded-xl px-10 py-3 text-center text-sm font-semibold bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-[0_8px_30px_rgba(249,115,22,0.12)] hover:shadow-[0_0_30px_rgba(249,115,22,0.22)] transition-all duration-300"
              >
                Get Started
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Upgrade;
