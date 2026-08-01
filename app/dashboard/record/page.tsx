"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { UserButton } from "@clerk/nextjs";
import { Mic, Play, Pause, Square, Loader2, Save, Check } from "lucide-react";
import ThemeToggle from "../../components/ThemeToggle";
import Disclaimer from "@/app/components/Disclaimer";

export default function RecordPage() {
  const router = useRouter();

  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [audioLevels, setAudioLevels] = useState<number[]>(new Array(40).fill(0));
  const [isSaving, setIsSaving] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const animationRef = useRef<number | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  const startTimer = () => {
    timerRef.current = setInterval(() => setTime((prev) => prev + 1), 1000);
  };

  const stopTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const startAudioVisualization = (stream: MediaStream) => {
    const audioContext = new AudioContext();
    const source = audioContext.createMediaStreamSource(stream);
    const analyser = audioContext.createAnalyser();
    analyser.fftSize = 128;
    source.connect(analyser);

    audioContextRef.current = audioContext;
    analyserRef.current = analyser;

    const dataArray = new Uint8Array(analyser.frequencyBinCount);

    const draw = () => {
      if (!analyserRef.current) return;
      analyserRef.current.getByteFrequencyData(dataArray);

      const levels: number[] = [];
      const step = Math.floor(dataArray.length / 40);
      for (let i = 0; i < 40; i++) {
        levels.push(dataArray[i * step] / 255);
      }

      setAudioLevels(levels);
      animationRef.current = requestAnimationFrame(draw);
    };

    draw();
  };

  const stopAudioVisualization = () => {
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
      animationRef.current = null;
    }

    if (
      audioContextRef.current &&
      audioContextRef.current.state !== "closed"
    ) {
      audioContextRef.current.close().catch(() => {
        // Ignore — context was already closing
      });
    }

    audioContextRef.current = null;
    analyserRef.current = null;
    setAudioLevels(new Array(40).fill(0));
  };

  const handleStart = async () => {
    try {
      // Reset state for new recording
      setTranscript("");
      setIsSaved(false);
      setTime(0);

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) audioChunksRef.current.push(event.data);
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: "audio/webm" });
        processAudio(audioBlob);
        stream.getTracks().forEach((track) => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
      setIsPaused(false);
      startTimer();
      startAudioVisualization(stream);
    } catch (error) {
      alert("Please allow microphone access to record audio.");
      console.error("Mic error:", error);
    }
  };

  const handlePause = () => {
    if (mediaRecorderRef.current?.state === "recording") {
      mediaRecorderRef.current.pause();
      setIsPaused(true);
      stopTimer();
      stopAudioVisualization();
    }
  };

  const handleResume = () => {
    if (mediaRecorderRef.current?.state === "paused") {
      mediaRecorderRef.current.resume();
      setIsPaused(false);
      startTimer();
      if (streamRef.current) startAudioVisualization(streamRef.current);
    }
  };

  const handleStop = () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      setIsPaused(false);
      stopTimer();
      stopAudioVisualization();
      setDuration(time);
      setTime(0);
    }
  };

const processAudio = async (audioBlob: Blob) => {
  setIsProcessing(true);
  setTranscript("");

  try {
    const formData = new FormData();
    formData.append("audio", audioBlob, "recording.webm");

    const response = await fetch("/api/transcribe", {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || "Transcription failed");
    }

    const data = await response.json();
    setTranscript(data.transcript);
  } catch (error) {
    console.error("Transcription error:", error);
    setTranscript("❌ Transcription failed. Please try recording again.");
    alert(
      error instanceof Error
        ? error.message
        : "Something went wrong. Please try again."
    );
  } finally {
    setIsProcessing(false);
  }
};

  const handleSave = async () => {
    setIsSaving(true);

    try {
      const response = await fetch("/api/transcripts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: "Untitled Recording",
          content: transcript,
          source: "recording",
          duration: duration,
        }),
      });

      if (!response.ok) throw new Error("Failed to save");

      const data = await response.json();
      setIsSaved(true);

      setTimeout(() => {
        router.push(`/dashboard/editor/${data.transcript.id}`);
      }, 1000);
    } catch (error) {
      console.error("Save error:", error);
      alert("Failed to save transcript. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  useEffect(() => {
    return () => {
      // Timer cleanup
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }

      // Animation cleanup
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
        animationRef.current = null;
      }

      // AudioContext cleanup (safe)
      if (
        audioContextRef.current &&
        audioContextRef.current.state !== "closed"
      ) {
        audioContextRef.current.close().catch(() => {});
      }
      audioContextRef.current = null;
      analyserRef.current = null;

      // Stop mic stream if still active
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
      }
    };
  }, []);

  return (
    <main className="min-h-screen">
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
                variables: {
                  colorPrimary: "#2563EB",
                },
              }}
            />
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-6 py-12">
        <Link href="/dashboard" className="text-sm text-slate-500 dark:text-slate-400 hover:text-[#2563EB] transition-colors mb-8 inline-block">
          ← Back to Dashboard
        </Link>

        <div className="mb-10">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Record Audio</h1>
          <p className="mt-2 text-slate-500 dark:text-slate-400">Press start when you are ready to speak.</p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-12 flex flex-col items-center shadow-xl shadow-slate-200/50 dark:shadow-none">
          <div className="relative mb-8">
            {isRecording && !isPaused && (
              <>
                <div className="absolute inset-0 rounded-full bg-red-400/20 animate-ping" />
                <div className="absolute inset-0 rounded-full bg-red-400/10 animate-ping" style={{ animationDelay: "0.3s" }} />
              </>
            )}
            <div className={`relative w-32 h-32 rounded-full flex items-center justify-center transition-all duration-300 ${
              isRecording && !isPaused ? "bg-red-500 shadow-2xl shadow-red-300 dark:shadow-red-900"
              : isPaused ? "bg-yellow-400 shadow-xl shadow-yellow-200 dark:shadow-yellow-900"
              : "bg-blue-50 dark:bg-blue-950 shadow-lg shadow-blue-100 dark:shadow-none"
            }`}>
              <Mic className={`w-14 h-14 ${
                isRecording && !isPaused ? "text-white"
                : isPaused ? "text-white"
                : "text-[#2563EB]"
              }`} />
            </div>
          </div>

          <div className="w-full max-w-md h-16 flex items-center justify-center gap-1 mb-6">
            {audioLevels.map((level, i) => (
              <div key={i} className={`w-1.5 rounded-full transition-all duration-75 ${
                isRecording && !isPaused ? "bg-[#2563EB]"
                : isPaused ? "bg-yellow-400"
                : "bg-slate-200 dark:bg-slate-700"
              }`} style={{
                height: isRecording && !isPaused ? `${Math.max(4, level * 60)}px` : "4px",
              }} />
            ))}
          </div>

          <div className="flex items-center gap-3 mb-2">
            {isRecording && !isPaused && (
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse" />
                <span className="text-xs font-bold text-red-500 tracking-widest">REC</span>
              </div>
            )}
            <div className="text-5xl font-bold text-slate-900 dark:text-white font-mono tabular-nums">
              {formatTime(time)}
            </div>
          </div>

          <div className="text-sm text-slate-500 dark:text-slate-400 mb-8">
            {isRecording && !isPaused && "Listening..."}
            {isRecording && isPaused && "Paused"}
            {!isRecording && "Ready to record"}
          </div>

          <div className="flex items-center gap-4">
            {!isRecording && (
              <button onClick={handleStart} className="flex items-center gap-2 bg-[#2563EB] text-white font-semibold px-8 py-3 rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200 dark:shadow-blue-950">
                <Play className="w-4 h-4 fill-white" />
                Start Recording
              </button>
            )}

            {isRecording && !isPaused && (
              <>
                <button onClick={handlePause} className="w-14 h-14 flex items-center justify-center bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-full hover:border-[#2563EB] hover:text-[#2563EB] transition-colors">
                  <Pause className="w-5 h-5 fill-current" />
                </button>
                <button onClick={handleStop} className="w-14 h-14 flex items-center justify-center bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors shadow-lg shadow-red-200 dark:shadow-red-900">
                  <Square className="w-5 h-5 fill-white" />
                </button>
              </>
            )}

            {isRecording && isPaused && (
              <>
                <button onClick={handleResume} className="w-14 h-14 flex items-center justify-center bg-[#2563EB] text-white rounded-full hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200 dark:shadow-blue-950">
                  <Play className="w-5 h-5 fill-white ml-0.5" />
                </button>
                <button onClick={handleStop} className="w-14 h-14 flex items-center justify-center bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors shadow-lg shadow-red-200 dark:shadow-red-900">
                  <Square className="w-5 h-5 fill-white" />
                </button>
              </>
            )}
          </div>
        </div>

        <div className="mt-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 min-h-[200px] shadow-lg shadow-slate-200/30 dark:shadow-none">
          <h3 className="text-sm font-semibold text-slate-400 mb-4 uppercase tracking-wide flex items-center justify-between">
            Transcript
          </h3>

          {isProcessing && (
            <div className="flex flex-col items-center justify-center py-10 text-slate-400">
              <Loader2 className="w-8 h-8 animate-spin mb-4 text-[#2563EB]" />
              <p>Orate is transcribing your audio...</p>
            </div>
          )}

          {!isProcessing && transcript && (
            <>
              <textarea
                className="w-full h-full min-h-[150px] resize-none outline-none text-slate-900 dark:text-white leading-relaxed bg-transparent"
                value={transcript}
                onChange={(e) => setTranscript(e.target.value)}
                placeholder="Your transcript will appear here..."
              />

              <div className="mt-6 flex items-center justify-end gap-3">
                {isSaved ? (
                  <div className="flex items-center gap-2 text-green-600 dark:text-green-400 font-medium">
                    <Check className="w-5 h-5" />
                    Saved!
                  </div>
                ) : (
                  <button
                    onClick={handleSave}
                    disabled={isSaving}
                    className="flex items-center gap-2 bg-[#2563EB] text-white font-semibold px-6 py-2.5 rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200 dark:shadow-blue-950 disabled:opacity-60"
                  >
                    {isSaving ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Saving...
                      </>
                    ) : (
                      <>
                        <Save className="w-4 h-4" />
                        Save Transcript
                      </>
                    )}
                  </button>
                )}
              </div>
            </>
          )}

          {!isProcessing && !transcript && (
            <p className="text-slate-400 italic">Your transcript will appear here after you stop recording.</p>
          )}
        </div>
      </div>
      <Disclaimer />
    </main>
  );
}