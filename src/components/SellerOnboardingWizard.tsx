"use client";
/* eslint-disable @next/next/no-img-element */

import React, { useState } from "react";
import { motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ImagePlus,
  Link2,
  Plus,
  Rocket,
  Trash2,
  Upload,
  UserCheck,
} from "lucide-react";
import { CATEGORIES, ONBOARDING_UNIVERSITIES } from "@/data/mockData";
import {
  Category,
  Gig,
  PortfolioItem,
  SellerProfile,
  ThumbnailStyle,
  University,
  UserProfile,
} from "@/types/marketplace";

interface SellerOnboardingWizardProps {
  currentUser: UserProfile | null;
  onCancel: () => void;
  onComplete: (profile: SellerProfile, firstGig: Gig) => void;
}

const SUGGESTED_SKILLS = [
  "Figma",
  "Premiere Pro",
  "Canva",
  "React",
  "Next.js",
  "Excel",
  "After Effects",
  "Photoshop",
  "Tailwind CSS",
  "Meta Ads",
  "Financial Modeling",
  "SPSS",
];

const CATEGORY_TO_THUMB: Record<Category, ThumbnailStyle> = {
  "Graphic Design & Flyers": "flyer",
  "Society Video Editing": "reel",
  "Canva Presentations": "canva",
  "UI/UX (Figma)": "figma",
  "Social Media Marketing": "social",
  "Coding & Web": "web",
  "Excel & Data Analytics": "excel",
};

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export function SellerOnboardingWizard({
  currentUser,
  onCancel,
  onComplete,
}: SellerOnboardingWizardProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Step 1: Personal & Campus Profile (uses actual signed-in user ONLY if logged in; otherwise empty!)
  const [fullName, setFullName] = useState(currentUser?.name || "");
  const [avatarUrl, setAvatarUrl] = useState<string | undefined>(
    currentUser?.avatarUrl
  );
  const [university, setUniversity] = useState<University>(
    currentUser?.university || "SZABIST"
  );
  const [majorAndSemester, setMajorAndSemester] = useState(
    currentUser?.major || ""
  );
  const [universityEmail, setUniversityEmail] = useState(
    currentUser?.email || ""
  );
  const [bio, setBio] = useState("");

  // Step 2: Skills & Portfolio
  const [primaryCategory, setPrimaryCategory] = useState<Category>(
    "UI/UX (Figma)"
  );
  const [skills, setSkills] = useState<string[]>([]);
  const [customSkill, setCustomSkill] = useState("");
  const [experienceLevel, setExperienceLevel] =
    useState<SellerProfile["experienceLevel"]>("Intermediate");
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>([]);

  // Draft Portfolio Item fields
  const [portTitle, setPortTitle] = useState("");
  const [portDesc, setPortDesc] = useState("");
  const [portImg, setPortImg] = useState<string | undefined>(undefined);
  const [portLink, setPortLink] = useState("");

  // Step 3: Create Your First Gig
  const [gigTitle, setGigTitle] = useState("");
  const [gigCategory, setGigCategory] = useState<Category>("UI/UX (Figma)");
  const [gigDescription, setGigDescription] = useState("");
  const [gigCoverUrl, setGigCoverUrl] = useState<string | undefined>(undefined);
  const [deliveryDays, setDeliveryDays] = useState("2");
  const [revisions, setRevisions] = useState("2 Revisions");

  // Tiered Pricing (PKR)
  const [basicTitle, setBasicTitle] = useState("Starter Package");
  const [basicPrice, setBasicPrice] = useState("1200");
  const [basicDesc, setBasicDesc] = useState(
    "Core deliverable ready for campus review."
  );

  const [stdTitle, setStdTitle] = useState("Standard Package");
  const [stdPrice, setStdPrice] = useState("2400");
  const [stdDesc, setStdDesc] = useState(
    "Extended formats + editable source files."
  );

  const [premTitle, setPremTitle] = useState("Complete Society / Startup Pack");
  const [premPrice, setPremPrice] = useState("4000");
  const [premDesc, setPremDesc] = useState(
    "Full multi-deliverable suite with priority turnaround."
  );

  const handleAvatarUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const dataUrl = await readFileAsDataUrl(file);
    setAvatarUrl(dataUrl);
  };

  const handlePortfolioImageUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const dataUrl = await readFileAsDataUrl(file);
    setPortImg(dataUrl);
  };

  const handleGigCoverUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const dataUrl = await readFileAsDataUrl(file);
    setGigCoverUrl(dataUrl);
  };

  const toggleSkill = (skill: string) => {
    setSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const handleAddCustomSkill = () => {
    const cleaned = customSkill.trim();
    if (!cleaned) return;
    if (!skills.includes(cleaned)) {
      setSkills((prev) => [...prev, cleaned]);
    }
    setCustomSkill("");
  };

  const handleAddPortfolioItem = () => {
    if (!portTitle.trim()) return;
    const item: PortfolioItem = {
      id: `port-${Date.now()}`,
      title: portTitle.trim(),
      description:
        portDesc.trim() || "Verified student sample created for campus work.",
      imageUrl: portImg,
      externalLink: portLink.trim() || undefined,
    };
    setPortfolio((prev) => [...prev, item]);
    setPortTitle("");
    setPortDesc("");
    setPortImg(undefined);
    setPortLink("");
  };

  const validateStep1 = () => {
    if (!fullName.trim()) {
      setErrorMsg("Please enter your full name.");
      return false;
    }
    if (!majorAndSemester.trim()) {
      setErrorMsg("Please enter your degree/major and semester.");
      return false;
    }
    if (!universityEmail.trim() || !universityEmail.includes("@")) {
      setErrorMsg("Please enter a valid university email address.");
      return false;
    }
    if (!bio.trim()) {
      setErrorMsg("Please write a short professional bio.");
      return false;
    }
    setErrorMsg(null);
    return true;
  };

  const validateStep2 = () => {
    if (skills.length === 0) {
      setErrorMsg("Please select or add at least 1 skill tag.");
      return false;
    }
    setErrorMsg(null);
    setGigCategory(primaryCategory);
    return true;
  };

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!gigTitle.trim() || !gigDescription.trim()) {
      setErrorMsg("Please enter your Gig Title and Detailed Description.");
      return;
    }

    const baseDays = Math.max(1, Number(deliveryDays) || 2);
    const bPrice = Math.max(500, Number(basicPrice) || 1200);
    const sPrice = Math.max(bPrice, Number(stdPrice) || bPrice + 1000);
    const pPrice = Math.max(sPrice, Number(premPrice) || sPrice + 1200);

    const sellerProfile: SellerProfile = {
      fullName: fullName.trim(),
      avatarUrl,
      university,
      majorAndSemester: majorAndSemester.trim(),
      universityEmail: universityEmail.trim(),
      bio: bio.trim(),
      primaryCategory,
      skills,
      experienceLevel,
      portfolio,
      completedAt: new Date().toISOString(),
    };

    const initials =
      fullName
        .trim()
        .split(" ")
        .filter(Boolean)
        .map((p) => p[0])
        .join("")
        .slice(0, 2)
        .toUpperCase() || "CC";

    const normalizedTitle = gigTitle.trim().toLowerCase().startsWith("i will")
      ? gigTitle.trim()
      : `I will ${gigTitle.trim()}`;

    const firstGig: Gig = {
      id: `gig-custom-${Date.now()}`,
      title: normalizedTitle,
      category: gigCategory,
      thumbnailStyle: CATEGORY_TO_THUMB[gigCategory],
      coverImageUrl: gigCoverUrl,
      accentLabel: `${university} Verified Student`,
      galleryLabels:
        portfolio.length > 0
          ? portfolio.slice(0, 3).map((p) => p.title)
          : ["Primary Deliverable", "Revision Round", "Final Handoff"],
      seller: {
        name: fullName.trim(),
        initials,
        avatarColor: "#0F1D3A",
        avatarUrl,
        university,
        major: majorAndSemester.trim(),
        year: experienceLevel,
        bio: bio.trim(),
        completedGigs: 0,
        responseTime: "< 1 hr",
        skills,
        verified: universityEmail.toLowerCase().includes(".edu"),
      },
      portfolio,
      rating: 5.0,
      reviewCount: 1,
      startingPrice: bPrice,
      deliveryDays: baseDays,
      description: gigDescription.trim(),
      deliverables: [
        "Final high-resolution deliverable files",
        "Editable source or template link where applicable",
        "Direct campus support & agreed revisions",
      ],
      tiers: {
        Basic: {
          name: "Basic",
          title: basicTitle.trim() || "Starter Package",
          price: bPrice,
          deliveryDays: baseDays,
          revisions,
          description: basicDesc.trim() || "Core deliverable completed on time.",
          features: [
            `Delivered in ${baseDays} ${baseDays === 1 ? "day" : "days"}`,
            revisions,
            "Campus-friendly support",
          ],
        },
        Standard: {
          name: "Standard",
          title: stdTitle.trim() || "Standard Package",
          price: sPrice,
          deliveryDays: baseDays + 1,
          revisions,
          description:
            stdDesc.trim() || "Expanded deliverables + editable files.",
          features: [
            `Delivered in ${baseDays + 1} days`,
            "Editable source files",
            revisions,
          ],
        },
        Premium: {
          name: "Premium",
          title: premTitle.trim() || "Premium Package",
          price: pPrice,
          deliveryDays: baseDays + 2,
          revisions: "Unlimited",
          description:
            premDesc.trim() || "Full suite with priority turnaround.",
          features: [
            `Delivered in ${baseDays + 2} days`,
            "Full source & multi-format pack",
            "Unlimited revisions",
          ],
        },
      },
      reviews: [
        {
          id: `rev-init-${Date.now()}`,
          reviewerName: "CampusConnect Verification",
          reviewerRole: "New Student Seller",
          universityOrOrg: university,
          rating: 5,
          date: "Just joined",
          comment:
            "Verified student profile onboarded to the Karachi CampusConnect marketplace.",
        },
      ],
      isUserCreated: true,
    };

    onComplete(sellerProfile, firstGig);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 lg:px-8"
    >
      <div className="mb-6 flex items-center justify-between">
        <button
          type="button"
          onClick={onCancel}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#0F1D3A] cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4 text-[#2CB5A0]" />
          Back to Marketplace
        </button>
        <span className="text-xs font-semibold text-slate-500">
          Step {step} of 3
        </span>
      </div>

      {/* Stepper Header */}
      <div className="mb-8 rounded-2xl bg-[#0F1D3A] p-6 text-white">
        <h1 className="font-display text-2xl font-extrabold sm:text-3xl">
          Become a Student Seller on CampusConnect
        </h1>
        <p className="mt-1 text-sm text-slate-300">
          Set up your verified university profile, showcase your portfolio, and
          publish your first gig in PKR.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            { num: 1, label: "Personal & Campus Profile" },
            { num: 2, label: "Skills & Portfolio" },
            { num: 3, label: "Create Your First Gig" },
          ].map((s) => {
            const isCurrent = step === s.num;
            const isDone = step > s.num;
            return (
              <div
                key={s.num}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 border ${
                  isCurrent
                    ? "border-[#2CB5A0] bg-white/10"
                    : isDone
                    ? "border-[#2CB5A0]/40 bg-[#2CB5A0]/15"
                    : "border-white/10 bg-white/5 opacity-70"
                }`}
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${
                    isDone || isCurrent
                      ? "bg-[#2CB5A0] text-[#0F1D3A]"
                      : "bg-white/15 text-white"
                  }`}
                >
                  {isDone ? <Check className="h-4 w-4" /> : s.num}
                </span>
                <span className="text-xs font-bold">{s.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Form Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
        {errorMsg && (
          <div className="mb-5 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-700">
            {errorMsg}
          </div>
        )}

        {/* STEP 1 */}
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-display text-xl font-bold text-[#0F1D3A]">
                Step 1 — Personal &amp; Campus Profile
              </h2>
              <p className="text-xs text-slate-500">
                Buyers trust verified university credentials. Add your details
                and photo.
              </p>
            </div>

            {/* Profile Photo Upload */}
            <div className="flex flex-wrap items-center gap-5 border-b border-slate-100 pb-6">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-dashed border-slate-300 bg-slate-50 text-slate-400">
                {avatarUrl ? (
                  <img
                    src={avatarUrl}
                    alt="Profile preview"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <UserCheck className="h-7 w-7" />
                )}
              </div>
              <div className="space-y-2">
                <span className="block text-xs font-bold text-[#0F1D3A]">
                  Profile Photo (Optional)
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <label className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#0F1D3A] hover:bg-slate-50 cursor-pointer">
                    <Upload className="h-3.5 w-3.5 text-[#2CB5A0]" />
                    Upload Photo
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleAvatarUpload}
                      className="hidden"
                    />
                  </label>
                  {avatarUrl && (
                    <button
                      type="button"
                      onClick={() => setAvatarUrl(undefined)}
                      className="text-xs font-semibold text-rose-600 hover:underline cursor-pointer"
                    >
                      Remove
                    </button>
                  )}
                </div>
                <p className="text-[11px] text-slate-400">
                  PNG or JPG. Stored locally in your browser.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="block space-y-1">
                <span className="text-xs font-semibold text-[#0F1D3A]">
                  Full Name *
                </span>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Sara Merchant"
                  className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm text-[#0F1D3A] focus:border-[#2CB5A0] focus:outline-none"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-semibold text-[#0F1D3A]">
                  University *
                </span>
                <select
                  value={university}
                  onChange={(e) =>
                    setUniversity(e.target.value as University)
                  }
                  className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F1D3A] focus:border-[#2CB5A0] focus:outline-none"
                >
                  {ONBOARDING_UNIVERSITIES.map((u) => (
                    <option key={u} value={u}>
                      {u}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-semibold text-[#0F1D3A]">
                  Degree / Major &amp; Semester *
                </span>
                <input
                  type="text"
                  value={majorAndSemester}
                  onChange={(e) => setMajorAndSemester(e.target.value)}
                  placeholder="e.g. BS Computer Science • 6th Semester"
                  className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm text-[#0F1D3A] focus:border-[#2CB5A0] focus:outline-none"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-semibold text-[#0F1D3A]">
                  University Email (.edu.pk) *
                </span>
                <input
                  type="email"
                  value={universityEmail}
                  onChange={(e) => setUniversityEmail(e.target.value)}
                  placeholder="your.name@szabist.pk or .edu.pk"
                  className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm text-[#0F1D3A] focus:border-[#2CB5A0] focus:outline-none"
                />
              </label>
            </div>

            <label className="block space-y-1">
              <span className="text-xs font-semibold text-[#0F1D3A]">
                Professional Bio *
              </span>
              <textarea
                rows={3}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Tell classmates, societies, and local startups about your tools, campus society work, and strengths..."
                className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm text-[#0F1D3A] focus:border-[#2CB5A0] focus:outline-none"
              />
            </label>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => {
                  if (validateStep1()) setStep(2);
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0F1D3A] px-6 py-3 text-sm font-bold text-white hover:bg-[#192D56] cursor-pointer"
              >
                Continue to Skills &amp; Portfolio
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-display text-xl font-bold text-[#0F1D3A]">
                Step 2 — Skills &amp; Portfolio Builder
              </h2>
              <p className="text-xs text-slate-500">
                Select your skills and showcase past projects, class decks, or
                society visuals.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="block space-y-1">
                <span className="text-xs font-semibold text-[#0F1D3A]">
                  Primary Category
                </span>
                <select
                  value={primaryCategory}
                  onChange={(e) =>
                    setPrimaryCategory(e.target.value as Category)
                  }
                  className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F1D3A] focus:border-[#2CB5A0] focus:outline-none"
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
                  Experience Level
                </span>
                <select
                  value={experienceLevel}
                  onChange={(e) =>
                    setExperienceLevel(
                      e.target.value as SellerProfile["experienceLevel"]
                    )
                  }
                  className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F1D3A] focus:border-[#2CB5A0] focus:outline-none"
                >
                  <option value="Beginner">Beginner (First-time seller)</option>
                  <option value="Intermediate">
                    Intermediate (Campus projects / 1+ yr)
                  </option>
                  <option value="Advanced">
                    Advanced (Society Lead / Internships)
                  </option>
                </select>
              </label>
            </div>

            {/* Skill Tags */}
            <div className="space-y-2.5">
              <span className="block text-xs font-semibold text-[#0F1D3A]">
                Select or Add Skill Tags * ({skills.length} selected)
              </span>
              <div className="flex flex-wrap gap-2">
                {SUGGESTED_SKILLS.map((skill) => {
                  const selected = skills.includes(skill);
                  return (
                    <button
                      key={skill}
                      type="button"
                      onClick={() => toggleSkill(skill)}
                      className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                        selected
                          ? "border-[#2CB5A0] bg-[#0F1D3A] text-white"
                          : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                      }`}
                    >
                      {selected ? "✓ " : "+ "}
                      {skill}
                    </button>
                  );
                })}
              </div>

              <div className="flex gap-2 pt-1 max-w-sm">
                <input
                  type="text"
                  value={customSkill}
                  onChange={(e) => setCustomSkill(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleAddCustomSkill();
                    }
                  }}
                  placeholder="Add custom skill (e.g., Power BI)"
                  className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-xs text-[#0F1D3A] focus:border-[#2CB5A0] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleAddCustomSkill}
                  className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-[#0F1D3A] hover:bg-slate-50 cursor-pointer"
                >
                  Add
                </button>
              </div>
            </div>

            {/* Interactive Portfolio Builder */}
            <div className="rounded-xl border border-slate-200 p-5 space-y-4">
              <div>
                <h3 className="font-display text-base font-bold text-[#0F1D3A]">
                  Portfolio Samples (Recommended)
                </h3>
                <p className="text-xs text-slate-500">
                  Add 1 or more past projects with an image upload or Behance /
                  GitHub / Drive link.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  value={portTitle}
                  onChange={(e) => setPortTitle(e.target.value)}
                  placeholder="Project title (e.g., ZAB-E-FEST Teaser)"
                  className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-[#0F1D3A] focus:border-[#2CB5A0] focus:outline-none"
                />
                <div className="relative flex items-center">
                  <Link2 className="absolute left-3 h-4 w-4 text-slate-400" />
                  <input
                    type="url"
                    value={portLink}
                    onChange={(e) => setPortLink(e.target.value)}
                    placeholder="Behance / GitHub / Drive URL (optional)"
                    className="w-full rounded-lg border border-slate-200 pl-9 pr-3 py-2 text-sm text-[#0F1D3A] focus:border-[#2CB5A0] focus:outline-none"
                  />
                </div>
              </div>

              <input
                type="text"
                value={portDesc}
                onChange={(e) => setPortDesc(e.target.value)}
                placeholder="Short description of what you built & tools used..."
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-[#0F1D3A] focus:border-[#2CB5A0] focus:outline-none"
              />

              <div className="flex flex-wrap items-center justify-between gap-3">
                <label className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-[#0F1D3A] hover:bg-slate-50 cursor-pointer">
                  <ImagePlus className="h-4 w-4 text-[#2CB5A0]" />
                  {portImg ? "Change Work Sample Image" : "Upload Work Sample"}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePortfolioImageUpload}
                    className="hidden"
                  />
                </label>

                <button
                  type="button"
                  onClick={handleAddPortfolioItem}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#2CB5A0] px-4 py-2 text-xs font-bold text-[#0F1D3A] hover:bg-[#239c89] cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                  Add to Portfolio
                </button>
              </div>

              {portImg && (
                <div className="relative aspect-video w-48 overflow-hidden rounded-lg border border-slate-200">
                  <img
                    src={portImg}
                    alt="Portfolio draft preview"
                    className="h-full w-full object-cover"
                  />
                </div>
              )}

              {portfolio.length > 0 && (
                <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
                  {portfolio.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-start justify-between gap-3 rounded-lg border border-slate-200 p-3"
                    >
                      <div className="flex gap-3 min-w-0">
                        {item.imageUrl && (
                          <img
                            src={item.imageUrl}
                            alt={item.title}
                            className="h-12 w-16 shrink-0 rounded object-cover"
                          />
                        )}
                        <div className="min-w-0">
                          <p className="truncate text-xs font-bold text-[#0F1D3A]">
                            {item.title}
                          </p>
                          <p className="line-clamp-2 text-[11px] text-slate-500">
                            {item.description}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setPortfolio((prev) =>
                            prev.filter((p) => p.id !== item.id)
                          )
                        }
                        className="text-slate-400 hover:text-rose-600 cursor-pointer"
                        aria-label="Remove portfolio item"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex justify-between pt-2">
              <button
                type="button"
                onClick={() => {
                  setErrorMsg(null);
                  setStep(1);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-5 py-2.5 text-xs font-bold text-slate-600 cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </button>
              <button
                type="button"
                onClick={() => {
                  if (validateStep2()) setStep(3);
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0F1D3A] px-6 py-3 text-sm font-bold text-white hover:bg-[#192D56] cursor-pointer"
              >
                Continue to Create Gig
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <form onSubmit={handlePublish} className="space-y-6">
            <div>
              <h2 className="font-display text-xl font-bold text-[#0F1D3A]">
                Step 3 — Create Your First Gig
              </h2>
              <p className="text-xs text-slate-500">
                Set up your gig details, 16:9 cover image, and PKR packages.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <label className="sm:col-span-2 block space-y-1">
                <span className="text-xs font-semibold text-[#0F1D3A]">
                  Gig Title *
                </span>
                <input
                  type="text"
                  required
                  value={gigTitle}
                  onChange={(e) => setGigTitle(e.target.value)}
                  placeholder="I will design a sleek Figma prototype for your student app"
                  className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm text-[#0F1D3A] focus:border-[#2CB5A0] focus:outline-none"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-semibold text-[#0F1D3A]">
                  Category
                </span>
                <select
                  value={gigCategory}
                  onChange={(e) => setGigCategory(e.target.value as Category)}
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

            <label className="block space-y-1">
              <span className="text-xs font-semibold text-[#0F1D3A]">
                Detailed Description *
              </span>
              <textarea
                rows={3}
                required
                value={gigDescription}
                onChange={(e) => setGigDescription(e.target.value)}
                placeholder="Explain your process, what buyers need to send you, and what final files they receive..."
                className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm text-[#0F1D3A] focus:border-[#2CB5A0] focus:outline-none"
              />
            </label>

            {/* Gig Cover Thumbnail Upload + Delivery & Revisions */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 items-start">
              <div className="space-y-2">
                <span className="block text-xs font-semibold text-[#0F1D3A]">
                  Gig Cover Thumbnail (16:9 Recommended)
                </span>
                <label className="flex aspect-video w-full flex-col items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 text-slate-500 hover:border-[#2CB5A0] cursor-pointer">
                  {gigCoverUrl ? (
                    <img
                      src={gigCoverUrl}
                      alt="Gig cover preview"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <span className="flex flex-col items-center gap-1.5 px-4 text-center">
                      <ImagePlus className="h-6 w-6 text-[#2CB5A0]" />
                      <span className="text-xs font-semibold text-[#0F1D3A]">
                        Click to upload gig cover image
                      </span>
                      <span className="text-[11px] text-slate-400">
                        Or leave empty for an auto-styled category mockup
                      </span>
                    </span>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleGigCoverUpload}
                    className="hidden"
                  />
                </label>
              </div>

              <div className="space-y-4">
                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-[#0F1D3A]">
                    Base Delivery Time
                  </span>
                  <select
                    value={deliveryDays}
                    onChange={(e) => setDeliveryDays(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F1D3A] focus:border-[#2CB5A0] focus:outline-none"
                  >
                    <option value="1">24 Hours (1 Day)</option>
                    <option value="2">2 Days</option>
                    <option value="3">3 Days</option>
                    <option value="5">5 Days</option>
                  </select>
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-[#0F1D3A]">
                    Revisions Included
                  </span>
                  <select
                    value={revisions}
                    onChange={(e) => setRevisions(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F1D3A] focus:border-[#2CB5A0] focus:outline-none"
                  >
                    <option value="1 Revision">1 Revision</option>
                    <option value="2 Revisions">2 Revisions</option>
                    <option value="4 Revisions">4 Revisions</option>
                    <option value="Unlimited">Unlimited Revisions</option>
                  </select>
                </label>
              </div>
            </div>

            {/* Tiered Pricing in PKR */}
            <div className="space-y-3 border-t border-slate-100 pt-5">
              <h3 className="font-display text-sm font-bold text-[#0F1D3A]">
                Tiered Pricing Packages (PKR)
              </h3>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {/* Basic */}
                <div className="rounded-xl border border-slate-200 p-4 space-y-2.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#2CB5A0]">
                    Basic
                  </span>
                  <input
                    type="text"
                    value={basicTitle}
                    onChange={(e) => setBasicTitle(e.target.value)}
                    placeholder="Package name"
                    className="w-full rounded border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-[#0F1D3A]"
                  />
                  <input
                    type="number"
                    min={500}
                    step={100}
                    value={basicPrice}
                    onChange={(e) => setBasicPrice(e.target.value)}
                    placeholder="Price (PKR)"
                    className="w-full rounded border border-slate-200 px-2.5 py-1.5 text-sm font-extrabold text-[#0F1D3A]"
                  />
                  <textarea
                    rows={2}
                    value={basicDesc}
                    onChange={(e) => setBasicDesc(e.target.value)}
                    className="w-full rounded border border-slate-200 px-2.5 py-1.5 text-xs text-slate-600"
                  />
                </div>

                {/* Standard */}
                <div className="rounded-xl border border-slate-200 p-4 space-y-2.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F1D3A]">
                    Standard
                  </span>
                  <input
                    type="text"
                    value={stdTitle}
                    onChange={(e) => setStdTitle(e.target.value)}
                    placeholder="Package name"
                    className="w-full rounded border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-[#0F1D3A]"
                  />
                  <input
                    type="number"
                    min={500}
                    step={100}
                    value={stdPrice}
                    onChange={(e) => setStdPrice(e.target.value)}
                    placeholder="Price (PKR)"
                    className="w-full rounded border border-slate-200 px-2.5 py-1.5 text-sm font-extrabold text-[#0F1D3A]"
                  />
                  <textarea
                    rows={2}
                    value={stdDesc}
                    onChange={(e) => setStdDesc(e.target.value)}
                    className="w-full rounded border border-slate-200 px-2.5 py-1.5 text-xs text-slate-600"
                  />
                </div>

                {/* Premium */}
                <div className="rounded-xl border border-slate-200 p-4 space-y-2.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#F97316]">
                    Premium
                  </span>
                  <input
                    type="text"
                    value={premTitle}
                    onChange={(e) => setPremTitle(e.target.value)}
                    placeholder="Package name"
                    className="w-full rounded border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-[#0F1D3A]"
                  />
                  <input
                    type="number"
                    min={500}
                    step={100}
                    value={premPrice}
                    onChange={(e) => setPremPrice(e.target.value)}
                    placeholder="Price (PKR)"
                    className="w-full rounded border border-slate-200 px-2.5 py-1.5 text-sm font-extrabold text-[#0F1D3A]"
                  />
                  <textarea
                    rows={2}
                    value={premDesc}
                    onChange={(e) => setPremDesc(e.target.value)}
                    className="w-full rounded border border-slate-200 px-2.5 py-1.5 text-xs text-slate-600"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-between pt-2">
              <button
                type="button"
                onClick={() => {
                  setErrorMsg(null);
                  setStep(2);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-5 py-2.5 text-xs font-bold text-slate-600 cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-[#F97316] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#EA580C] cursor-pointer"
              >
                <Rocket className="h-4 w-4" />
                Complete Onboarding &amp; Publish Gig
              </button>
            </div>
          </form>
        )}
      </div>
    </motion.div>
  );
}
