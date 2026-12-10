"use client";
/* eslint-disable @next/next/no-img-element */

import React, { useState } from "react";
import { motion } from "motion/react";
import {
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  FileCheck2,
  GraduationCap,
  MapPin,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { PILOT_UNIVERSITIES } from "@/data/mockData";
import { Seminar, University, Workshop } from "@/types/marketplace";

interface CareerHubViewProps {
  workshops: Workshop[];
  seminars: Seminar[];
  onEnrollWorkshop: (id: string) => void;
  onRegisterSeminar: (id: string) => void;
  onBookReview: (
    track: string,
    university: University,
    slot: string,
    portfolioUrl: string
  ) => void;
}

export function CareerHubView({
  workshops,
  seminars,
  onEnrollWorkshop,
  onRegisterSeminar,
  onBookReview,
}: CareerHubViewProps) {
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewTrack, setReviewTrack] = useState("UI/UX & Graphic Design");
  const [reviewUni, setReviewUni] = useState<University>("IBA");
  const [reviewSlot, setReviewSlot] = useState("Wed, Dec 3 • 4:00 PM PKT");
  const [portfolioUrl, setPortfolioUrl] = useState("");
  const [bookedReviewSummary, setBookedReviewSummary] = useState<string | null>(
    null
  );

  const handleBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onBookReview(reviewTrack, reviewUni, reviewSlot, portfolioUrl);
    setBookedReviewSummary(`${reviewTrack} (${reviewSlot})`);
    setShowReviewModal(false);
    setPortfolioUrl("");
  };

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-12">
      {/* Career Hub Hero */}
      <div className="relative overflow-hidden rounded-2xl bg-[#0F1D3A] p-6 sm:p-9 text-white">
        <div
          className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#2CB5A0]/20 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#6EE7D5]">
              <GraduationCap className="h-4 w-4" /> Strategy A • Training &amp;
              Mentorship
            </p>
            <h1 className="font-display text-2xl font-extrabold sm:text-4xl">
              CampusConnect Career Hub
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Upskill with Karachi industry practitioners, earn verified skill
              badges on your student profile, and get 1-on-1 CV &amp; portfolio
              reviews before summer internships.
            </p>
          </div>

          <div className="flex flex-col gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setShowReviewModal(true)}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#F97316] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#EA580C] cursor-pointer"
            >
              <FileCheck2 className="h-4 w-4" />
              Book CV / Portfolio Review
            </button>
            {bookedReviewSummary && (
              <span className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[#6EE7D5]">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Booked: {bookedReviewSummary}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Section 1: 6 Practical Workshops (Balanced 3-col Grid = 2 rows of 3) */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-slate-200 pb-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#2CB5A0]">
              Hands-On Cohorts
            </span>
            <h2 className="font-display text-2xl font-extrabold text-[#0F1D3A]">
              Practical Workshops &amp; Certifications
            </h2>
          </div>
          <span className="text-xs font-medium text-slate-500">
            Subsidized PKR student pricing • Earns verified profile badge
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {workshops.map((ws, idx) => (
            <motion.article
              key={ws.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, delay: idx * 0.03 }}
              className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              {/* Workshop 16:9 Banner Photo */}
              <div className="relative aspect-video w-full overflow-hidden bg-[#0F1D3A]">
                <img
                  src={ws.bannerImageUrl}
                  alt={ws.title}
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F1D3A]/80 via-[#0F1D3A]/20 to-transparent" />
                <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded bg-white/95 px-2.5 py-0.5 text-[11px] font-bold text-[#0F1D3A]">
                  <Award className="h-3 w-3 text-[#2CB5A0]" />
                  {ws.track}
                </span>
                <span className="absolute bottom-3 right-3 text-xs font-bold text-[#FDE68A]">
                  {ws.seatsLeft} seats left
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div className="space-y-3">
                  <div>
                    <h3 className="font-display text-base font-bold text-[#0F1D3A] leading-snug">
                      {ws.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      Led by{" "}
                      <span className="font-semibold text-[#0F1D3A]">
                        {ws.instructor}
                      </span>{" "}
                      • {ws.partnerOrg}
                    </p>
                  </div>

                  <div className="space-y-1 text-xs text-slate-600 border-y border-slate-100 py-3">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-3.5 w-3.5 shrink-0 text-[#2CB5A0]" />
                      <span className="font-semibold text-[#0F1D3A]">
                        {ws.date}
                      </span>
                      <span className="text-slate-400">• {ws.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#2CB5A0]" />
                      <span>{ws.campusFormat}</span>
                    </div>
                  </div>

                  <ul className="space-y-1.5">
                    {ws.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-slate-600"
                      >
                        <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2CB5A0]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                  <div>
                    <span className="block text-[10px] font-semibold uppercase text-slate-400">
                      Student Fee
                    </span>
                    <span className="font-display text-base font-extrabold text-[#0F1D3A]">
                      PKR {ws.feePKR.toLocaleString()}
                    </span>
                  </div>

                  {ws.enrolled ? (
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F766E]">
                      <CheckCircle2 className="h-4 w-4 text-[#2CB5A0]" />
                      Seat Reserved
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onEnrollWorkshop(ws.id)}
                      className="rounded-lg bg-[#0F1D3A] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#192D56] cursor-pointer"
                    >
                      Reserve Seat
                    </button>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Section 2: Corporate Seminars & Mentorship */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-slate-200 pb-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#2CB5A0]">
              Industry-Sponsored Sessions
            </span>
            <h2 className="font-display text-2xl font-extrabold text-[#0F1D3A]">
              Corporate Seminars &amp; Mentorship
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setShowReviewModal(true)}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F97316] hover:underline cursor-pointer"
          >
            <BookOpen className="h-4 w-4" />
            Book 1-on-1 CV / Portfolio Review →
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {seminars.map((sem) => (
            <div
              key={sem.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wide text-[#0F766E]">
                    {sem.industry}
                  </span>
                  <span className="text-xs font-semibold text-slate-500">
                    Free for .edu.pk
                  </span>
                </div>

                <h3 className="font-display text-base font-bold text-[#0F1D3A] leading-snug">
                  {sem.title}
                </h3>

                <p className="text-xs font-semibold text-[#0F1D3A]">
                  Hosted with {sem.sponsor}
                </p>

                <div className="border-t border-slate-100 pt-3 text-xs space-y-1 text-slate-600">
                  <p className="font-bold text-[#0F1D3A]">{sem.speaker}</p>
                  <p className="text-slate-500">{sem.speakerRole}</p>
                  <p className="pt-1 font-medium text-slate-700">
                    {sem.dateTime} • {sem.venue}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                  <Users className="h-3.5 w-3.5 text-[#2CB5A0]" />
                  {sem.spotsRemaining} spots left
                </span>

                {sem.registered ? (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0F766E]">
                    <CheckCircle2 className="h-4 w-4 text-[#2CB5A0]" />
                    Registered
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => onRegisterSeminar(sem.id)}
                    className="rounded-lg border border-[#2CB5A0] px-4 py-2 text-xs font-bold text-[#0F766E] transition hover:bg-[#2CB5A0] hover:text-white cursor-pointer"
                  >
                    Register Free
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Book CV / Portfolio Review Modal */}
      {showReviewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1D3A]/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="font-display text-lg font-extrabold text-[#0F1D3A]">
                  Book CV / Portfolio Review
                </h3>
                <p className="text-xs text-slate-500">
                  20-minute 1-on-1 feedback with a Karachi industry mentor.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowReviewModal(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleBookSubmit} className="mt-4 space-y-4">
              <label className="block space-y-1">
                <span className="text-xs font-semibold text-[#0F1D3A]">
                  Career Track
                </span>
                <select
                  value={reviewTrack}
                  onChange={(e) => setReviewTrack(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-[#0F1D3A] focus:border-[#2CB5A0] focus:outline-none"
                >
                  <option>UI/UX &amp; Graphic Design</option>
                  <option>Finance &amp; Banking</option>
                  <option>FMCG &amp; Digital Marketing</option>
                  <option>Software Engineering &amp; AI</option>
                  <option>Data Analytics &amp; Excel</option>
                </select>
              </label>

              <div className="grid grid-cols-2 gap-3">
                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-[#0F1D3A]">
                    Your University
                  </span>
                  <select
                    value={reviewUni}
                    onChange={(e) =>
                      setReviewUni(e.target.value as University)
                    }
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-[#0F1D3A] focus:border-[#2CB5A0] focus:outline-none"
                  >
                    {PILOT_UNIVERSITIES.map((u) => (
                      <option key={u} value={u}>
                        {u}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-[#0F1D3A]">
                    Preferred Slot
                  </span>
                  <select
                    value={reviewSlot}
                    onChange={(e) => setReviewSlot(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-[#0F1D3A] focus:border-[#2CB5A0] focus:outline-none"
                  >
                    <option>Wed, Dec 3 • 4:00 PM PKT</option>
                    <option>Fri, Dec 5 • 5:30 PM PKT</option>
                    <option>Sat, Dec 6 • 12:00 PM PKT</option>
                  </select>
                </label>
              </div>

              <label className="block space-y-1">
                <span className="text-xs font-semibold text-[#0F1D3A]">
                  LinkedIn, Behance, GitHub or Drive CV Link *
                </span>
                <input
                  type="url"
                  required
                  value={portfolioUrl}
                  onChange={(e) => setPortfolioUrl(e.target.value)}
                  placeholder="https://linkedin.com/in/your-profile"
                  className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F1D3A] focus:border-[#2CB5A0] focus:outline-none"
                />
              </label>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowReviewModal(false)}
                  className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-bold text-slate-600 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-[#F97316] px-5 py-2 text-xs font-bold text-white hover:bg-[#EA580C] cursor-pointer"
                >
                  Confirm Review Slot
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
