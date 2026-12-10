import type { Metadata } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/plus-jakarta-sans/800.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "CampusConnect | Where Campus Talent Meets Opportunity",
  description:
    "Karachi's verified student-to-student freelance marketplace and career hub. Hire IBA, SZABIST, FAST & LUMS students at student-friendly PKR rates.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#F8FAFC] text-[#0F1D3A] font-sans selection:bg-[#2CB5A0]/20 selection:text-[#0F1D3A]">
        {children}
      </body>
    </html>
  );
}
