"use client";
/* eslint-disable @next/next/no-img-element */

import React, { useState } from "react";
import {
  BarChart3,
  Code2,
  FileSpreadsheet,
  Film,
  Layers,
  Layout,
  Megaphone,
  Palette,
  Play,
  Presentation,
} from "lucide-react";
import { ThumbnailStyle } from "@/types/marketplace";

interface GigThumbnailProps {
  styleType: ThumbnailStyle;
  coverImageUrl?: string;
  accentLabel: string;
  title?: string;
}

export function GigThumbnail({
  styleType,
  coverImageUrl,
  accentLabel,
  title,
}: GigThumbnailProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (coverImageUrl && !imgFailed) {
    return (
      <div className="relative aspect-video w-full overflow-hidden bg-slate-100">
        <img
          src={coverImageUrl}
          alt={title || accentLabel}
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#0F1D3A]/65 via-[#0F1D3A]/20 to-transparent" />
        <span className="absolute bottom-2.5 left-3 rounded-md bg-white/90 px-2 py-0.5 text-[10px] font-semibold text-[#0F1D3A] backdrop-blur-xs shadow-2xs">
          {accentLabel}
        </span>
      </div>
    );
  }

  /* Fallback crisp 16:9 vector/CSS mockup if offline or no photo */
  return (
    <div className="relative aspect-video w-full overflow-hidden">
      {renderFallbackMockup(styleType, accentLabel)}
    </div>
  );
}

function renderFallbackMockup(styleType: ThumbnailStyle, accentLabel: string) {
  switch (styleType) {
    case "reel":
      return (
        <div className="flex h-full w-full items-center justify-between bg-gradient-to-br from-[#0F1D3A] via-[#162C54] to-[#0F3D4C] p-4">
          <div className="flex h-full max-w-[62%] flex-col justify-between">
            <span className="inline-flex w-fit items-center gap-1 text-[10px] font-semibold text-[#6EE7D5]">
              <Film className="h-3.5 w-3.5" /> 9:16 REELS
            </span>
            <div>
              <p className="font-display text-sm font-bold text-white leading-snug">
                Society Fest Hype Edit
              </p>
              <p className="mt-0.5 text-[11px] text-slate-300">{accentLabel}</p>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-1.5 w-8 rounded-full bg-[#F97316]" />
              <span className="h-1.5 w-4 rounded-full bg-[#2CB5A0]" />
            </div>
          </div>
          <div className="flex h-32 w-18 items-center justify-center rounded-xl border-2 border-white/25 bg-[#091224] shadow-md rotate-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F97316] text-white">
              <Play className="h-3.5 w-3.5 fill-current ml-0.5" />
            </div>
          </div>
        </div>
      );

    case "flyer":
      return (
        <div className="flex h-full w-full items-center justify-between bg-gradient-to-br from-[#F0FDFA] via-white to-[#FFF7ED] p-4 border-b border-slate-100">
          <div className="flex h-full max-w-[58%] flex-col justify-between">
            <span className="inline-flex w-fit items-center gap-1 text-[10px] font-bold text-[#0F1D3A]">
              <Palette className="h-3.5 w-3.5 text-[#2CB5A0]" /> PRINT + IG
            </span>
            <div>
              <p className="font-display text-sm font-bold text-[#0F1D3A]">
                Campus Event Visuals
              </p>
              <p className="mt-0.5 text-[11px] text-slate-500">{accentLabel}</p>
            </div>
            <div className="flex gap-1.5">
              <span className="h-3 w-3 rounded-full bg-[#0F1D3A]" />
              <span className="h-3 w-3 rounded-full bg-[#2CB5A0]" />
              <span className="h-3 w-3 rounded-full bg-[#F97316]" />
            </div>
          </div>
          <div className="flex h-28 w-20 flex-col justify-between rounded-lg bg-[#0F1D3A] p-2.5 shadow -rotate-3 text-white">
            <span className="text-[8px] font-bold text-[#2CB5A0]">
              SUMMIT &apos;26
            </span>
            <div className="space-y-1">
              <div className="h-2 w-12 rounded bg-white/85" />
              <div className="h-1.5 w-8 rounded bg-[#2CB5A0]" />
            </div>
            <div className="rounded bg-[#F97316] py-0.5 text-center text-[7px] font-bold">
              REGISTER
            </div>
          </div>
        </div>
      );

    case "figma":
      return (
        <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#EEF2FF] via-[#F8FAFC] to-[#ECFEFF] p-4 border-b border-slate-100">
          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#0F1D3A]">
            <Layout className="h-3.5 w-3.5 text-[#2CB5A0]" /> FIGMA PROTOTYPE
          </span>
          <div className="grid grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="rounded-lg bg-white p-2 shadow-2xs ring-1 ring-slate-200 space-y-1.5"
              >
                <div
                  className={`h-6 rounded ${
                    i === 1
                      ? "bg-[#0F1D3A]"
                      : i === 2
                      ? "bg-[#2CB5A0]/30"
                      : "bg-[#F97316]/25"
                  }`}
                />
                <div className="h-1.5 w-full rounded bg-slate-200" />
              </div>
            ))}
          </div>
          <p className="text-[11px] font-medium text-slate-600">{accentLabel}</p>
        </div>
      );

    case "canva":
      return (
        <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#0F1D3A] to-[#1D3557] p-4">
          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#FCD34D]">
            <Presentation className="h-3.5 w-3.5" /> CANVA PITCH DECK
          </span>
          <div className="flex items-center justify-between rounded-xl bg-white p-3 shadow">
            <div className="space-y-1.5">
              <div className="h-2 w-12 rounded bg-[#2CB5A0]" />
              <div className="h-2.5 w-28 rounded bg-[#0F1D3A]" />
            </div>
            <div className="flex items-end gap-1 h-10">
              <div className="w-2.5 h-4 rounded-t bg-slate-200" />
              <div className="w-2.5 h-7 rounded-t bg-[#2CB5A0]" />
              <div className="w-2.5 h-10 rounded-t bg-[#F97316]" />
            </div>
          </div>
          <p className="text-[11px] text-slate-200">{accentLabel}</p>
        </div>
      );

    case "excel":
    case "analytics":
      return (
        <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#ECFDF5] via-white to-[#F0F9FF] p-4 border-b border-slate-100">
          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#0F1D3A]">
            <FileSpreadsheet className="h-3.5 w-3.5 text-[#2CB5A0]" />{" "}
            {styleType === "excel" ? "EXCEL MODEL" : "DATA ANALYTICS"}
          </span>
          <div className="rounded-lg bg-white p-2.5 ring-1 ring-slate-200 space-y-2">
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded bg-slate-50 py-1">
                <div className="text-[9px] text-slate-500">Margin</div>
                <div className="text-xs font-bold text-[#0F1D3A]">+28.4%</div>
              </div>
              <div className="rounded bg-slate-50 py-1">
                <div className="text-[9px] text-slate-500">NPV</div>
                <div className="text-xs font-bold text-[#2CB5A0]">1.42M</div>
              </div>
              <div className="rounded bg-slate-50 py-1">
                <div className="text-[9px] text-slate-500">Fit</div>
                <div className="text-xs font-bold text-[#F97316]">0.94</div>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <BarChart3 className="h-4 w-4 text-[#2CB5A0]" />
              <div className="h-2 flex-1 rounded-full bg-slate-100 overflow-hidden">
                <div className="h-full w-3/4 rounded-full bg-[#2CB5A0]" />
              </div>
            </div>
          </div>
          <p className="text-[11px] font-medium text-slate-600">{accentLabel}</p>
        </div>
      );

    case "web":
      return (
        <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#0F1D3A] via-[#132A4A] to-[#0D4C4A] p-4">
          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#6EE7D5]">
            <Code2 className="h-3.5 w-3.5" /> NEXT.JS + TAILWIND
          </span>
          <div className="rounded-lg bg-[#091224] p-2.5 font-mono text-[10px] text-slate-300 ring-1 ring-white/10">
            <div>
              <span className="text-[#2CB5A0]">export default</span>{" "}
              <span className="text-[#F59E0B]">function</span> App()
            </div>
            <div className="text-slate-400 pl-2">
              return &lt;Hero responsive /&gt;
            </div>
          </div>
          <p className="text-[11px] text-slate-200">{accentLabel}</p>
        </div>
      );

    case "social":
      return (
        <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#FFF7ED] via-white to-[#F0FDFA] p-4 border-b border-slate-100">
          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#EA580C]">
            <Megaphone className="h-3.5 w-3.5" /> SOCIAL MEDIA GROWTH
          </span>
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg bg-white p-2 ring-1 ring-slate-200">
              <div className="text-[9px] font-semibold text-slate-500">
                14-Day Plan
              </div>
              <div className="mt-1 grid grid-cols-4 gap-1">
                {Array.from({ length: 8 }).map((_, i) => (
                  <span
                    key={i}
                    className={`h-2.5 rounded-xs ${
                      i % 2 === 0 ? "bg-[#2CB5A0]" : "bg-[#F97316]/60"
                    }`}
                  />
                ))}
              </div>
            </div>
            <div className="rounded-lg bg-[#0F1D3A] p-2 text-white flex flex-col justify-center">
              <span className="text-[9px] text-[#2CB5A0] font-bold">
                +3.2x REACH
              </span>
              <span className="text-[11px] font-bold">Reel Hooks</span>
            </div>
          </div>
          <p className="text-[11px] font-medium text-slate-600">{accentLabel}</p>
        </div>
      );

    case "brand":
    case "pitch":
    default:
      return (
        <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#F8FAFC] via-[#EEF6F5] to-[#FFF7ED] p-4 border-b border-slate-100">
          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#0F1D3A]">
            <Layers className="h-3.5 w-3.5 text-[#2CB5A0]" />{" "}
            {styleType === "brand" ? "BRAND IDENTITY" : "MOTION GRAPHICS"}
          </span>
          <div className="flex items-center justify-center">
            <div className="flex items-center gap-3 rounded-xl bg-white px-4 py-2.5 shadow-xs ring-1 ring-slate-200">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0F1D3A] font-display text-xs font-extrabold text-[#2CB5A0]">
                CC
              </div>
              <div className="space-y-1">
                <div className="h-2 w-16 rounded bg-[#0F1D3A]" />
                <div className="h-1.5 w-10 rounded bg-[#2CB5A0]" />
              </div>
            </div>
          </div>
          <p className="text-[11px] font-medium text-slate-600">{accentLabel}</p>
        </div>
      );
  }
}
