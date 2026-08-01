"use client";

import Link from "next/link";
import { useAuth, UserButton } from "@clerk/nextjs";
import { LayoutDashboard } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const { isLoaded, isSignedIn } = useAuth();

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 px-6 py-4 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/80">
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        <Link href="/" className="text-2xl font-bold text-[#2563EB]">
          Orate
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <Link
            href="#features"
            className="text-sm text-slate-700 transition-colors hover:text-[#2563EB] dark:text-slate-300"
          >
            Features
          </Link>
          <Link
            href="#how-it-works"
            className="text-sm text-slate-700 transition-colors hover:text-[#2563EB] dark:text-slate-300"
          >
            How It Works
          </Link>
          <Link
            href="#pricing"
            className="text-sm text-slate-700 transition-colors hover:text-[#2563EB] dark:text-slate-300"
          >
            Pricing
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />

          {isLoaded && (
            <>
              {!isSignedIn && (
                <>
                  <Link
                    href="/login"
                    className="text-sm text-slate-700 transition-colors hover:text-[#2563EB] dark:text-slate-300"
                  >
                    Log In
                  </Link>
                  <Link
                    href="/signup"
                    className="rounded-lg bg-[#2563EB] px-4 py-2 text-sm text-white transition-colors hover:bg-blue-700"
                  >
                    Get Started
                  </Link>
                </>
              )}

              {isSignedIn && (
                <>
                  <Link
                    href="/dashboard"
                    className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-slate-700 transition-colors hover:bg-slate-100 hover:text-[#2563EB] dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    <LayoutDashboard className="h-4 w-4" />
                    Dashboard
                  </Link>
                  <UserButton
                    appearance={{
                      elements: {
                        userButtonAvatarBox: "w-9 h-9 border-2 border-white dark:border-slate-700 shadow-sm",
                        userButtonAvatarInitial: "text-white font-bold uppercase",
                      },
                      variables: {
                        colorPrimary: "#2563EB",
                      },
                    }}
                  />
                </>
              )}
            </>
          )}
        </div>
      </div>
    </nav>
  );
}