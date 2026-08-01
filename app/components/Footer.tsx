import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full border-t border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 px-6 py-12">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-start justify-between gap-10">
          <div className="max-w-xs">
            <Link href="/" className="text-2xl font-bold text-[#2563EB]">
              Orate
            </Link>
            <p className="mt-3 text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Turn your voice, audio files, videos, and links into clean, accurate transcripts in seconds.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-10">
            <div>
              <h4 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Product</h4>
              <ul className="flex flex-col gap-3">
                <li><Link href="#features" className="text-sm text-slate-500 dark:text-slate-400 hover:text-[#2563EB] transition-colors">Features</Link></li>
                <li><Link href="#how-it-works" className="text-sm text-slate-500 dark:text-slate-400 hover:text-[#2563EB] transition-colors">How It Works</Link></li>
                <li><Link href="#pricing" className="text-sm text-slate-500 dark:text-slate-400 hover:text-[#2563EB] transition-colors">Pricing</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Account</h4>
              <ul className="flex flex-col gap-3">
                <li><Link href="/login" className="text-sm text-slate-500 dark:text-slate-400 hover:text-[#2563EB] transition-colors">Log In</Link></li>
                <li><Link href="/signup" className="text-sm text-slate-500 dark:text-slate-400 hover:text-[#2563EB] transition-colors">Sign Up</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Legal</h4>
              <ul className="flex flex-col gap-3">
                <li><Link href="/privacy" className="text-sm text-slate-500 dark:text-slate-400 hover:text-[#2563EB] transition-colors">Privacy Policy</Link></li>
                <li><Link href="/terms" className="text-sm text-slate-500 dark:text-slate-400 hover:text-[#2563EB] transition-colors">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-400">© {new Date().getFullYear()} Orate. All rights reserved.</p>
          <p className="text-sm text-slate-400">Built for creators, students, and professionals.</p>
        </div>
      </div>
    </footer>
  );
}