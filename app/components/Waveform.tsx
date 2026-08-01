"use client";

import { useEffect, useRef } from "react";

interface WaveformProps {
  isRecording: boolean;
  isPaused: boolean;
  mediaStream: MediaStream | null;
}

export default function Waveform({ isRecording, isPaused, mediaStream }: WaveformProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationRef = useRef<number | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);

  useEffect(() => {
    if (!isRecording || !mediaStream) {
      // Draw flat idle state
      drawIdle();
      return;
    }

    // Set up audio analysis
    const audioContext = new AudioContext();
    const source = audioContext.createMediaStreamSource(mediaStream);
    const analyser = audioContext.createAnalyser();
    analyser.fftSize = 256;

    source.connect(analyser);
    audioContextRef.current = audioContext;
    analyserRef.current = analyser;

    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    const draw = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const width = canvas.width;
      const height = canvas.height;

      // If paused, freeze the display
      if (isPaused) {
        animationRef.current = requestAnimationFrame(draw);
        return;
      }

      analyser.getByteFrequencyData(dataArray);

      // Clear
      ctx.clearRect(0, 0, width, height);

      // Draw bars
      const barCount = 40;
      const barWidth = 4;
      const barGap = 4;
      const totalWidth = barCount * (barWidth + barGap) - barGap;
      const startX = (width - totalWidth) / 2;

      for (let i = 0; i < barCount; i++) {
        // Sample from the frequency data
        const dataIndex = Math.floor((i / barCount) * bufferLength);
        const value = dataArray[dataIndex];
        const barHeight = Math.max(4, (value / 255) * height * 0.9);

        const x = startX + i * (barWidth + barGap);
        const y = (height - barHeight) / 2;

        ctx.fillStyle = "#2563EB";
        ctx.beginPath();
        ctx.roundRect(x, y, barWidth, barHeight, 2);
        ctx.fill();
      }

      animationRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
      if (audioContextRef.current) audioContextRef.current.close();
    };
  }, [isRecording, isPaused, mediaStream]);

  const drawIdle = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    ctx.clearRect(0, 0, width, height);

    const barCount = 40;
    const barWidth = 4;
    const barGap = 4;
    const totalWidth = barCount * (barWidth + barGap) - barGap;
    const startX = (width - totalWidth) / 2;
    const barHeight = 4;
    const y = (height - barHeight) / 2;

    for (let i = 0; i < barCount; i++) {
      const x = startX + i * (barWidth + barGap);
      ctx.fillStyle = "#E2E8F0";
      ctx.beginPath();
      ctx.roundRect(x, y, barWidth, barHeight, 2);
      ctx.fill();
    }
  };

  useEffect(() => {
    drawIdle();
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={400}
      height={100}
      className="w-full max-w-md h-24"
    />
  );
}