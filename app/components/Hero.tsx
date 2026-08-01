import Link from "next/link";
import { ArrowRight, PlayCircle } from "lucide-react";

export default function Hero() {
  return (
    <section className="w-full min-h-[90vh] flex flex-col items-center justify-center text-center px-6">
      <div className="mb-6 inline-flex items-center gap-2 bg-blue-50 dark:bg-blue-950 border border-blue-100 dark:border-blue-900 text-[#2563EB] text-xs font-medium px-4 py-2 rounded-full">
        <span className="w-2 h-2 bg-[#2563EB] rounded-full animate-pulse" />
        AI-Powered Transcription
      </div>

      <h1 className="text-5xl md:text-7xl font-bold text-slate-900 dark:text-white leading-tight max-w-4xl">
        Speak. Upload. Paste. <span className="text-[#2563EB]">Transcribe.</span>
      </h1>

      <p className="mt-6 text-lg md:text-xl text-slate-500 dark:text-slate-400 max-w-2xl leading-relaxed">
        Audra turns your voice, audio files, videos, and links into clean,
        accurate, editable transcripts in seconds.
      </p>

      <div className="mt-10 flex flex-col sm:flex-row items-center gap-4">
        <Link
          href="/signup"
          className="group flex items-center gap-2 bg-[#2563EB] text-white text-sm font-semibold px-8 py-4 rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-300/50 dark:shadow-blue-950 hover:shadow-xl hover:shadow-blue-400/50 hover:-translate-y-0.5"
        >
          Get Started for Free
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>

        <Link
          href="#how-it-works"
          className="group flex items-center gap-2 text-sm font-semibold text-[#2563EB] dark:text-white bg-white dark:bg-slate-900 px-8 py-4 rounded-xl border-2 border-[#2563EB] hover:bg-[#2563EB] hover:text-white transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
        >
          <PlayCircle className="w-4 h-4" />
          See How It Works
        </Link>
      </div>
    </section>
  );
}