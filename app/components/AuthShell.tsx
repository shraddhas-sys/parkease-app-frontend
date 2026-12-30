"use client";

import Link from "next/link";
import { ReactNode } from "react";

interface AuthShellProps {
  mode: "login" | "register";
  children: ReactNode;
}

export default function AuthShell({ mode, children }: AuthShellProps) {
  return (
    <div
      className={
        mode === "login"
          ? "min-h-screen bg-[#062936] text-white flex flex-col"
          : "min-h-screen bg-[#eef2f6] text-slate-900 flex flex-col"
      }
    >
      <header className="w-full bg-[#062936] text-white px-6 py-3.5 flex items-center justify-between border-b border-white/10">
        <Link href="/" className="flex items-center">
          <img
            src="/images/logo.png"
            alt="ParkEase"
            className="h-8 w-auto object-contain"
          />
        </Link>

        <div className="flex items-center gap-3">
          {mode === "login" ? (
            <Link
              href="/register"
              className="rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-[#062936] hover:bg-slate-100 transition"
            >
              Sign Up
            </Link>
          ) : (
            <Link
              href="/login"
              className="rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-[#062936] hover:bg-slate-100 transition"
            >
              Sign In
            </Link>
          )}
        </div>
      </header>

      <div className="flex-1 flex flex-col">{children}</div>
    </div>
  );
}
