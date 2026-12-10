"use client";
/* eslint-disable @next/next/no-img-element */

import React, { useState } from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  Clock,
  DollarSign,
  ExternalLink,
  ImagePlus,
  Plus,
  ShoppingBag,
  Star,
  X,
} from "lucide-react";
import { CATEGORIES } from "@/data/mockData";
import {
  Category,
  Gig,
  SellerOrder,
  SellerProfile,
  ThumbnailStyle,
} from "@/types/marketplace";
import { Avatar } from "./Avatar";
import { GigThumbnail } from "./GigThumbnail";

interface SellerDashboardViewProps {
  sellerProfile: SellerProfile;
  sellerGigs: Gig[];
  orders: SellerOrder[];
  onCreateGig: (gig: Gig) => void;
  onAdvanceOrderStatus: (orderId: string) => void;
  onViewGig: (gig: Gig) => void;
  onSwitchToBuying: () => void;
  onEditOnboarding: () => void;
}

const CATEGORY_TO_THUMB: Record<Category, ThumbnailStyle> = {
  "Graphic Design & Flyers": "flyer",
  "Society Video Editing": "reel",
  "Canva Presentations": "canva",
  "UI/UX (Figma)": "figma",
  "Social Media Marketing": "social",
  "Coding & Web": "web",
  "Excel & Data Analytics": "excel",
};

export function SellerDashboardView({
  sellerProfile,
  sellerGigs,
  orders,
  onCreateGig,
  onAdvanceOrderStatus,
  onViewGig,
  onSwitchToBuying,
  onEditOnboarding,
}: SellerDashboardViewProps) {
  const [showCreateModal, setShowCreateModal] = useState(false);

  // Additional Gig Form State (uses sellerProfile dynamically)
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<Category>(
    sellerProfile.primaryCategory
  );
  const [startingPrice, setStartingPrice] = useState("1500");
  const [deliveryDays, setDeliveryDays] = useState("2");
  const [description, setDescription] = useState("");
  const [coverUrl, setCoverUrl] = useState<string | undefined>(undefined);

  const initials =
    sellerProfile.fullName
      .split(" ")
      .filter(Boolean)
      .map((n) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "CC";

  const activeOrdersCount = orders.filter(
    (o) => o.status !== "Completed"
  ).length;
  const totalEarnings = orders
    .filter((o) => o.status === "Completed")
    .reduce((acc, o) => acc + o.amountPKR, 0);

  const handleCoverUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setCoverUrl(String(reader.result || ""));
    reader.readAsDataURL(file);
  };

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    const basePrice = Math.max(500, Number(startingPrice) || 1500);
    const baseDays = Math.max(1, Number(deliveryDays) || 2);

    const newGig: Gig = {
      id: `gig-user-${Date.now()}`,
      title: title.trim().toLowerCase().startsWith("i will")
        ? title.trim()
        : `I will ${title.trim()}`,
      category,
      thumbnailStyle: CATEGORY_TO_THUMB[category],
      coverImageUrl: coverUrl,
      accentLabel: `${sellerProfile.university} Verified Student`,
      galleryLabels: [
        "Primary Deliverable",
        "Editable Source Files",
        "Final Export",
      ],
      seller: {
        name: sellerProfile.fullName,
        initials,
        avatarColor: "#0F1D3A",
        avatarUrl: sellerProfile.avatarUrl,
        university: sellerProfile.university,
        major: sellerProfile.majorAndSemester,
        year: sellerProfile.experienceLevel,
        bio: sellerProfile.bio,
        completedGigs: orders.filter((o) => o.status === "Completed").length,
        responseTime: "< 1 hr",
        skills: sellerProfile.skills,
        verified: sellerProfile.universityEmail.toLowerCase().includes(".edu"),
      },
      portfolio: sellerProfile.portfolio,
      rating: 5.0,
      reviewCount: 1,
      startingPrice: basePrice,
      deliveryDays: baseDays,
      description: description.trim(),
      deliverables: [
        "High-resolution final files ready to publish",
        "Editable source file or working template link",
        "Direct campus chat support for revisions",
      ],
      tiers: {
        Basic: {
          name: "Basic",
          title: "Starter Package",
          price: basePrice,
          deliveryDays: baseDays,
          revisions: "2 Revisions",
          description: "Core deliverable completed cleanly on deadline.",
          features: [
            "1 core deliverable",
            `${baseDays}-day delivery`,
            "2 revisions included",
          ],
        },
        Standard: {
          name: "Standard",
          title: "Standard Package",
          price: basePrice + 900,
          deliveryDays: baseDays + 1,
          revisions: "4 Revisions",
          description: "Expanded package with extra formats & source files.",
          features: [
            "Expanded multi-format files",
            "Editable source handoff",
            "Priority campus response",
          ],
        },
        Premium: {
          name: "Premium",
          title: "Complete Society / Startup Suite",
          price: basePrice + 1800,
          deliveryDays: baseDays + 2,
          revisions: "Unlimited",
          description: "Complete suite with rush support & unlimited tweaks.",
          features: [
            "Full multi-asset suite",
            "Unlimited revisions",
            "15-min handover call",
          ],
        },
      },
      reviews: [
        {
          id: `rev-new-${Date.now()}`,
          reviewerName: "CampusConnect Verification",
          reviewerRole: "Verified Profile",
          universityOrOrg: sellerProfile.university,
          rating: 5,
          date: "Just published",
          comment:
            "Verified student profile on CampusConnect Karachi.",
        },
      ],
      isUserCreated: true,
    };

    onCreateGig(newGig);
    setShowCreateModal(false);
    setTitle("");
    setDescription("");
    setCoverUrl(undefined);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8"
    >
      {/* Seller Profile Header */}
      <div className="flex flex-col gap-5 rounded-2xl bg-[#0F1D3A] p-6 sm:p-8 text-white md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <Avatar
            src={sellerProfile.avatarUrl}
            name={sellerProfile.fullName}
            initials={initials}
            bgColor="#2CB5A0"
            size="lg"
          />
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="font-display text-xl font-extrabold sm:text-2xl">
                {sellerProfile.fullName}
              </h1>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#6EE7D5]">
                <BadgeCheck className="h-4 w-4 text-[#2CB5A0]" />
                {sellerProfile.university} • {sellerProfile.majorAndSemester}
              </span>
            </div>
            <p className="mt-1 max-w-2xl text-xs sm:text-sm text-slate-300">
              {sellerProfile.bio}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onEditOnboarding}
            className="rounded-lg border border-white/20 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:bg-white/10 cursor-pointer"
          >
            Edit Profile
          </button>
          <button
            type="button"
            onClick={onSwitchToBuying}
            className="rounded-lg border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold text-white hover:bg-white/20 cursor-pointer"
          >
            Back to Marketplace
          </button>
          <button
            type="button"
            onClick={() => setShowCreateModal(true)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#F97316] px-4 py-2 text-xs font-bold text-white hover:bg-[#EA580C] cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            Create a New Gig
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Published Gigs</span>
            <CheckCircle2 className="h-4 w-4 text-[#2CB5A0]" />
          </div>
          <div className="mt-2 font-display text-3xl font-extrabold text-[#0F1D3A]">
            {sellerGigs.length}
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Live on Explore Gigs grid
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Active Orders</span>
            <ShoppingBag className="h-4 w-4 text-[#F97316]" />
          </div>
          <div className="mt-2 font-display text-3xl font-extrabold text-[#0F1D3A]">
            {activeOrdersCount}
          </div>
          <p className="mt-1 text-xs text-slate-500">
            {orders.length === 0
              ? "Orders from buyers appear here"
              : "Protected by CampusConnect escrow"}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Total Earnings (PKR)</span>
            <DollarSign className="h-4 w-4 text-[#2CB5A0]" />
          </div>
          <div className="mt-2 font-display text-3xl font-extrabold text-[#0F1D3A]">
            PKR {totalEarnings.toLocaleString()}
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Completed payouts in PKR
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Experience &amp; Rating</span>
            <Star className="h-4 w-4 fill-[#F59E0B] text-[#F59E0B]" />
          </div>
          <div className="mt-2 font-display text-2xl font-extrabold text-[#0F1D3A]">
            {sellerProfile.experienceLevel}
          </div>
          <p className="mt-1 text-xs text-slate-500">
            {sellerProfile.skills.slice(0, 3).join(" • ")}
          </p>
        </div>
      </div>

      {/* Active Listings */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-[#0F1D3A]">
            Your Published Gigs ({sellerGigs.length})
          </h2>
          <button
            type="button"
            onClick={() => setShowCreateModal(true)}
            className="text-xs font-bold text-[#F97316] hover:underline cursor-pointer"
          >
            + Add Another Gig
          </button>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {sellerGigs.map((g) => (
            <div
              key={g.id}
              className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white"
            >
              <GigThumbnail
                styleType={g.thumbnailStyle}
                coverImageUrl={g.coverImageUrl}
                accentLabel={g.accentLabel}
                title={g.title}
              />
              <div className="flex flex-1 flex-col justify-between p-4 space-y-3">
                <div>
                  <span className="text-[11px] font-bold text-[#0F766E]">
                    {g.category}
                  </span>
                  <h3 className="mt-1 text-sm font-bold text-[#0F1D3A] leading-snug">
                    {g.title}
                  </h3>
                </div>
                <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                  <span className="font-display text-sm font-extrabold text-[#0F1D3A]">
                    From PKR {g.startingPrice.toLocaleString()}
                  </span>
                  <button
                    type="button"
                    onClick={() => onViewGig(g)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#0F766E] hover:underline cursor-pointer"
                  >
                    View Live <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Portfolio + Orders Split */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Portfolio Showcase */}
        <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-[#0F1D3A]">
              Portfolio Showcase ({sellerProfile.portfolio.length})
            </h2>
            <button
              type="button"
              onClick={onEditOnboarding}
              className="text-xs font-bold text-[#0F766E] hover:underline cursor-pointer"
            >
              Manage Portfolio
            </button>
          </div>

          {sellerProfile.portfolio.length === 0 ? (
            <p className="text-sm text-slate-500 py-6 text-center border border-dashed border-slate-200 rounded-lg">
              No portfolio samples added yet. Click &ldquo;Manage Portfolio&rdquo;
              to upload project previews or Behance/GitHub links.
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {sellerProfile.portfolio.map((item) => (
                <div
                  key={item.id}
                  className="overflow-hidden rounded-lg border border-slate-200"
                >
                  {item.imageUrl && (
                    <div className="aspect-video w-full bg-slate-100">
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  )}
                  <div className="p-3 space-y-1">
                    <p className="text-xs font-bold text-[#0F1D3A]">
                      {item.title}
                    </p>
                    <p className="text-[11px] text-slate-500 line-clamp-2">
                      {item.description}
                    </p>
                    {item.externalLink && (
                      <a
                        href={item.externalLink}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0F766E] hover:underline"
                      >
                        View Link <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Orders */}
        <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-[#0F1D3A]">
              Incoming Orders ({orders.length})
            </h2>
            <span className="text-xs text-slate-500">Escrow protected</span>
          </div>

          {orders.length === 0 ? (
            <p className="text-sm text-slate-500 py-6 text-center border border-dashed border-slate-200 rounded-lg">
              No orders yet. When a classmate, society, or startup orders one
              of your gigs, it will show up here.
            </p>
          ) : (
            <div className="space-y-3">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="flex flex-col gap-3 rounded-lg border border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-mono font-bold text-slate-500">
                        {order.id}
                      </span>
                      <span className="font-bold text-[#0F766E]">
                        • {order.status}
                      </span>
                    </div>
                    <p className="mt-0.5 text-sm font-bold text-[#0F1D3A]">
                      {order.gigTitle}
                    </p>
                    <p className="text-xs text-slate-500">
                      {order.buyerName} ({order.packageTier} Tier)
                    </p>
                  </div>

                  <div className="flex items-center justify-between sm:flex-col sm:items-end gap-2">
                    <span className="font-display text-sm font-extrabold text-[#0F1D3A]">
                      PKR {order.amountPKR.toLocaleString()}
                    </span>
                    {order.status !== "Completed" && (
                      <button
                        type="button"
                        onClick={() => onAdvanceOrderStatus(order.id)}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#0F1D3A] px-3 py-1.5 text-[11px] font-bold text-white cursor-pointer"
                      >
                        <Clock className="h-3 w-3 text-[#2CB5A0]" />
                        {order.status === "In Progress"
                          ? "Deliver Work"
                          : "Mark Complete"}
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Create Another Gig Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1D3A]/60 p-4 backdrop-blur-xs">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h3 className="font-display text-lg font-extrabold text-[#0F1D3A]">
                  Create Another Gig
                </h3>
                <p className="text-xs text-slate-500">
                  Publishes immediately under {sellerProfile.fullName} (
                  {sellerProfile.university}).
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="mt-4 space-y-4">
              <label className="block space-y-1">
                <span className="text-xs font-semibold text-[#0F1D3A]">
                  Gig Title *
                </span>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., I will design a society orientation handbook in Canva"
                  className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm text-[#0F1D3A] focus:border-[#2CB5A0] focus:outline-none"
                />
              </label>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-[#0F1D3A]">
                    Category
                  </span>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as Category)}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-[#0F1D3A] focus:border-[#2CB5A0] focus:outline-none"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-[#0F1D3A]">
                    Starting Price (PKR)
                  </span>
                  <input
                    type="number"
                    min={500}
                    step={100}
                    required
                    value={startingPrice}
                    onChange={(e) => setStartingPrice(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm font-bold text-[#0F1D3A] focus:border-[#2CB5A0] focus:outline-none"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-[#0F1D3A]">
                    Delivery
                  </span>
                  <select
                    value={deliveryDays}
                    onChange={(e) => setDeliveryDays(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-[#0F1D3A] focus:border-[#2CB5A0] focus:outline-none"
                  >
                    <option value="1">24 Hours</option>
                    <option value="2">2 Days</option>
                    <option value="3">3 Days</option>
                  </select>
                </label>
              </div>

              <label className="block space-y-1">
                <span className="text-xs font-semibold text-[#0F1D3A]">
                  Description *
                </span>
                <textarea
                  rows={3}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe deliverables and turnaround..."
                  className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm text-[#0F1D3A] focus:border-[#2CB5A0] focus:outline-none"
                />
              </label>

              <label className="flex items-center gap-2 rounded-lg border border-dashed border-slate-300 px-3.5 py-2.5 text-xs font-semibold text-[#0F1D3A] hover:border-[#2CB5A0] cursor-pointer">
                <ImagePlus className="h-4 w-4 text-[#2CB5A0]" />
                {coverUrl ? "Cover Image Selected ✓" : "Upload Cover Image (Optional)"}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleCoverUpload}
                  className="hidden"
                />
              </label>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-bold text-slate-600 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-[#F97316] px-5 py-2 text-xs font-bold text-white hover:bg-[#EA580C] cursor-pointer"
                >
                  Publish Gig
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </motion.div>
  );
}
