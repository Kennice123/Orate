"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { UserButton } from "@clerk/nextjs";
import {
  Upload,
  FileAudio,
  FileVideo,
  X,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Sparkles,
} from "lucide-react";
import ThemeToggle from "../../components/ThemeToggle";
import Disclaimer from "@/app/components/Disclaimer";

const allowedTypes = [
  "audio/mpeg",
  "audio/wav",
  "audio/x-wav",
  "audio/mp4",
  "audio/m4a",
  "audio/ogg",
  "audio/flac",
  "video/mp4",
  "video/quicktime",
  "video/x-matroska",
  "video/x-msvideo",
  "video/webm",
];

type Stage = "idle" | "uploading" | "transcribing" | "saving" | "done";

export default function UploadPage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState("");
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState<Stage>("idle");
  const [transcript, setTranscript] = useState("");

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const isVideoFile = selectedFile?.type.startsWith("video/");
  const isAudioFile = selectedFile?.type.startsWith("audio/");

  const validateFile = (file: File) => {
    setError("");
    setTranscript("");
    setProgress(0);
    setStage("idle");

    const maxSize = 500 * 1024 * 1024;

    if (!allowedTypes.includes(file.type)) {
      setSelectedFile(null);
      setError("Unsupported file type. Please upload an audio or video file.");
      return;
    }

    if (file.size > maxSize) {
      setSelectedFile(null);
      setError("File is too large. Maximum upload size is 500MB.");
      return;
    }

    setSelectedFile(file);
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) validateFile(file);
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files?.[0];
    if (file) validateFile(file);
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    setError("");
    setProgress(0);
    setStage("idle");
    setTranscript("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleTranscribe = async () => {
    if (!selectedFile) return;

    setError("");
    setTranscript("");
    setProgress(0);

    try {
      // Stage 1: Uploading (fake progress since we can't easily track upload with fetch)
      setStage("uploading");
      const uploadInterval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 40) {
            clearInterval(uploadInterval);
            return 40;
          }
          return prev + 5;
        });
      }, 100);

      // Stage 2: Transcribing
      const formData = new FormData();
      formData.append("audio", selectedFile);

      // Wait a moment for the "upload" animation to finish
      await new Promise((resolve) => setTimeout(resolve, 800));
      clearInterval(uploadInterval);
      setProgress(45);
      setStage("transcribing");

      // Animate progress during transcription
      const transcribeInterval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 85) {
            clearInterval(transcribeInterval);
            return 85;
          }
          return prev + 2;
        });
      }, 300);

      const response = await fetch("/api/transcribe", {
        method: "POST",
        body: formData,
      });

      clearInterval(transcribeInterval);

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Transcription failed");
      }

      const data = await response.json();
      setTranscript(data.transcript);
      setProgress(90);

      // Stage 3: Saving to database
      setStage("saving");

      const cleanTitle = selectedFile.name.replace(/\.[^/.]+$/, "");

      const saveResponse = await fetch("/api/transcripts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: cleanTitle,
          content: data.transcript,
          source: "upload",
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
      console.error("Upload error:", err);
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
      setStage("idle");
      setProgress(0);
    }
  };

  const stageLabel = {
    idle: "",
    uploading: "Uploading file...",
    transcribing: "AI is transcribing your audio...",
    saving: "Saving transcript...",
    done: "Complete! Redirecting to editor...",
  };

  const isBusy =
    stage === "uploading" || stage === "transcribing" || stage === "saving";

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
            <UserButton
              appearance={{
                elements: {
                  userButtonAvatarBox:
                    "w-9 h-9 border-2 border-white dark:border-slate-700 shadow-sm",
                  userButtonAvatarInitial: "text-white font-bold uppercase",
                },
                variables: { colorPrimary: "#2563EB" },
              }}
            />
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

        <div className="mb-10">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Upload File
          </h1>
          <p className="mt-2 text-slate-500 dark:text-slate-400">
            Upload an audio or video file and let AI transcribe it instantly.
          </p>
        </div>

        {/* Upload Card */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 shadow-xl shadow-slate-200/50 dark:shadow-none">
          {/* Dropzone */}
          {!selectedFile && (
            <div
              onDragOver={(event) => {
                event.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-2xl p-12 text-center transition-all ${
                isDragging
                  ? "border-[#2563EB] bg-blue-50 dark:bg-blue-950/40"
                  : "border-slate-300 dark:border-slate-700 hover:border-[#2563EB]"
              }`}
            >
              <div className="w-16 h-16 bg-blue-50 dark:bg-blue-950 rounded-2xl flex items-center justify-center mx-auto mb-5">
                <Upload className="w-8 h-8 text-[#2563EB]" />
              </div>

              <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
                Drop your file here
              </h2>

              <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
                Supports MP3, WAV, M4A, OGG, FLAC, MP4, MOV, MKV, AVI, and WEBM.
              </p>

              <button
                onClick={() => fileInputRef.current?.click()}
                className="bg-[#2563EB] text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200 dark:shadow-blue-950"
              >
                Browse Files
              </button>

              <input
                ref={fileInputRef}
                type="file"
                accept="audio/*,video/*"
                onChange={handleFileSelect}
                className="hidden"
              />
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="mt-6 flex items-start gap-3 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 text-red-600 dark:text-red-400 rounded-xl p-4">
              <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
              <p className="text-sm">{error}</p>
            </div>
          )}

          {/* Selected File */}
          {selectedFile && (
            <div>
              <div className="flex items-start justify-between gap-4 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 bg-slate-50 dark:bg-slate-950/50">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-50 dark:bg-blue-950 rounded-xl flex items-center justify-center">
                    {isVideoFile ? (
                      <FileVideo className="w-6 h-6 text-[#2563EB]" />
                    ) : (
                      <FileAudio className="w-6 h-6 text-[#2563EB]" />
                    )}
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-white break-all">
                      {selectedFile.name}
                    </h3>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                      {isVideoFile && "Video file"}
                      {isAudioFile && "Audio file"}
                      {!isVideoFile && !isAudioFile && "Media file"} ·{" "}
                      {formatFileSize(selectedFile.size)}
                    </p>
                  </div>
                </div>

                <button
                  onClick={handleRemoveFile}
                  disabled={isBusy}
                  className="w-9 h-9 flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-red-500 hover:border-red-300 transition-colors disabled:opacity-50"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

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

              {/* Actions */}
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                {stage === "idle" && (
                  <button
                    onClick={handleTranscribe}
                    className="flex items-center justify-center gap-2 bg-[#2563EB] text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200 dark:shadow-blue-950"
                  >
                    <Sparkles className="w-4 h-4" />
                    Transcribe with AI
                  </button>
                )}

                {isBusy && (
                  <button
                    disabled
                    className="flex items-center justify-center gap-2 bg-[#2563EB] text-white font-semibold px-6 py-3 rounded-xl opacity-60 cursor-not-allowed"
                  >
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Processing...
                  </button>
                )}

                {stage === "done" && (
                  <div className="flex items-center gap-2 text-green-600 dark:text-green-400 font-medium">
                    <CheckCircle2 className="w-5 h-5" />
                    Success! 
                  </div>
                )}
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

        {/* Idle placeholder */}
        {!transcript && !selectedFile && (
          <div className="mt-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 min-h-[200px] shadow-lg shadow-slate-200/30 dark:shadow-none">
            <h3 className="text-sm font-semibold text-slate-400 mb-4 uppercase tracking-wide">
              Transcript
            </h3>
            <p className="text-slate-400 italic">
              Your transcript will appear here after AI processes your file.
            </p>
          </div>
        )}
      </div>
      <Disclaimer />
    </main>
  );
}