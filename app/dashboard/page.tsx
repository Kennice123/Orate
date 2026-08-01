"use client";
import { useEffect, useState } from "react";
import { useUser, UserButton } from "@clerk/nextjs";
import Link from "next/link";
import {
  Mic,
  Upload,
  Link2,
  FileText,
  Home,
  Clock,
  Trash2,
} from "lucide-react";
import ThemeToggle from "../components/ThemeToggle";
import Disclaimer from "@/app/components/Disclaimer";

interface Transcript {
  id: string;
  title: string;
  content: string;
  source: "recording" | "upload" | "url"; // <-- matches your DB column
  created_at: string;
  updated_at: string;
}

function timeAgo(dateString: string): string {
  const now = new Date();
  const date = new Date(dateString);
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (seconds < 60) return "just now";
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  if (seconds < 604800) return `${Math.floor(seconds / 86400)}d ago`;
  return date.toLocaleDateString();
}

function wordCount(text: string): number {
  if (!text) return 0;
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function sourceIcon(type: string) {
  switch (type) {
    case "recording":
      return <Mic className="w-4 h-4" />;
    case "upload":
      return <Upload className="w-4 h-4" />;
    case "url":
      return <Link2 className="w-4 h-4" />;
    default:
      return <FileText className="w-4 h-4" />;
  }
}

function sourceLabel(type: string) {
  switch (type) {
    case "recording":
      return "Recording";
    case "upload":
      return "Upload";
    case "url":
      return "Link";
    default:
      return "Transcript";
  }
}

export default function DashboardPage() {
  const { user } = useUser();
  const [transcripts, setTranscripts] = useState<Transcript[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    fetchTranscripts();
  }, []);

  async function fetchTranscripts() {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch("/api/transcripts");
      if (!res.ok) throw new Error("Failed to load");
      const json = await res.json();
      // Handles both { transcripts: [...] } and a bare array
      const list = Array.isArray(json) ? json : json.transcripts ?? [];
      setTranscripts(list);
    } catch {
      setError("Could not load your transcripts. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id: string, e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    if (!confirm("Delete this transcript? This cannot be undone.")) return;

    setDeletingId(id);
    try {
      const res = await fetch(`/api/transcripts/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Delete failed");
      setTranscripts((prev) => prev.filter((t) => t.id !== id));
    } catch {
      alert("Could not delete transcript. Please try again.");
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <main className="min-h-screen">
      {/* NAVBAR */}
      <nav className="w-full border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md px-6 py-4 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/dashboard" className="text-2xl font-bold text-[#2563EB]">
            Orate
          </Link>
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-slate-700 transition-colors hover:bg-slate-100 hover:text-[#2563EB] dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <Home className="h-4 w-4" />
              Home
            </Link>
            <span className="text-sm text-slate-500 dark:text-slate-400 hidden sm:block">
              {user?.firstName ? `Hi, ${user.firstName}` : "Welcome"}
            </span>
            <ThemeToggle />
            <UserButton
              appearance={{
                elements: {
                  userButtonAvatarBox:
                    "w-9 h-9 border-2 border-white dark:border-slate-700 shadow-sm",
                  userButtonAvatarInitial: "text-white font-bold uppercase",
                },
                variables: {
                  colorPrimary: "#2563EB",
                },
              }}
            />
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* HEADER */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            What would you like to transcribe today?
          </h1>
          <p className="mt-2 text-slate-500 dark:text-slate-400">
            Record, upload, or paste a link to get started.
          </p>
        </div>

        {/* ACTION CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <Link
            href="/dashboard/record"
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 hover:border-[#2563EB] hover:shadow-lg transition-all duration-300 group"
          >
            <div className="w-12 h-12 bg-blue-50 dark:bg-blue-950 rounded-xl flex items-center justify-center mb-4">
              <Mic className="w-6 h-6 text-[#2563EB]" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
              Record
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Record your voice directly in the browser.
            </p>
            <div className="mt-4 text-sm font-semibold text-[#2563EB] group-hover:underline">
              Start recording →
            </div>
          </Link>

          <Link
            href="/dashboard/upload"
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 hover:border-[#2563EB] hover:shadow-lg transition-all duration-300 group"
          >
            <div className="w-12 h-12 bg-blue-50 dark:bg-blue-950 rounded-xl flex items-center justify-center mb-4">
              <Upload className="w-6 h-6 text-[#2563EB]" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
              Upload File
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Upload an audio or video file from your device.
            </p>
            <div className="mt-4 text-sm font-semibold text-[#2563EB] group-hover:underline">
              Upload file →
            </div>
          </Link>

          <Link
            href="/dashboard/link"
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 hover:border-[#2563EB] hover:shadow-lg transition-all duration-300 group"
          >
            <div className="w-12 h-12 bg-blue-50 dark:bg-blue-950 rounded-xl flex items-center justify-center mb-4">
              <Link2 className="w-6 h-6 text-[#2563EB]" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
              Paste Link
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Paste a public URL to extract and transcribe audio.
            </p>
            <div className="mt-4 text-sm font-semibold text-[#2563EB] group-hover:underline">
              Paste link →
            </div>
          </Link>
        </div>

        {/* RECENT TRANSCRIPTS */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Recent Transcripts
            </h2>
            {transcripts.length > 0 && (
              <span className="text-sm text-slate-500 dark:text-slate-400">
                {transcripts.length} total
              </span>
            )}
          </div>

          {/* LOADING STATE */}
          {loading && (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 animate-pulse"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-slate-200 dark:bg-slate-800 rounded-lg" />
                    <div className="flex-1">
                      <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-1/3 mb-2" />
                      <div className="h-3 bg-slate-100 dark:bg-slate-700 rounded w-1/2" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ERROR STATE */}
          {error && !loading && (
            <div className="bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 rounded-xl p-4 text-red-600 dark:text-red-400 text-sm">
              {error}
              <button
                onClick={fetchTranscripts}
                className="ml-2 underline hover:no-underline"
              >
                Try again
              </button>
            </div>
          )}

          {/* EMPTY STATE */}
          {!loading && !error && transcripts.length === 0 && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-12 text-center">
              <div className="w-16 h-16 bg-blue-50 dark:bg-blue-950 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <FileText className="w-8 h-8 text-[#2563EB]" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                No transcripts yet
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Your transcripts will appear here once you create one.
              </p>
            </div>
          )}

          {/* TRANSCRIPTS LIST */}
          {!loading && !error && transcripts.length > 0 && (
            <div className="space-y-3">
              {transcripts.map((transcript) => (
                <Link
                  key={transcript.id}
                  href={`/dashboard/editor/${transcript.id}`}
                  className="block bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 hover:border-[#2563EB] hover:shadow-md transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-slate-100 dark:bg-slate-800 rounded-lg flex items-center justify-center text-slate-500 dark:text-slate-400 flex-shrink-0">
                      {sourceIcon(transcript.source)}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h4 className="font-medium text-slate-900 dark:text-white truncate group-hover:text-[#2563EB] transition-colors">
                          {transcript.title || "Untitled Transcript"}
                        </h4>
                        <span className="text-xs bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 px-2 py-0.5 rounded-full flex-shrink-0">
                          {sourceLabel(transcript.source)}
                        </span>
                      </div>
                      <p className="text-sm text-slate-400 dark:text-slate-500 truncate mt-0.5">
                        {transcript.content
                          ? transcript.content.substring(0, 100) + "..."
                          : "No content"}
                      </p>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-xs text-slate-400 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {timeAgo(transcript.updated_at)}
                        </span>
                        <span className="text-xs text-slate-400">
                          {wordCount(transcript.content)} words
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={(e) => handleDelete(transcript.id, e)}
                      disabled={deletingId === transcript.id}
                      className="opacity-0 group-hover:opacity-100 w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition-all flex-shrink-0"
                    >
                      {deletingId === transcript.id ? (
                        <div className="w-4 h-4 border-2 border-slate-300 border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <Trash2 className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
      <Disclaimer />
    </main>
  );
}