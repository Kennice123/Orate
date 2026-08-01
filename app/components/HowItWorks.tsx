const steps = [
  { step: "01", title: "Record, Upload, or Paste", description: "Record your voice directly in the browser, upload an audio or video file, or paste a public URL. Orate accepts everything." },
  { step: "02", title: "Orate Transcribes It", description: "Our AI engine processes your audio and generates an accurate, clean transcript in seconds. No broken lines. No missed words." },
  { step: "03", title: "Edit and Export", description: "Review your transcript, fix anything you want, and export it as TXT, PDF, DOCX, or Markdown. Done." },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="w-full py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 dark:text-white">
            How Orate works
          </h2>
          <p className="mt-4 text-lg text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
            From audio to text in three simple steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((item, index) => (
            <div key={index} className="relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 hover:border-[#2563EB] hover:shadow-lg transition-all duration-300">
              <div className="text-6xl font-black text-blue-50 dark:text-slate-800 absolute top-6 right-6">
                {item.step}
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 relative z-10">
                {item.title}
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed relative z-10">
                {item.description}
              </p>
              <div className="mt-6 w-10 h-1 bg-[#2563EB] rounded-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}