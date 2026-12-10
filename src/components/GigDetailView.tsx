"use client";
/* eslint-disable @next/next/no-img-element */

import React, { useState } from "react";
import { motion } from "motion/react";
import {
  ArrowLeft,
  BadgeCheck,
  Check,
  CheckCircle2,
  Clock,
  ExternalLink,
  MessageSquare,
  RefreshCw,
  ShieldCheck,
  Star,
} from "lucide-react";
import { Gig, PricingTier } from "@/types/marketplace";
import { Avatar } from "./Avatar";
import { GigThumbnail } from "./GigThumbnail";

interface GigDetailViewProps {
  gig: Gig;
  onBack: () => void;
  onOrderTier: (gig: Gig, tier: PricingTier) => void;
  onContactSeller: (gig: Gig) => void;
}

export function GigDetailView({
  gig,
  onBack,
  onOrderTier,
  onContactSeller,
}: GigDetailViewProps) {
  const [activeTierKey, setActiveTierKey] = useState<
    "Basic" | "Standard" | "Premium"
  >("Basic");
  const [activeSlide, setActiveSlide] = useState(0);

  const activeTier = gig.tiers[activeTierKey];
  const platformFee = Math.round(activeTier.price * 0.05);
  const totalPKR = activeTier.price + platformFee;

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8"
    >
      {/* Breadcrumb & Back */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 transition hover:text-[#0F1D3A] cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4 text-[#2CB5A0]" />
          Back to Explore Gigs
        </button>

        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span
            className="hover:text-[#0F1D3A] cursor-pointer"
            onClick={onBack}
          >
            Explore Gigs
          </span>
          <span>/</span>
          <span className="font-semibold text-[#0F766E]">{gig.category}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* LEFT COLUMN */}
        <div className="lg:col-span-8 space-y-8">
          {/* Title & Seller Header */}
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#2CB5A0]">
              {gig.category} • {gig.seller.university} Verified
            </p>
            <h1 className="font-display text-2xl font-extrabold text-[#0F1D3A] sm:text-3xl leading-snug">
              {gig.title}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-3">
                <Avatar
                  src={gig.seller.avatarUrl}
                  name={gig.seller.name}
                  initials={gig.seller.initials}
                  bgColor={gig.seller.avatarColor}
                  size="md"
                />
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-bold text-[#0F1D3A]">
                      {gig.seller.name}
                    </span>
                    <BadgeCheck className="h-4 w-4 text-[#2CB5A0]" />
                  </div>
                  <span className="text-xs text-slate-500">
                    {gig.seller.university} • {gig.seller.major} (
                    {gig.seller.year})
                  </span>
                </div>
              </div>

              <div className="hidden h-6 w-px bg-slate-200 sm:block" />

              <div className="flex items-center gap-1.5 text-sm">
                <Star className="h-4 w-4 fill-[#F59E0B] text-[#F59E0B]" />
                <span className="font-bold text-[#0F1D3A]">
                  {gig.rating.toFixed(1)}
                </span>
                <span className="text-slate-500">
                  ({gig.reviewCount} verified reviews)
                </span>
              </div>
            </div>
          </div>

          {/* Visual Portfolio Gallery */}
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <div className="relative">
              <GigThumbnail
                styleType={gig.thumbnailStyle}
                coverImageUrl={gig.coverImageUrl}
                accentLabel={
                  gig.galleryLabels[activeSlide] || gig.accentLabel
                }
                title={gig.title}
              />
              <span className="absolute bottom-3 right-3 rounded bg-[#0F1D3A]/85 px-2.5 py-1 text-[11px] font-semibold text-white">
                {activeSlide + 1} / {gig.galleryLabels.length}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3 border-t border-slate-100 bg-white p-3">
              {gig.galleryLabels.map((label, idx) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  className={`rounded-lg border px-3 py-2 text-left transition cursor-pointer ${
                    activeSlide === idx
                      ? "border-[#2CB5A0] bg-[#F0FDFA]/50"
                      : "border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <span className="block text-[10px] font-bold uppercase tracking-wide text-[#0F766E]">
                    Sample 0{idx + 1}
                  </span>
                  <span className="block truncate text-xs font-semibold text-[#0F1D3A]">
                    {label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Description & Deliverables */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-6">
            <div>
              <h2 className="font-display text-lg font-bold text-[#0F1D3A]">
                About This Gig
              </h2>
              <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                {gig.description}
              </p>
            </div>

            <div className="border-t border-slate-100 pt-5">
              <h3 className="text-sm font-bold text-[#0F1D3A]">
                What&apos;s Included
              </h3>
              <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {gig.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-slate-700"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2CB5A0]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Seller Portfolio Samples (if added via Onboarding Wizard) */}
          {gig.portfolio && gig.portfolio.length > 0 && (
            <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-[#0F1D3A]">
                Student Portfolio Samples ({gig.portfolio.length})
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {gig.portfolio.map((item) => (
                  <div
                    key={item.id}
                    className="overflow-hidden rounded-lg border border-slate-200"
                  >
                    {item.imageUrl && (
                      <div className="aspect-video w-full overflow-hidden bg-slate-100">
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    )}
                    <div className="p-3.5 space-y-1">
                      <h3 className="text-sm font-bold text-[#0F1D3A]">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-600">
                        {item.description}
                      </p>
                      {item.externalLink && (
                        <a
                          href={item.externalLink}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 pt-1 text-xs font-semibold text-[#0F766E] hover:underline"
                        >
                          View External Work{" "}
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* About the Student */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <Avatar
                  src={gig.seller.avatarUrl}
                  name={gig.seller.name}
                  initials={gig.seller.initials}
                  bgColor={gig.seller.avatarColor}
                  size="lg"
                />
                <div>
                  <div className="flex items-center gap-1.5">
                    <h2 className="font-display text-lg font-bold text-[#0F1D3A]">
                      {gig.seller.name}
                    </h2>
                    <BadgeCheck className="h-4 w-4 text-[#2CB5A0]" />
                  </div>
                  <p className="text-xs font-semibold text-[#0F766E]">
                    {gig.seller.university} • {gig.seller.major} (
                    {gig.seller.year})
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Verified .edu.pk Campus Identity
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onContactSeller(gig)}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-[#0F1D3A] transition hover:border-[#0F1D3A] cursor-pointer"
              >
                <MessageSquare className="h-3.5 w-3.5 text-[#2CB5A0]" />
                Contact Student
              </button>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">
              {gig.seller.bio}
            </p>

            <div className="grid grid-cols-3 gap-4 border-y border-slate-100 py-4">
              <div>
                <div className="text-[11px] text-slate-500">Completed Gigs</div>
                <div className="font-display text-base font-extrabold text-[#0F1D3A]">
                  {gig.seller.completedGigs}
                </div>
              </div>
              <div>
                <div className="text-[11px] text-slate-500">Avg Response</div>
                <div className="font-display text-base font-extrabold text-[#0F1D3A]">
                  {gig.seller.responseTime}
                </div>
              </div>
              <div>
                <div className="text-[11px] text-slate-500">Campus Rating</div>
                <div className="font-display text-base font-extrabold text-[#0F766E]">
                  {gig.rating.toFixed(1)} / 5.0
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {gig.seller.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Verified Reviews */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-[#0F1D3A]">
                Verified Campus Reviews ({gig.reviews.length})
              </h2>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F766E]">
                <ShieldCheck className="h-4 w-4 text-[#2CB5A0]" />
                Tied to Student Profile
              </span>
            </div>

            <div className="divide-y divide-slate-100">
              {gig.reviews.map((rev) => (
                <div key={rev.id} className="py-4 first:pt-1 last:pb-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="text-sm font-bold text-[#0F1D3A]">
                        {rev.reviewerName}
                      </span>
                      <span className="ml-2 text-xs text-slate-500">
                        {rev.reviewerRole} • {rev.universityOrOrg}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-slate-500">
                      <Star className="h-3.5 w-3.5 fill-[#F59E0B] text-[#F59E0B]" />
                      <span className="font-bold text-[#0F1D3A]">
                        {rev.rating.toFixed(1)}
                      </span>
                      <span>• {rev.date}</span>
                    </div>
                  </div>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    &ldquo;{rev.comment}&rdquo;
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN (Sticky Tiered Pricing Box) */}
        <div className="lg:col-span-4">
          <div className="sticky top-28 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="grid grid-cols-3 border-b border-slate-200 bg-slate-50/70">
              {(["Basic", "Standard", "Premium"] as const).map((tierKey) => {
                const isSelected = activeTierKey === tierKey;
                return (
                  <button
                    key={tierKey}
                    type="button"
                    onClick={() => setActiveTierKey(tierKey)}
                    className={`py-3.5 text-xs font-bold uppercase tracking-wide transition cursor-pointer ${
                      isSelected
                        ? "border-b-2 border-[#2CB5A0] bg-white text-[#0F1D3A]"
                        : "text-slate-500 hover:text-[#0F1D3A]"
                    }`}
                  >
                    {tierKey}
                  </button>
                );
              })}
            </div>

            <div className="p-6 space-y-5">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-display text-base font-bold text-[#0F1D3A]">
                  {activeTier.title}
                </h3>
                <span className="shrink-0 font-display text-xl font-extrabold text-[#0F1D3A]">
                  PKR {activeTier.price.toLocaleString()}
                </span>
              </div>

              <p className="text-sm text-slate-600">{activeTier.description}</p>

              <div className="flex items-center gap-4 text-xs font-semibold text-[#0F1D3A]">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-[#2CB5A0]" />
                  {activeTier.deliveryDays}{" "}
                  {activeTier.deliveryDays === 1 ? "Day" : "Days"} Delivery
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <RefreshCw className="h-4 w-4 text-[#2CB5A0]" />
                  {activeTier.revisions}
                </span>
              </div>

              <ul className="space-y-2 border-t border-slate-100 pt-4">
                {activeTier.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-center gap-2 text-xs font-medium text-slate-700"
                  >
                    <Check className="h-4 w-4 shrink-0 text-[#2CB5A0]" />
                    {feat}
                  </li>
                ))}
              </ul>

              <div className="border-t border-slate-100 pt-3 text-xs space-y-1.5">
                <div className="flex justify-between text-slate-500">
                  <span>Student package</span>
                  <span>PKR {activeTier.price.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>CampusConnect escrow &amp; fee (5%)</span>
                  <span>PKR {platformFee.toLocaleString()}</span>
                </div>
                <div className="flex justify-between pt-1 text-sm font-extrabold text-[#0F1D3A]">
                  <span>Total Protected Escrow</span>
                  <span>PKR {totalPKR.toLocaleString()}</span>
                </div>
              </div>

              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => onOrderTier(gig, activeTier)}
                  className="w-full rounded-lg bg-[#F97316] py-3 text-sm font-bold text-white transition hover:bg-[#EA580C] cursor-pointer"
                >
                  Continue / Order Gig (PKR {totalPKR.toLocaleString()})
                </button>
                <button
                  type="button"
                  onClick={() => onContactSeller(gig)}
                  className="w-full rounded-lg border border-slate-200 bg-white py-2.5 text-xs font-bold text-[#0F1D3A] transition hover:bg-slate-50 cursor-pointer"
                >
                  Ask {gig.seller.name.split(" ")[0]} a Question
                </button>
              </div>

              <p className="text-center text-[11px] text-slate-400">
                Payment is released to the student only after you approve the
                delivery.
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
