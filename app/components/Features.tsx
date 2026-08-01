import { Mic, Upload, Link2, Pencil, FileDown, Brain } from "lucide-react";

const features = [
  { icon: Mic, title: "Voice Recording", description: "Record your voice directly in the browser. Pause, resume, and stop whenever you need. Your transcript is generated the moment you stop." },
  { icon: Upload, title: "Upload Audio or Video", description: "Upload any audio or video file and Orate extracts the audio and generates an accurate transcript automatically." },
  { icon: Link2, title: "Paste a Link", description: "Paste a public URL from YouTube, Vimeo, or any public media source and Orate handles the rest." },
  { icon: Pencil, title: "Editable Transcripts", description: "Every transcript is fully editable. Click anywhere, fix mistakes, add words, and make it exactly what you need." },
  { icon: FileDown, title: "Export Anywhere", description: "Download your transcript as TXT, PDF, DOCX, or Markdown. One click and it's yours." },
  { icon: Brain, title: "Smart Pause Detection", description: "Orate never breaks your transcript on silence. It waits for you to speak and continues naturally, just like a real conversation." },
];

export default function Features() {
  return (
    <section id="features" className="w-full py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 dark:text-white">
            Everything you need to transcribe
          </h2>
          <p className="mt-4 text-lg text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
            Orate is built for people who need accurate transcripts fast, without the complexity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 hover:border-[#2563EB] hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 bg-blue-50 dark:bg-blue-950 rounded-xl flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-[#2563EB]" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}