"use client";
/* eslint-disable @next/next/no-img-element */

import React, { useState } from "react";

interface AvatarProps {
  src?: string;
  name: string;
  initials: string;
  bgColor?: string;
  size?: "xs" | "sm" | "md" | "lg";
}

const SIZE_CLASSES = {
  xs: "h-6 w-6 text-[10px]",
  sm: "h-7 w-7 text-[11px]",
  md: "h-11 w-11 text-sm",
  lg: "h-14 w-14 text-lg",
};

export function Avatar({
  src,
  name,
  initials,
  bgColor = "#0F1D3A",
  size = "sm",
}: AvatarProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (src && !imgFailed) {
    return (
      <img
        src={src}
        alt={name}
        onError={() => setImgFailed(true)}
        className={`${SIZE_CLASSES[size]} shrink-0 rounded-full object-cover ring-1 ring-slate-200`}
      />
    );
  }

  return (
    <span
      className={`${SIZE_CLASSES[size]} flex shrink-0 items-center justify-center rounded-full font-bold text-white`}
      style={{ backgroundColor: bgColor }}
      aria-label={name}
    >
      {initials}
    </span>
  );
}
