"use client";

import React, { useMemo, useState } from "react";
import { motion } from "motion/react";
import {
  BadgeCheck,
  Briefcase,
  CalendarClock,
  CheckCircle2,
  Plus,
  Send,
  X,
} from "lucide-react";
import { CATEGORIES, PILOT_UNIVERSITIES } from "@/data/mockData";
import { CampusBrief, Category, University } from "@/types/marketplace";

interface CampusBriefsViewProps {
  briefs: CampusBrief[];
  onAddBrief: (brief: CampusBrief) => void;
  onSubmitProposal: (
    briefId: string,
    bidPKR: number,
    deliveryDays: number,
    coverNote: string
  ) => void;
}

type PosterFilter =
  | "All"
  | "University Society"
  | "Classmate"
  | "Local Business";

export function CampusBriefsView({
  briefs,
  onAddBrief,
  onSubmitProposal,
}: CampusBriefsViewProps) {
  const [posterFilter, setPosterFilter] = useState<PosterFilter>("All");
  const [categoryFilter, setCategoryFilter] = useState<Category | "All">("All");

  // Post a Brief Modal state (empty inputs!)
  const [showPostModal, setShowPostModal] = useState(false);
  const [title, setTitle] = useState("");
  const [posterName, setPosterName] = useState("");
  const [posterType, setPosterType] =
    useState<CampusBrief["posterType"]>("University Society");
  const [university, setUniversity] = useState<University | "Karachi Local">(
    "IBA"
  );
  const [category, setCategory] = useState<Category>("Graphic Design & Flyers");
  const [budget, setBudget] = useState("");
  const [deadline, setDeadline] = useState("");
  const [description, setDescription] = useState("");
  const [skillsRaw, setSkillsRaw] = useState("");

  // Proposal Modal state
  const [proposalBrief, setProposalBrief] = useState<CampusBrief | null>(null);
  const [bidAmount, setBidAmount] = useState("");
  const [deliveryDays, setDeliveryDays] = useState("2");
  const [coverNote, setCoverNote] = useState("");

  const filteredBriefs = useMemo(() => {
    return briefs.filter((b) => {
      if (posterFilter !== "All" && b.posterType !== posterFilter) return false;
      if (categoryFilter !== "All" && b.category !== categoryFilter)
        return false;
      return true;
    });
  }, [briefs, posterFilter, categoryFilter]);

  const handleCreateBrief = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !posterName.trim() || !description.trim()) return;

    const newBrief: CampusBrief = {
      id: `brief-${Date.now()}`,
      title: title.trim(),
      posterName: posterName.trim(),
      posterType,
      university,
      category,
      budget: Math.max(500, Number(budget) || 1500),
      deadline: deadline.trim() || "In 3 days",
      postedAt: "Just now",
      description: description.trim(),
      skills: skillsRaw
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
        .slice(0, 4),
      proposalsCount: 0,
    };

    onAddBrief(newBrief);
    setShowPostModal(false);
    setTitle("");
    setPosterName("");
    setBudget("");
    setDeadline("");
    setDescription("");
    setSkillsRaw("");
  };

  const handleOpenProposal = (brief: CampusBrief) => {
    setProposalBrief(brief);
    setBidAmount(String(brief.budget));
    setDeliveryDays("2");
    setCoverNote("");
  };

  const handleProposalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!proposalBrief) return;
    onSubmitProposal(
      proposalBrief.id,
      Math.max(500, Number(bidAmount) || proposalBrief.budget),
      Math.max(1, Number(deliveryDays) || 2),
      coverNote.trim() || "I can deliver this cleanly before your deadline."
    );
    setProposalBrief(null);
  };

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-[#0F1D3A] p-6 sm:p-8 text-white">
        <div
          className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-[#2CB5A0]/20 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl space-y-2">
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#6EE7D5]">
              <Briefcase className="h-3.5 w-3.5" /> Upwork-Style Campus Job Board
            </p>
            <h1 className="font-display text-2xl font-extrabold sm:text-3xl">
              Campus Briefs — Post a Task, Get Student Bids
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed">
              University societies, classmates, and Karachi local businesses
              post quick briefs with clear PKR budgets. Verified students submit
              tailored proposals in hours.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowPostModal(true)}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#F97316] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#EA580C] cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            Post a Brief
          </button>
        </div>
      </div>

      {/* Clean Filters Row */}
      <div className="flex flex-col gap-3 border-b border-slate-200 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-4">
          {(
            [
              "All",
              "University Society",
              "Classmate",
              "Local Business",
            ] as PosterFilter[]
          ).map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setPosterFilter(type)}
              className={`pb-1 text-xs font-semibold transition cursor-pointer ${
                posterFilter === type
                  ? "border-b-2 border-[#2CB5A0] text-[#0F1D3A]"
                  : "text-slate-500 hover:text-[#0F1D3A]"
              }`}
            >
              {type === "All" ? "All Posters" : type}
            </button>
          ))}
        </div>

        <select
          value={categoryFilter}
          onChange={(e) =>
            setCategoryFilter(e.target.value as Category | "All")
          }
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-[#0F1D3A] focus:border-[#2CB5A0] focus:outline-none"
          aria-label="Filter briefs by category"
        >
          <option value="All">All Categories</option>
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* Brief Listings (2-col balanced grid) */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {filteredBriefs.map((brief, idx) => (
          <motion.article
            key={brief.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, delay: Math.min(idx * 0.03, 0.2) }}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition hover:shadow-md"
          >
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-[#0F766E]">
                    {brief.posterType}
                  </span>
                  <span className="text-slate-300">•</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-slate-600">
                    <BadgeCheck className="h-3.5 w-3.5 text-[#2CB5A0]" />
                    {brief.university}
                  </span>
                </div>
                <span className="text-slate-400">Posted {brief.postedAt}</span>
              </div>

              <div>
                <h2 className="font-display text-lg font-bold text-[#0F1D3A] leading-snug">
                  {brief.title}
                </h2>
                <p className="mt-0.5 text-xs text-slate-500">
                  by{" "}
                  <span className="font-semibold text-[#0F1D3A]">
                    {brief.posterName}
                  </span>{" "}
                  • {brief.category}
                </p>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">
                {brief.description}
              </p>

              {brief.skills.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {brief.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-slate-200 px-2.5 py-0.5 text-[11px] font-medium text-slate-600"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
              <div className="flex items-center gap-4">
                <div>
                  <span className="block text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                    Fixed Budget
                  </span>
                  <span className="font-display text-base font-extrabold text-[#0F1D3A]">
                    PKR {brief.budget.toLocaleString()}
                  </span>
                </div>
                <div className="h-7 w-px bg-slate-200" />
                <div>
                  <span className="block text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                    Deadline
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700">
                    <CalendarClock className="h-3.5 w-3.5 text-[#2CB5A0]" />
                    {brief.deadline}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xs text-slate-500">
                  {brief.proposalsCount} proposals
                </span>
                {brief.proposalSubmitted ? (
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F766E]">
                    <CheckCircle2 className="h-4 w-4 text-[#2CB5A0]" />
                    Proposal Sent
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleOpenProposal(brief)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F1D3A] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#192D56] cursor-pointer"
                  >
                    <Send className="h-3.5 w-3.5 text-[#2CB5A0]" />
                    Submit Proposal
                  </button>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Post a Brief Modal */}
      {showPostModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1D3A]/60 p-4 backdrop-blur-xs">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h3 className="font-display text-lg font-extrabold text-[#0F1D3A]">
                  Post a Campus Brief
                </h3>
                <p className="text-xs text-slate-500">
                  Describe your project &amp; PKR budget to receive bids from
                  verified Karachi students.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowPostModal(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 cursor-pointer"
                aria-label="Close Post a Brief modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCreateBrief} className="mt-4 space-y-4">
              <label className="block space-y-1">
                <span className="text-xs font-semibold text-[#0F1D3A]">
                  Brief Title *
                </span>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Need 3 event posters for IBA Finance Gala"
                  className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F1D3A] focus:border-[#2CB5A0] focus:outline-none"
                />
              </label>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-[#0F1D3A]">
                    Your Name / Society *
                  </span>
                  <input
                    type="text"
                    required
                    value={posterName}
                    onChange={(e) => setPosterName(e.target.value)}
                    placeholder="e.g., SZABIST Dramatics"
                    className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F1D3A] focus:border-[#2CB5A0] focus:outline-none"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-[#0F1D3A]">
                    Poster Type
                  </span>
                  <select
                    value={posterType}
                    onChange={(e) =>
                      setPosterType(
                        e.target.value as CampusBrief["posterType"]
                      )
                    }
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-[#0F1D3A] focus:border-[#2CB5A0] focus:outline-none"
                  >
                    <option value="University Society">
                      University Society
                    </option>
                    <option value="Classmate">Classmate</option>
                    <option value="Local Business">Local Business</option>
                  </select>
                </label>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-[#0F1D3A]">
                    Campus / Location
                  </span>
                  <select
                    value={university}
                    onChange={(e) =>
                      setUniversity(
                        e.target.value as University | "Karachi Local"
                      )
                    }
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-[#0F1D3A] focus:border-[#2CB5A0] focus:outline-none"
                  >
                    {PILOT_UNIVERSITIES.map((u) => (
                      <option key={u} value={u}>
                        {u}
                      </option>
                    ))}
                    <option value="Karachi Local">Karachi Local</option>
                  </select>
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-[#0F1D3A]">
                    Category
                  </span>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as Category)}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-[#0F1D3A] focus:border-[#2CB5A0] focus:outline-none"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-[#0F1D3A]">
                    Budget (PKR) *
                  </span>
                  <input
                    type="number"
                    min={500}
                    step={100}
                    required
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    placeholder="e.g., 2500"
                    className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F1D3A] focus:border-[#2CB5A0] focus:outline-none"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-[#0F1D3A]">
                    Deadline
                  </span>
                  <input
                    type="text"
                    value={deadline}
                    onChange={(e) => setDeadline(e.target.value)}
                    placeholder="e.g., Tomorrow 6 PM"
                    className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F1D3A] focus:border-[#2CB5A0] focus:outline-none"
                  />
                </label>
              </div>

              <label className="block space-y-1">
                <span className="text-xs font-semibold text-[#0F1D3A]">
                  Project Details *
                </span>
                <textarea
                  rows={3}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Share deliverables, dimensions, or sample links..."
                  className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F1D3A] focus:border-[#2CB5A0] focus:outline-none"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-semibold text-[#0F1D3A]">
                  Skills Needed (comma-separated)
                </span>
                <input
                  type="text"
                  value={skillsRaw}
                  onChange={(e) => setSkillsRaw(e.target.value)}
                  placeholder="e.g., Canva, Figma, Illustrator"
                  className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F1D3A] focus:border-[#2CB5A0] focus:outline-none"
                />
              </label>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowPostModal(false)}
                  className="rounded-lg border border-slate-200 px-4 py-2.5 text-xs font-bold text-slate-600 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-[#F97316] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#EA580C] cursor-pointer"
                >
                  Publish Campus Brief
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Submit Proposal Modal */}
      {proposalBrief && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1D3A]/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="font-display text-lg font-extrabold text-[#0F1D3A]">
                  Submit Student Proposal
                </h3>
                <p className="text-xs text-slate-500 line-clamp-1">
                  {proposalBrief.title}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setProposalBrief(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleProposalSubmit} className="mt-4 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-[#0F1D3A]">
                    Your Bid (PKR)
                  </span>
                  <input
                    type="number"
                    min={500}
                    step={100}
                    required
                    value={bidAmount}
                    onChange={(e) => setBidAmount(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-bold text-[#0F1D3A] focus:border-[#2CB5A0] focus:outline-none"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-[#0F1D3A]">
                    Delivery (Days)
                  </span>
                  <input
                    type="number"
                    min={1}
                    max={14}
                    required
                    value={deliveryDays}
                    onChange={(e) => setDeliveryDays(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-bold text-[#0F1D3A] focus:border-[#2CB5A0] focus:outline-none"
                  />
                </label>
              </div>

              <label className="block space-y-1">
                <span className="text-xs font-semibold text-[#0F1D3A]">
                  Pitch &amp; Relevant Campus Work *
                </span>
                <textarea
                  rows={4}
                  required
                  value={coverNote}
                  onChange={(e) => setCoverNote(e.target.value)}
                  placeholder="Share why you're a great fit and link a relevant sample..."
                  className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F1D3A] focus:border-[#2CB5A0] focus:outline-none"
                />
              </label>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setProposalBrief(null)}
                  className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-bold text-slate-600 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-[#F97316] px-5 py-2 text-xs font-bold text-white hover:bg-[#EA580C] cursor-pointer"
                >
                  Send Proposal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
