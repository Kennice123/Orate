"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { UserButton } from "@clerk/nextjs";
import {
  Link2,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Play,
  Music,
  Video,
  Sparkles,
} from "lucide-react";
import ThemeToggle from "../../components/ThemeToggle";
import Disclaimer from "@/app/components/Disclaimer";

type Stage = "idle" | "downloading" | "transcribing" | "saving" | "done";

export default function LinkPage() {
  const router = useRouter();

  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const [stage, setStage] = useState<Stage>("idle");
  const [progress, setProgress] = useState(0);
  const [detectedSource, setDetectedSource] = useState("");
  const [transcript, setTranscript] = useState("");

  const validateUrl = (input: string) => {
    try {
      const parsed = new URL(input);
      return parsed.protocol === "http:" || parsed.protocol === "https:";
    } catch {
      return false;
    }
  };

  const detectSource = (input: string) => {
    if (input.includes("youtube.com") || input.includes("youtu.be")) {
      return "YouTube";
    }
    if (input.match(/\.(mp3|wav|m4a|ogg|flac)(\?|$)/i)) {
      return "Audio File";
    }
    if (input.match(/\.(mp4|mov|mkv|avi|webm)(\?|$)/i)) {
      return "Video File";
    }
    return "Media Link";
  };

  const isSupported = (input: string) => {
    if (input.includes("youtube.com") || input.includes("youtu.be")) return true;
    if (input.match(/\.(mp3|wav|m4a|ogg|flac|mp4|mov|mkv|avi|webm)(\?|$)/i))
      return true;
    return false;
  };

  const handleSubmit = async () => {
    setError("");
    setTranscript("");
    setProgress(0);

    if (!url.trim()) {
      setError("Please paste a link before continuing.");
      return;
    }

    if (!validateUrl(url)) {
      setError(
        "This doesn't look like a valid URL. Make sure it starts with http:// or https://"
      );
      return;
    }

    if (!isSupported(url)) {
      setError(
        "Unsupported URL. Please use a YouTube link or a direct audio/video file URL (.mp3, .mp4, .wav, etc.)"
      );
      return;
    }

    setDetectedSource(detectSource(url));

    try {
      // Stage 1: Downloading
      setStage("downloading");
      const downloadInterval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 30) {
            clearInterval(downloadInterval);
            return 30;
          }
          return prev + 3;
        });
      }, 200);

      // Stage 2: Transcribing (start progress animation)
      setTimeout(() => {
        setStage("transcribing");
        const transcribeInterval = setInterval(() => {
          setProgress((prev) => {
            if (prev >= 80) {
              clearInterval(transcribeInterval);
              return 80;
            }
            return prev + 2;
          });
        }, 400);
      }, 1500);

      const response = await fetch("/api/transcribe-url", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Transcription failed");
      }

      const data = await response.json();
      setTranscript(data.transcript);
      setProgress(85);

      // Stage 3: Saving to database
      setStage("saving");

      const saveResponse = await fetch("/api/transcripts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: data.title || "Untitled Transcript",
          content: data.transcript,
          source: "link",
          duration: 0,
        }),
      });

      if (!saveResponse.ok) throw new Error("Failed to save transcript");

      const saveData = await saveResponse.json();
      setProgress(100);
      setStage("done");

      // Redirect to editor
      setTimeout(() => {
        router.push(`/dashboard/editor/${saveData.transcript.id}`);
      }, 1200);
    } catch (err) {
      console.error("Link transcription error:", err);
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
      setStage("idle");
      setProgress(0);
    }
  };

  const handleClear = () => {
    setUrl("");
    setError("");
    setStage("idle");
    setProgress(0);
    setDetectedSource("");
    setTranscript("");
  };

  const getSourceIcon = () => {
    if (detectedSource === "YouTube") return Play;
    if (detectedSource === "Audio File") return Music;
    if (detectedSource === "Video File") return Video;
    return Link2;
  };

  const SourceIcon = getSourceIcon();

  const stageLabel = {
    idle: "",
    downloading: "Downloading audio...",
    transcribing: "AI is transcribing...",
    saving: "Saving transcript...",
    done: "Complete! Redirecting to editor...",
  };

  const isBusy =
    stage === "downloading" || stage === "transcribing" || stage === "saving";

  return (
    <main className="min-h-screen">
      {/* Navbar */}
      <nav className="w-full border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md px-6 py-4 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/dashboard" className="text-2xl font-bold text-[#2563EB]">
            Orate
          </Link>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <UserButton />
          </div>
        </div>
      </nav>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 py-12">
        <Link
          href="/dashboard"
          className="text-sm text-slate-500 dark:text-slate-400 hover:text-[#2563EB] transition-colors mb-8 inline-block"
        >
          ← Back to Dashboard
        </Link>

        {/* Header */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Paste Link
          </h1>
          <p className="mt-2 text-slate-500 dark:text-slate-400">
            Paste a YouTube URL or direct audio/video link to transcribe.
          </p>
        </div>

        {/* Link Card */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 shadow-xl shadow-slate-200/50 dark:shadow-none">
          {/* Icon */}
          <div className="w-16 h-16 bg-blue-50 dark:bg-blue-950 rounded-2xl flex items-center justify-center mb-6 mx-auto">
            <Link2 className="w-8 h-8 text-[#2563EB]" />
          </div>

          <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-2 text-center">
            Paste your link
          </h2>

          <p className="text-sm text-slate-500 dark:text-slate-400 mb-8 text-center max-w-md mx-auto">
            Works with YouTube videos and direct audio/video file URLs.
          </p>

          {/* Input */}
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://youtube.com/watch?v=..."
              disabled={isBusy}
              className="flex-1 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-[#2563EB] transition-colors disabled:opacity-60"
            />
            <button
              onClick={handleSubmit}
              disabled={isBusy || !url.trim()}
              className="flex items-center justify-center gap-2 bg-[#2563EB] text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200 dark:shadow-blue-950 disabled:opacity-60"
            >
              {isBusy ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Transcribe
                </>
              )}
            </button>
          </div>

          {/* Error */}
          {error && (
            <div className="mt-6 flex items-start gap-3 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 text-red-600 dark:text-red-400 rounded-xl p-4">
              <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
              <p className="text-sm">{error}</p>
            </div>
          )}

          {/* Detected Source (when processing) */}
          {isBusy && detectedSource && (
            <div className="mt-6">
              <div className="flex items-start justify-between gap-4 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 bg-slate-50 dark:bg-slate-950/50">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-50 dark:bg-blue-950 rounded-xl flex items-center justify-center">
                    <SourceIcon className="w-6 h-6 text-[#2563EB]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                      {detectedSource} detected
                    </h3>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400 truncate">
                      {url}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Progress */}
          {(isBusy || stage === "done") && (
            <div className="mt-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-slate-600 dark:text-slate-300 font-medium">
                  {stageLabel[stage]}
                </span>
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  {progress}%
                </span>
              </div>
              <div className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#2563EB] rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          {/* Done State */}
          {stage === "done" && (
            <div className="mt-6 flex items-center gap-2 text-green-600 dark:text-green-400 font-medium">
              <CheckCircle2 className="w-5 h-5" />
              Success! Redirecting to editor...
            </div>
          )}

          {/* Supported Sources */}
          {stage === "idle" && !error && (
            <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-4 text-center">
                Supported Sources
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-sm text-slate-600 dark:text-slate-300">
                  <Play className="w-4 h-4" />
                  YouTube
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-sm text-slate-600 dark:text-slate-300">
                  <Music className="w-4 h-4" />
                  Audio Files (.mp3, .wav, .m4a)
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-sm text-slate-600 dark:text-slate-300">
                  <Video className="w-4 h-4" />
                  Video Files (.mp4, .mov, .webm)
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Transcript Preview */}
        {transcript && (
          <div className="mt-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 shadow-lg shadow-slate-200/30 dark:shadow-none">
            <h3 className="text-sm font-semibold text-slate-400 mb-4 uppercase tracking-wide">
              Transcript Preview
            </h3>
            <p className="text-slate-900 dark:text-white leading-relaxed whitespace-pre-wrap">
              {transcript}
            </p>
          </div>
        )}

        {/* Idle Placeholder */}
        {!transcript && stage === "idle" && (
          <div className="mt-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 min-h-[200px] shadow-lg shadow-slate-200/30 dark:shadow-none">
            <h3 className="text-sm font-semibold text-slate-400 mb-4 uppercase tracking-wide">
              Transcript
            </h3>
            <p className="text-slate-400 italic">
              Your transcript will appear here after AI processes your link.
            </p>
          </div>
        )}
      </div>
      <Disclaimer />
    </main>
  );
}