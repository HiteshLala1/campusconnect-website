"use client";

import React from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  BadgeCheck,
  Clock,
  RotateCcw,
  Search,
  ShieldCheck,
  Star,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { CATEGORIES, PILOT_UNIVERSITIES } from "@/data/mockData";
import {
  BudgetFilter,
  Category,
  DeliveryFilter,
  Gig,
  University,
} from "@/types/marketplace";
import { Avatar } from "./Avatar";
import { GigThumbnail } from "./GigThumbnail";

interface MarketplaceHomeProps {
  gigs: Gig[];
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedCategory: Category | "All";
  onSelectCategory: (cat: Category | "All") => void;
  selectedUniversity: University | "All";
  onSelectUniversity: (uni: University | "All") => void;
  selectedBudget: BudgetFilter;
  onSelectBudget: (b: BudgetFilter) => void;
  selectedDelivery: DeliveryFilter;
  onSelectDelivery: (d: DeliveryFilter) => void;
  onResetFilters: () => void;
  onOpenGig: (gig: Gig) => void;
  onGoToBriefs: () => void;
  onStartSelling: () => void;
}

const QUICK_SEARCH_PILLS = [
  { label: "Society Reel", query: "reel" },
  { label: "Figma UI", query: "Figma" },
  { label: "Pitch Deck", query: "deck" },
  { label: "Excel Dashboard", query: "Excel" },
];

const BUDGET_OPTIONS: BudgetFilter[] = [
  "All",
  "Under PKR 1,500",
  "PKR 1,500–3,000",
  "PKR 3,000+",
];

const DELIVERY_OPTIONS: DeliveryFilter[] = ["All", "24 Hours", "3 Days"];

export function MarketplaceHome({
  gigs,
  searchQuery,
  onSearchChange,
  selectedCategory,
  onSelectCategory,
  selectedUniversity,
  onSelectUniversity,
  selectedBudget,
  onSelectBudget,
  selectedDelivery,
  onSelectDelivery,
  onResetFilters,
  onOpenGig,
  onGoToBriefs,
  onStartSelling,
}: MarketplaceHomeProps) {
  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    selectedCategory !== "All" ||
    selectedUniversity !== "All" ||
    selectedBudget !== "All" ||
    selectedDelivery !== "All";

  const scrollToGrid = () => {
    const el = document.getElementById("marketplace-gigs");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="flex flex-col">
      {/* 1. Dark Navy Hero Section */}
      <section className="relative overflow-hidden bg-[#0F1D3A] text-white">
        <div
          className="pointer-events-none absolute -top-28 -right-24 h-80 w-80 rounded-full bg-[#2CB5A0]/18 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 left-10 h-72 w-72 rounded-full bg-[#F97316]/12 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="lg:col-span-7 space-y-6"
            >
              <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[#6EE7D5]">
                <span className="h-2 w-2 rounded-full bg-[#F97316]" />
                Karachi Campus Pilot • Verified .edu.pk Student Marketplace
              </p>

              <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
                Where Campus Talent{" "}
                <span className="text-[#2CB5A0]">Meets Opportunity.</span>
              </h1>

              <p className="max-w-2xl text-base text-slate-300 sm:text-lg leading-relaxed">
                Hire verified university students for flyers, event reels, Canva
                decks, coding, and more—at student-friendly rates, not{" "}
                <span className="font-semibold text-white">
                  $100 agency prices
                </span>
                .
              </p>

              {/* Prominent Fiverr-style Search Bar */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  scrollToGrid();
                }}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 rounded-xl bg-white p-1.5 shadow-xl max-w-2xl"
              >
                <div className="flex flex-1 items-center pl-2.5">
                  <Search className="h-5 w-5 shrink-0 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="What service do you need today? (e.g., Society reel, Excel)"
                    className="w-full bg-transparent px-3 py-2 text-sm text-[#0F1D3A] placeholder:text-slate-400 focus:outline-none"
                    aria-label="Hero search for student services"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#F97316] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#EA580C] cursor-pointer"
                >
                  Search Gigs
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>

              {/* Popular Quick-Search Pills */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium text-slate-400">
                  Popular:
                </span>
                {QUICK_SEARCH_PILLS.map((pill) => (
                  <button
                    key={pill.label}
                    type="button"
                    onClick={() => {
                      onSearchChange(pill.query);
                      scrollToGrid();
                    }}
                    className="rounded-md border border-white/20 px-2.5 py-1 text-xs font-medium text-slate-200 transition hover:border-[#2CB5A0] hover:text-white cursor-pointer"
                  >
                    {pill.label}
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Right Clean Marketplace Snapshot Card */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.06 }}
              className="lg:col-span-5"
            >
              <div className="rounded-2xl border border-white/15 bg-white/8 p-6 backdrop-blur-md space-y-5">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#2CB5A0]">
                      Karachi Pilot Metrics
                    </span>
                    <p className="mt-0.5 text-sm font-semibold text-white">
                      Built for campus clubs &amp; local founders
                    </p>
                  </div>
                  <span className="text-xs font-bold text-[#FDE68A]">
                    From PKR 800
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="font-display text-2xl font-extrabold text-white">
                      240+
                    </div>
                    <div className="text-xs text-slate-300">
                      Verified .edu.pk Freelancers
                    </div>
                  </div>
                  <div>
                    <div className="font-display text-2xl font-extrabold text-[#2CB5A0]">
                      4.9 ★
                    </div>
                    <div className="text-xs text-slate-300">
                      Avg Society &amp; SME Rating
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2.5 pt-2 border-t border-white/10 sm:flex-row">
                  <button
                    type="button"
                    onClick={onGoToBriefs}
                    className="flex-1 rounded-lg bg-white px-4 py-2.5 text-xs font-bold text-[#0F1D3A] transition hover:bg-slate-100 cursor-pointer"
                  >
                    Post a Campus Brief
                  </button>
                  <button
                    type="button"
                    onClick={onStartSelling}
                    className="flex-1 rounded-lg border border-white/25 px-4 py-2.5 text-xs font-bold text-white transition hover:border-[#2CB5A0] hover:text-[#6EE7D5] cursor-pointer"
                  >
                    Become a Student Seller
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Trusted By Students At Strip */}
        <div className="border-t border-white/10 bg-[#0B162C]">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Trusted By Students At (Karachi Pilot):
            </span>
            <div className="flex flex-wrap items-center gap-3 sm:gap-5">
              {PILOT_UNIVERSITIES.map((uni) => {
                const active = selectedUniversity === uni;
                return (
                  <button
                    key={uni}
                    type="button"
                    onClick={() => {
                      onSelectUniversity(active ? "All" : uni);
                      scrollToGrid();
                    }}
                    className={`inline-flex items-center gap-1.5 text-xs font-bold tracking-wide transition cursor-pointer ${
                      active
                        ? "text-[#2CB5A0] underline underline-offset-4"
                        : "text-slate-200 hover:text-white"
                    }`}
                  >
                    <BadgeCheck className="h-3.5 w-3.5 text-[#2CB5A0]" />
                    {uni}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Filterable Gig Grid */}
      <section
        id="marketplace-gigs"
        className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8"
      >
        {/* Clean Fiverr-Style Filter Row */}
        <div className="mb-7 flex flex-col gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="font-display text-2xl font-extrabold text-[#0F1D3A]">
              {selectedCategory === "All"
                ? "Explore Student Gigs"
                : selectedCategory}
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {gigs.length} verified campus{" "}
              {gigs.length === 1 ? "service" : "services"} available in PKR
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <select
              value={selectedCategory}
              onChange={(e) =>
                onSelectCategory(e.target.value as Category | "All")
              }
              aria-label="Filter by category"
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-[#0F1D3A] focus:border-[#2CB5A0] focus:outline-none"
            >
              <option value="All">All Categories</option>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            <select
              value={selectedUniversity}
              onChange={(e) =>
                onSelectUniversity(e.target.value as University | "All")
              }
              aria-label="Filter by university"
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-[#0F1D3A] focus:border-[#2CB5A0] focus:outline-none"
            >
              <option value="All">All Universities</option>
              {PILOT_UNIVERSITIES.map((uni) => (
                <option key={uni} value={uni}>
                  {uni}
                </option>
              ))}
            </select>

            <select
              value={selectedBudget}
              onChange={(e) =>
                onSelectBudget(e.target.value as BudgetFilter)
              }
              aria-label="Filter by budget"
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-[#0F1D3A] focus:border-[#2CB5A0] focus:outline-none"
            >
              {BUDGET_OPTIONS.map((b) => (
                <option key={b} value={b}>
                  {b === "All" ? "Any Budget (PKR)" : b}
                </option>
              ))}
            </select>

            <select
              value={selectedDelivery}
              onChange={(e) =>
                onSelectDelivery(e.target.value as DeliveryFilter)
              }
              aria-label="Filter by delivery time"
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-[#0F1D3A] focus:border-[#2CB5A0] focus:outline-none"
            >
              {DELIVERY_OPTIONS.map((d) => (
                <option key={d} value={d}>
                  {d === "All" ? "Any Delivery" : `Up to ${d}`}
                </option>
              ))}
            </select>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={onResetFilters}
                className="inline-flex items-center gap-1 rounded-lg px-2.5 py-2 text-xs font-semibold text-slate-500 hover:text-[#0F1D3A] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            )}
          </div>
        </div>

        {/* 4-Column Fiverr-Grade Gig Grid */}
        {gigs.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-12 text-center">
            <p className="font-display text-lg font-bold text-[#0F1D3A]">
              No matching student gigs found
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Try clearing your filters or post a custom Campus Brief for
              verified students to bid on.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={onResetFilters}
                className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-[#0F1D3A] hover:bg-slate-50 cursor-pointer"
              >
                Clear Filters
              </button>
              <button
                type="button"
                onClick={onGoToBriefs}
                className="rounded-lg bg-[#F97316] px-4 py-2 text-sm font-bold text-white hover:bg-[#EA580C] cursor-pointer"
              >
                Post a Campus Brief
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {gigs.map((gig, index) => (
              <motion.article
                key={gig.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, delay: Math.min(index * 0.025, 0.2) }}
                onClick={() => onOpenGig(gig)}
                className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md cursor-pointer"
              >
                <div className="relative">
                  <GigThumbnail
                    styleType={gig.thumbnailStyle}
                    coverImageUrl={gig.coverImageUrl}
                    accentLabel={gig.accentLabel}
                    title={gig.title}
                  />
                  {gig.isUserCreated && (
                    <span className="absolute top-2.5 right-2.5 rounded bg-[#F97316] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white shadow">
                      Your Gig
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-4">
                  <div className="space-y-2.5">
                    {/* Seller Row + Rating */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-2">
                        <Avatar
                          src={gig.seller.avatarUrl}
                          name={gig.seller.name}
                          initials={gig.seller.initials}
                          bgColor={gig.seller.avatarColor}
                          size="sm"
                        />
                        <div className="min-w-0">
                          <div className="flex items-center gap-1">
                            <span className="truncate text-xs font-bold text-[#0F1D3A]">
                              {gig.seller.name}
                            </span>
                            <BadgeCheck
                              className="h-3.5 w-3.5 shrink-0 text-[#2CB5A0]"
                              aria-label="Verified Student"
                            />
                          </div>
                          <span className="block truncate text-[11px] text-slate-500">
                            {gig.seller.university} • {gig.seller.major}
                          </span>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-1 text-xs">
                        <Star className="h-3.5 w-3.5 fill-[#F59E0B] text-[#F59E0B]" />
                        <span className="font-bold text-[#0F1D3A]">
                          {gig.rating.toFixed(1)}
                        </span>
                        <span className="text-slate-400">
                          ({gig.reviewCount})
                        </span>
                      </div>
                    </div>

                    {/* Clean 2-Line Gig Title */}
                    <h3 className="line-clamp-2 text-sm font-medium text-[#0F1D3A] leading-snug group-hover:text-[#0F766E] transition-colors">
                      {gig.title}
                    </h3>
                  </div>

                  {/* Structured Footer */}
                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                    <span className="inline-flex items-center gap-1 text-[11px] text-slate-500">
                      <Clock className="h-3 w-3 text-[#2CB5A0]" />
                      {gig.deliveryDays === 1
                        ? "24h"
                        : `${gig.deliveryDays} days`}
                    </span>

                    <div className="text-right">
                      <span className="text-[11px] text-slate-500 mr-1">
                        Starting at
                      </span>
                      <span className="font-display text-sm font-extrabold text-[#0F1D3A]">
                        PKR {gig.startingPrice.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </section>

      {/* 3. Why CampusConnect (Clean Hairline Value Prop Strip) */}
      <section className="border-t border-slate-200 bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-9 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#2CB5A0]">
                Built for Karachi Campuses
              </span>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-[#0F1D3A] sm:text-3xl">
                Why CampusConnect?
              </h2>
            </div>
            <p className="max-w-md text-sm text-slate-500">
              So university talent doesn&apos;t stay stuck at 0 reviews on global
              platforms—and campus societies don&apos;t overpay agencies.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-[#0F1D3A] text-[#2CB5A0]">
                <TrendingUp className="h-5 w-5" />
              </div>
              <h3 className="font-display text-base font-bold text-[#0F1D3A]">
                Zero-Barrier Portfolio Building
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Escape the 0-review trap on Fiverr and Upwork. Land paid society,
                classmate, and local startup projects right in Karachi to build
                real proof of work.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-[#0F1D3A] text-[#F59E0B]">
                <Wallet className="h-5 w-5" />
              </div>
              <h3 className="font-display text-base font-bold text-[#0F1D3A]">
                Student-Friendly Pricing
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Transparent PKR 800 – PKR 5,000 packages built for campus clubs,
                class assignments, and neighborhood businesses—not inflated USD
                retainers.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-[#0F1D3A] text-[#2CB5A0]">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="font-display text-base font-bold text-[#0F1D3A]">
                Verified Campus Trust
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Every student seller is verified with their{" "}
                <span className="font-semibold text-[#0F1D3A]">.edu.pk</span>{" "}
                campus identity, major, and permanent reviews tied directly to
                their student profile.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
