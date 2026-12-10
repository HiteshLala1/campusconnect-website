"use client";

import React from "react";

interface LogoProps {
  onClick?: () => void;
  inverted?: boolean;
  showTagline?: boolean;
  size?: "sm" | "md";
}

export function Logo({
  onClick,
  inverted = false,
  showTagline = true,
  size = "md",
}: LogoProps) {
  const boxSize = size === "sm" ? "h-9 w-9" : "h-10 w-10";

  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex items-center gap-2.5 text-left focus:outline-none cursor-pointer"
      aria-label="CampusConnect Home"
    >
      {/* Rounded dark navy square with teal infinity loop + warm orange upper-right dot */}
      <span
        className={`relative flex ${boxSize} shrink-0 items-center justify-center rounded-xl ${
          inverted
            ? "bg-white/10 ring-1 ring-white/20"
            : "bg-[#0F1D3A] shadow-sm ring-1 ring-[#0F1D3A]/10"
        } transition-transform duration-200 group-hover:scale-[1.03]`}
      >
        <svg
          viewBox="0 0 40 40"
          className="h-7 w-7"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Teal Infinity Loop */}
          <path
            d="M14.2 25.5C11.1 25.5 8.6 23.1 8.6 20C8.6 16.9 11.1 14.5 14.2 14.5C17.4 14.5 19.3 17.7 20.5 20C21.7 22.3 23.6 25.5 26.8 25.5C29.9 25.5 32.4 23.1 32.4 20C32.4 16.9 29.9 14.5 26.8 14.5C23.6 14.5 21.7 17.7 20.5 20C19.3 22.3 17.4 25.5 14.2 25.5Z"
            stroke="#2CB5A0"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Warm orange dot on upper right */}
          <circle cx="31.2" cy="10.2" r="3.1" fill="#F97316" />
          <circle cx="31.2" cy="10.2" r="1.2" fill="#FDE68A" />
        </svg>
      </span>

      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-lg font-extrabold tracking-tight ${
            inverted ? "text-white" : "text-[#0F1D3A]"
          }`}
        >
          Campus<span className="text-[#2CB5A0]">Connect</span>
        </span>
        {showTagline && (
          <span
            className={`mt-0.5 text-[10px] font-medium tracking-tight ${
              inverted ? "text-slate-300" : "text-slate-500"
            } hidden sm:block`}
          >
            Where Campus Talent Meets Opportunity
          </span>
        )}
      </span>
    </button>
  );
}
