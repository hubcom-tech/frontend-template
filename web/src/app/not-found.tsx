import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Home } from "lucide-react"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-amber-50 flex flex-col items-center justify-center px-4 overflow-hidden relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-32 h-32 bg-blue-200 rounded-full mix-blend-multiply filter blur-2xl opacity-20" />
        <div className="absolute top-40 right-20 w-40 h-40 bg-amber-200 rounded-full mix-blend-multiply filter blur-2xl opacity-20 " />
        <div className="absolute -bottom-32 left-32 w-40 h-40 bg-blue-300 rounded-full mix-blend-multiply filter blur-2xl opacity-20 " />
      </div>

      <div className="relative z-10 max-w-2xl w-full text-center">
        <div
          className={`mb-8 flex justify-center`}>
          <div className="relative w-full max-w-md h-80">
            <Image
              src="/images/404-not-found.png"
              alt="404 Not Found - Rocket illustration"
              fill
              className="object-contain drop-shadow-l !h-[140%]"
              priority
            />
          </div>
        </div>

        <div
          className={`transform transition-all duration-1000 delay-200 `}>
          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-4">
             <span className="text-text-secondary">
              Page Not Found
            </span>
          </h1>
          <p className="text-lg text-slate-600 mb-2">Oops! We couldn't find the page you're looking for.</p>
          <p className="text-base text-slate-500 mb-8">
            It seems the rocket took a wrong turn! Don't worry, we'll help you get back on track.
          </p>
        </div>

        <div
          className={`flex flex-col sm:flex-row gap-4 justify-center`}>
          <Link
        href="/"
        className="group relative inline-flex items-center justify-center gap-2 px-8 py-3 bg-primary text-text-primary font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 active:scale-95"
      >
        <Home className="w-5 h-5" />
        Back to Home
        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </Link>
          {/* <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-slate-300 text-slate-700 font-semibold rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all duration-300"
          >
            Contact Support
          </Link> */}
        </div>

        <div
          className={`mt-12 p-6 bg-white/50 backdrop-blur-md rounded-lg border border-white/20`}>
          <p className="text-sm text-slate-600">
            <span className="font-semibold text-slate-800">Need help?</span> Try navigating from the{" "}
            <Link href="/" className="text-bg-background font-semibold underline capitalize">
              homepage
            </Link>{" "}
            or check our sitemap.
          </p>
        </div>
      </div>
    </div>
  )
}
