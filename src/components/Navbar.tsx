"use client";

import React, { useState } from "react";
import { Menu, Search, X } from "lucide-react";
import { CATEGORIES } from "@/data/mockData";
import { Category, UserProfile, ViewTab } from "@/types/marketplace";
import { Avatar } from "./Avatar";
import { Logo } from "./Logo";

interface NavbarProps {
  activeTab: ViewTab;
  onSelectTab: (tab: ViewTab) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSearchSubmit: () => void;
  selectedCategory: Category | "All";
  onSelectCategory: (cat: Category | "All") => void;
  hasSellerProfile: boolean;
  isSellerMode: boolean;
  onToggleSellerMode: () => void;
  currentUser: UserProfile | null;
  onOpenAuth: (mode: "signin" | "join") => void;
  onSignOut: () => void;
  briefsCount: number;
}

export function Navbar({
  activeTab,
  onSelectTab,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  selectedCategory,
  onSelectCategory,
  hasSellerProfile,
  isSellerMode,
  onToggleSellerMode,
  currentUser,
  onOpenAuth,
  onSignOut,
  briefsCount,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (tab: ViewTab) => {
    onSelectTab(tab);
    setMobileOpen(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit();
    setMobileOpen(false);
  };

  const userInitials = currentUser
    ? currentUser.name
        .split(" ")
        .filter(Boolean)
        .map((p) => p[0])
        .join("")
        .slice(0, 2)
        .toUpperCase() || "U"
    : "";

  const sellingLabel = isSellerMode
    ? "Switch to Buying"
    : hasSellerProfile
    ? "Seller Dashboard"
    : "Switch to Selling";

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white">
      {/* Main Navbar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <div className="shrink-0">
          <Logo
            showTagline={false}
            onClick={() => {
              onSelectCategory("All");
              onSelectTab("explore");
            }}
          />
        </div>

        {/* Generous Center Search Bar */}
        <form
          onSubmit={handleSubmit}
          className="hidden md:flex flex-1 min-w-[300px] max-w-lg items-center rounded-lg border border-slate-300 bg-white pl-3 pr-1 py-1 transition-colors focus-within:border-[#0F1D3A] focus-within:ring-2 focus-within:ring-[#2CB5A0]/20"
        >
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search for Figma UI, society reels, pitch decks..."
            className="w-full min-w-0 bg-transparent px-1.5 py-1 text-[13px] text-[#0F1D3A] placeholder:text-slate-400 focus:outline-none"
            aria-label="Search CampusConnect services"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              className="mr-1 rounded p-1 text-slate-400 hover:text-slate-600 cursor-pointer"
              aria-label="Clear search"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
          <button
            type="submit"
            className="shrink-0 rounded-md bg-[#0F1D3A] p-2 text-white transition hover:bg-[#192D56] cursor-pointer"
            aria-label="Submit search"
          >
            <Search className="h-3.5 w-3.5" />
          </button>
        </form>

        {/* Clean Text Nav Links & Single Solid Join CTA */}
        <nav className="hidden lg:flex shrink-0 items-center gap-3.5 xl:gap-5">
          <button
            type="button"
            onClick={() => handleNavClick("explore")}
            className={`relative py-2 text-sm font-semibold transition cursor-pointer ${
              activeTab === "explore" && !isSellerMode
                ? "text-[#0F1D3A] after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-[#2CB5A0]"
                : "text-slate-600 hover:text-[#0F1D3A]"
            }`}
          >
            Explore Gigs
          </button>

          <button
            type="button"
            onClick={() => handleNavClick("briefs")}
            className={`relative inline-flex items-center gap-1.5 py-2 text-sm font-semibold transition cursor-pointer ${
              activeTab === "briefs"
                ? "text-[#0F1D3A] after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-[#2CB5A0]"
                : "text-slate-600 hover:text-[#0F1D3A]"
            }`}
          >
            <span>Campus Briefs</span>
            <span className="text-xs font-bold text-[#F97316]">
              ({briefsCount})
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleNavClick("career")}
            className={`relative py-2 text-sm font-semibold transition cursor-pointer ${
              activeTab === "career"
                ? "text-[#0F1D3A] after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-[#2CB5A0]"
                : "text-slate-600 hover:text-[#0F1D3A]"
            }`}
          >
            Career Hub
          </button>

          <button
            type="button"
            onClick={onToggleSellerMode}
            className={`relative py-2 text-sm font-semibold transition cursor-pointer ${
              isSellerMode || activeTab === "onboarding"
                ? "text-[#2CB5A0] after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-[#2CB5A0]"
                : "text-[#0F766E] hover:text-[#2CB5A0]"
            }`}
          >
            {sellingLabel}
          </button>

          <div className="h-4 w-px bg-slate-200" />

          {currentUser ? (
            <div className="flex items-center gap-2.5">
              <Avatar
                src={currentUser.avatarUrl}
                name={currentUser.name}
                initials={userInitials}
                bgColor="#0F1D3A"
                size="sm"
              />
              <div className="flex flex-col leading-tight">
                <span className="text-xs font-bold text-[#0F1D3A]">
                  {currentUser.name}
                </span>
                <span className="text-[10px] text-slate-500">
                  {currentUser.role}
                  {currentUser.university ? ` • ${currentUser.university}` : ""}
                </span>
              </div>
              <button
                type="button"
                onClick={onSignOut}
                className="ml-1 text-xs font-medium text-slate-500 hover:text-[#0F1D3A] hover:underline cursor-pointer"
              >
                Sign out
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenAuth("signin")}
                className="text-sm font-semibold text-slate-700 transition hover:text-[#0F1D3A] cursor-pointer"
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => onOpenAuth("join")}
                className="rounded-lg bg-[#F97316] px-4 py-2 text-sm font-bold text-white transition hover:bg-[#EA580C] cursor-pointer"
              >
                Join
              </button>
            </div>
          )}
        </nav>

        {/* Mobile Actions */}
        <div className="flex items-center gap-3 lg:hidden">
          <button
            type="button"
            onClick={onToggleSellerMode}
            className="text-xs font-semibold text-[#0F766E] cursor-pointer"
          >
            {isSellerMode ? "Buying" : "Selling"}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-lg border border-slate-200 p-2 text-[#0F1D3A] hover:bg-slate-50 cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden space-y-3">
          <form
            onSubmit={handleSubmit}
            className="flex items-center rounded-lg border border-slate-300 bg-white pl-3 pr-1 py-1"
          >
            <Search className="h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search for Figma UI, society reels..."
              className="w-full bg-transparent px-2 text-sm text-[#0F1D3A] focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-md bg-[#0F1D3A] px-3 py-1.5 text-xs font-semibold text-white"
            >
              Go
            </button>
          </form>

          <div className="flex flex-col divide-y divide-slate-100">
            <button
              type="button"
              onClick={() => handleNavClick("explore")}
              className="py-2.5 text-left text-sm font-semibold text-[#0F1D3A]"
            >
              Explore Gigs
            </button>
            <button
              type="button"
              onClick={() => handleNavClick("briefs")}
              className="flex items-center justify-between py-2.5 text-left text-sm font-semibold text-[#0F1D3A]"
            >
              <span>Campus Briefs</span>
              <span className="text-xs font-bold text-[#F97316]">
                {briefsCount} open
              </span>
            </button>
            <button
              type="button"
              onClick={() => handleNavClick("career")}
              className="py-2.5 text-left text-sm font-semibold text-[#0F1D3A]"
            >
              Career Hub
            </button>
            <button
              type="button"
              onClick={() => {
                onToggleSellerMode();
                setMobileOpen(false);
              }}
              className="py-2.5 text-left text-sm font-semibold text-[#0F766E]"
            >
              {sellingLabel}
            </button>
          </div>

          <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
            {currentUser ? (
              <div className="flex w-full items-center justify-between py-1">
                <div className="flex items-center gap-2">
                  <Avatar
                    src={currentUser.avatarUrl}
                    name={currentUser.name}
                    initials={userInitials}
                    size="xs"
                  />
                  <span className="text-xs font-semibold text-[#0F1D3A]">
                    {currentUser.name}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onSignOut}
                  className="text-xs font-semibold text-slate-500 underline"
                >
                  Sign out
                </button>
              </div>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => {
                    onOpenAuth("signin");
                    setMobileOpen(false);
                  }}
                  className="flex-1 rounded-lg border border-slate-200 py-2 text-sm font-semibold text-[#0F1D3A]"
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onOpenAuth("join");
                    setMobileOpen(false);
                  }}
                  className="flex-1 rounded-lg bg-[#F97316] py-2 text-sm font-bold text-white"
                >
                  Join
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* Horizontal Scrollable Category Strip */}
      <div className="border-t border-slate-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-center gap-5 overflow-x-auto px-4 py-2.5 sm:px-6 lg:px-8 no-scrollbar">
          <button
            type="button"
            onClick={() => {
              onSelectCategory("All");
              onSelectTab("explore");
            }}
            className={`shrink-0 text-xs font-semibold transition cursor-pointer ${
              selectedCategory === "All" &&
              activeTab === "explore" &&
              !isSellerMode
                ? "text-[#0F1D3A] underline decoration-[#2CB5A0] decoration-2 underline-offset-4"
                : "text-slate-500 hover:text-[#0F1D3A]"
            }`}
          >
            All Categories
          </button>

          {CATEGORIES.map((category) => {
            const isActive =
              selectedCategory === category &&
              activeTab === "explore" &&
              !isSellerMode;
            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  onSelectCategory(category);
                  onSelectTab("explore");
                }}
                className={`shrink-0 text-xs whitespace-nowrap transition cursor-pointer ${
                  isActive
                    ? "font-bold text-[#0F1D3A] underline decoration-[#2CB5A0] decoration-2 underline-offset-4"
                    : "font-medium text-slate-500 hover:text-[#0F1D3A]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
