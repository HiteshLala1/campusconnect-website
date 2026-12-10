"use client";

import React from "react";
import { CATEGORIES, PILOT_UNIVERSITIES } from "@/data/mockData";
import { Category, University, ViewTab } from "@/types/marketplace";
import { Logo } from "./Logo";

interface FooterProps {
  onSelectTab: (tab: ViewTab) => void;
  onSelectCategory: (cat: Category | "All") => void;
  onSelectUniversity: (uni: University | "All") => void;
  onSwitchToSeller: () => void;
}

export function Footer({
  onSelectTab,
  onSelectCategory,
  onSelectUniversity,
  onSwitchToSeller,
}: FooterProps) {
  return (
    <footer className="mt-auto bg-[#0F1D3A] text-slate-300 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Logo
              inverted
              onClick={() => {
                onSelectCategory("All");
                onSelectTab("explore");
              }}
            />
            <p className="text-xs text-slate-400 leading-relaxed max-w-xs">
              Karachi&apos;s student-to-student freelance marketplace &amp; career
              hub. Connecting verified university talent with societies,
              classmates, and local startups in PKR.
            </p>
          </div>

          <div>
            <h4 className="font-display text-xs font-bold uppercase tracking-wider text-white">
              Categories
            </h4>
            <ul className="mt-3 space-y-2 text-xs">
              {CATEGORIES.slice(0, 5).map((cat) => (
                <li key={cat}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectCategory(cat);
                      onSelectTab("explore");
                      window.scrollTo({ top: 0 });
                    }}
                    className="hover:text-[#2CB5A0] transition text-left cursor-pointer"
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-xs font-bold uppercase tracking-wider text-white">
              Platform
            </h4>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onSelectTab("explore");
                    window.scrollTo({ top: 0 });
                  }}
                  className="hover:text-[#2CB5A0] transition cursor-pointer"
                >
                  Explore Student Gigs
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onSelectTab("briefs");
                    window.scrollTo({ top: 0 });
                  }}
                  className="hover:text-[#2CB5A0] transition cursor-pointer"
                >
                  Campus Briefs (Job Board)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onSelectTab("career");
                    window.scrollTo({ top: 0 });
                  }}
                  className="hover:text-[#2CB5A0] transition cursor-pointer"
                >
                  Career Hub &amp; Workshops
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onSwitchToSeller();
                    window.scrollTo({ top: 0 });
                  }}
                  className="hover:text-[#F97316] transition cursor-pointer"
                >
                  Become a Student Seller
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-xs font-bold uppercase tracking-wider text-white">
              Karachi Pilot Campuses
            </h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {PILOT_UNIVERSITIES.map((uni) => (
                <button
                  key={uni}
                  type="button"
                  onClick={() => {
                    onSelectUniversity(uni);
                    onSelectTab("explore");
                    window.scrollTo({ top: 0 });
                  }}
                  className="rounded-md bg-white/10 px-3 py-1.5 text-xs font-bold text-white hover:bg-[#2CB5A0] hover:text-[#0F1D3A] transition cursor-pointer"
                >
                  {uni}
                </button>
              ))}
            </div>
            <p className="mt-4 text-[11px] text-slate-400">
              Verified via <span className="text-[#2CB5A0]">.edu.pk</span>{" "}
              student portals • Safe PKR Escrow
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>© 2026 CampusConnect Pakistan. Built for Karachi University Talent.</p>
          <p className="text-[#2CB5A0] font-medium">
            Where Campus Talent Meets Opportunity
          </p>
        </div>
      </div>
    </footer>
  );
}
