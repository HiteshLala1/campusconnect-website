"use client";

import React, { useState } from "react";
import {
  BadgeCheck,
  CheckCircle2,
  CreditCard,
  Lock,
  MessageSquare,
  ShieldCheck,
  Smartphone,
  User,
  X,
} from "lucide-react";
import { ONBOARDING_UNIVERSITIES } from "@/data/mockData";
import { Gig, PricingTier, University, UserProfile } from "@/types/marketplace";
import { Avatar } from "./Avatar";

/* -------------------- 1. Order Checkout Modal -------------------- */
interface OrderCheckoutModalProps {
  gig: Gig;
  tier: PricingTier;
  onClose: () => void;
  onConfirmOrder: (paymentMethod: string, requirements: string) => void;
}

export function OrderCheckoutModal({
  gig,
  tier,
  onClose,
  onConfirmOrder,
}: OrderCheckoutModalProps) {
  const [requirements, setRequirements] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("SadaPay / NayaPay");
  const [confirmedOrderId, setConfirmedOrderId] = useState<string | null>(null);

  const platformFee = Math.round(tier.price * 0.05);
  const totalPKR = tier.price + platformFee;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const orderId = `CC-KHI-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedOrderId(orderId);
    onConfirmOrder(paymentMethod, requirements);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1D3A]/65 p-4 backdrop-blur-xs">
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <h3 className="font-display text-lg font-extrabold text-[#0F1D3A]">
              {confirmedOrderId
                ? "Order Confirmed & Protected!"
                : "Confirm CampusConnect Order"}
            </h3>
            <p className="text-xs text-slate-500">
              {gig.seller.name} ({gig.seller.university}) • {tier.name} Tier
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 cursor-pointer"
            aria-label="Close checkout modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {confirmedOrderId ? (
          <div className="mt-5 space-y-5 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#ECFDF5] text-[#2CB5A0]">
              <CheckCircle2 className="h-8 w-8" />
            </div>

            <div>
              <span className="rounded-md border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-xs font-bold text-[#0F1D3A]">
                Receipt #{confirmedOrderId}
              </span>
              <h4 className="mt-3 font-display text-xl font-extrabold text-[#0F1D3A]">
                Escrow Held: PKR {totalPKR.toLocaleString()}
              </h4>
              <p className="mt-1 text-sm text-slate-600">
                {gig.seller.name} has received your brief and will deliver{" "}
                <span className="font-semibold text-[#0F1D3A]">
                  {tier.title}
                </span>{" "}
                within{" "}
                <span className="font-semibold">
                  {tier.deliveryDays} {tier.deliveryDays === 1 ? "day" : "days"}
                </span>
                .
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 p-4 text-left text-xs text-slate-600 space-y-1.5">
              <div className="flex justify-between">
                <span>Payment Method</span>
                <span className="font-bold text-[#0F1D3A]">{paymentMethod}</span>
              </div>
              <div className="flex justify-between">
                <span>Escrow Status</span>
                <span className="font-bold text-[#0F766E]">
                  Held Safely Until Approval
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-full rounded-lg bg-[#0F1D3A] py-3 text-sm font-bold text-white hover:bg-[#192D56] cursor-pointer"
            >
              Done &amp; Return to Marketplace
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <div className="rounded-xl border border-slate-200 p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#0F1D3A]">
                  {tier.title} ({tier.name})
                </span>
                <span className="text-sm font-extrabold text-[#0F1D3A]">
                  PKR {tier.price.toLocaleString()}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>CampusConnect Escrow &amp; Verification Fee (5%)</span>
                <span>PKR {platformFee.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between border-t border-slate-100 pt-2 text-sm font-extrabold text-[#0F1D3A]">
                <span>Total Due</span>
                <span className="text-[#F97316]">
                  PKR {totalPKR.toLocaleString()}
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <span className="block text-xs font-semibold text-[#0F1D3A]">
                Select Payment Method (PKR)
              </span>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {[
                  { label: "SadaPay / NayaPay", icon: Smartphone },
                  { label: "JazzCash / Easypaisa", icon: Smartphone },
                  { label: "Debit / Campus Card", icon: CreditCard },
                ].map(({ label, icon: Icon }) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setPaymentMethod(label)}
                    className={`flex items-center justify-center gap-1.5 rounded-lg border px-2.5 py-2.5 text-xs font-bold transition cursor-pointer ${
                      paymentMethod === label
                        ? "border-[#2CB5A0] bg-[#F0FDFA] text-[#0F766E]"
                        : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{label}</span>
                  </button>
                ))}
              </div>
            </div>

            <label className="block space-y-1">
              <span className="text-xs font-semibold text-[#0F1D3A]">
                Project Brief &amp; Assets Link (Optional)
              </span>
              <textarea
                rows={3}
                value={requirements}
                onChange={(e) => setRequirements(e.target.value)}
                placeholder="Share your society name, Google Drive link for clips/brand kit, or deadline notes..."
                className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F1D3A] focus:border-[#2CB5A0] focus:outline-none"
              />
            </label>

            <div className="flex items-center gap-2 text-[11px] text-slate-500">
              <Lock className="h-3.5 w-3.5 text-[#2CB5A0]" />
              <span>
                Student receives funds only after you review and approve the
                final delivery.
              </span>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-slate-200 px-4 py-2.5 text-xs font-bold text-slate-600 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#F97316] px-6 py-2.5 text-xs font-bold text-white hover:bg-[#EA580C] cursor-pointer"
              >
                <ShieldCheck className="h-4 w-4" />
                Place Order (PKR {totalPKR.toLocaleString()})
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

/* -------------------- 2. Empty Auth Modal + Continue as Guest -------------------- */
interface AuthModalProps {
  initialMode: "signin" | "join";
  onClose: () => void;
  onSuccess: (user: UserProfile) => void;
  onContinueAsGuest: () => void;
}

export function AuthModal({
  initialMode,
  onClose,
  onSuccess,
  onContinueAsGuest,
}: AuthModalProps) {
  const [mode, setMode] = useState<"signin" | "join">(initialMode);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [university, setUniversity] = useState<University>("IBA");
  const [major, setMajor] = useState("");
  const [role, setRole] = useState<UserProfile["role"]>("Buyer");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    const fallbackNameFromEmail = trimmedEmail
      ? trimmedEmail.split("@")[0].replace(/[._-]/g, " ")
      : "Campus Member";
    const resolvedName =
      mode === "join" ? name.trim() : name.trim() || fallbackNameFromEmail;

    onSuccess({
      name: resolvedName,
      email: trimmedEmail,
      university,
      major: major.trim() || undefined,
      role,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1D3A]/65 p-4 backdrop-blur-xs">
      <div className="max-h-[92vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2">
            <BadgeCheck className="h-5 w-5 text-[#2CB5A0]" />
            <h3 className="font-display text-lg font-extrabold text-[#0F1D3A]">
              {mode === "join"
                ? "Create Your Account"
                : "Sign In to CampusConnect"}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 cursor-pointer"
            aria-label="Close authentication modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Mode Switcher */}
        <div className="mt-4 grid grid-cols-2 border-b border-slate-200">
          <button
            type="button"
            onClick={() => setMode("join")}
            className={`py-2.5 text-xs font-bold transition cursor-pointer ${
              mode === "join"
                ? "border-b-2 border-[#2CB5A0] text-[#0F1D3A]"
                : "text-slate-500 hover:text-[#0F1D3A]"
            }`}
          >
            Join / Sign Up
          </button>
          <button
            type="button"
            onClick={() => setMode("signin")}
            className={`py-2.5 text-xs font-bold transition cursor-pointer ${
              mode === "signin"
                ? "border-b-2 border-[#2CB5A0] text-[#0F1D3A]"
                : "text-slate-500 hover:text-[#0F1D3A]"
            }`}
          >
            Sign In
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
          <label className="block space-y-1">
            <span className="text-xs font-semibold text-[#0F1D3A]">
              Full Name {mode === "join" ? "*" : "(Optional for Sign In)"}
            </span>
            <input
              type="text"
              required={mode === "join"}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Ayesha Khan"
              className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F1D3A] placeholder:text-slate-400 focus:border-[#2CB5A0] focus:outline-none"
            />
          </label>

          <label className="block space-y-1">
            <span className="text-xs font-semibold text-[#0F1D3A]">
              Email Address *
            </span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@university.edu.pk"
              className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F1D3A] placeholder:text-slate-400 focus:border-[#2CB5A0] focus:outline-none"
            />
          </label>

          <label className="block space-y-1">
            <span className="text-xs font-semibold text-[#0F1D3A]">
              Password *
            </span>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F1D3A] placeholder:text-slate-400 focus:border-[#2CB5A0] focus:outline-none"
            />
          </label>

          <div className="grid grid-cols-2 gap-3">
            <label className="block space-y-1">
              <span className="text-xs font-semibold text-[#0F1D3A]">
                Role
              </span>
              <select
                value={role}
                onChange={(e) =>
                  setRole(e.target.value as UserProfile["role"])
                }
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-[#0F1D3A] focus:border-[#2CB5A0] focus:outline-none"
              >
                <option value="Buyer">Buyer / Society</option>
                <option value="Student Seller">Student Seller</option>
              </select>
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-semibold text-[#0F1D3A]">
                University
              </span>
              <select
                value={university}
                onChange={(e) => setUniversity(e.target.value as University)}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-[#0F1D3A] focus:border-[#2CB5A0] focus:outline-none"
              >
                {ONBOARDING_UNIVERSITIES.map((u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {mode === "join" && (
            <label className="block space-y-1">
              <span className="text-xs font-semibold text-[#0F1D3A]">
                Major / Society (Optional)
              </span>
              <input
                type="text"
                value={major}
                onChange={(e) => setMajor(e.target.value)}
                placeholder="e.g. BS CS • 5th Semester"
                className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F1D3A] placeholder:text-slate-400 focus:border-[#2CB5A0] focus:outline-none"
              />
            </label>
          )}

          <button
            type="submit"
            className="w-full rounded-lg bg-[#F97316] py-3 text-sm font-bold text-white transition hover:bg-[#EA580C] cursor-pointer"
          >
            {mode === "join" ? "Create Account" : "Sign In"}
          </button>
        </form>

        <div className="mt-4 border-t border-slate-100 pt-4 text-center">
          <button
            type="button"
            onClick={() => {
              onContinueAsGuest();
              onClose();
            }}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 py-2.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-[#0F1D3A] cursor-pointer"
          >
            <User className="h-3.5 w-3.5 text-[#2CB5A0]" />
            Continue as Guest (Browse freely without signing in)
          </button>
        </div>
      </div>
    </div>
  );
}

/* -------------------- 3. Contact Seller Modal -------------------- */
interface ContactSellerModalProps {
  gig: Gig;
  onClose: () => void;
  onSend: (msg: string) => void;
}

export function ContactSellerModal({
  gig,
  onClose,
  onSend,
}: ContactSellerModalProps) {
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    onSend(message.trim());
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1D3A]/60 p-4 backdrop-blur-xs">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2.5">
            <Avatar
              src={gig.seller.avatarUrl}
              name={gig.seller.name}
              initials={gig.seller.initials}
              bgColor={gig.seller.avatarColor}
              size="sm"
            />
            <div>
              <h3 className="font-display text-base font-extrabold text-[#0F1D3A]">
                Message {gig.seller.name}
              </h3>
              <p className="text-[11px] font-semibold text-[#0F766E]">
                {gig.seller.university} • Usually replies in{" "}
                {gig.seller.responseTime}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <textarea
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={`Hi ${gig.seller.name.split(" ")[0]}, we're hosting an event at campus and wanted to check your availability...`}
            className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F1D3A] focus:border-[#2CB5A0] focus:outline-none"
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-bold text-slate-600 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F1D3A] px-5 py-2 text-xs font-bold text-white hover:bg-[#192D56] cursor-pointer"
            >
              <MessageSquare className="h-3.5 w-3.5 text-[#2CB5A0]" />
              Send Message
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
