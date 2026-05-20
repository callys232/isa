"use client";

import Link from "next/link";

export default function GlobalError({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-6 py-16">
      <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center text-5xl mb-6">⚠️</div>
      <h1 className="text-3xl font-extrabold text-gray-800 mb-2">Something went wrong</h1>
      <p className="text-gray-500 mb-2 text-center max-w-md">
        An unexpected error occurred. Our team has been notified. You can try again or return home.
      </p>
      {process.env.NODE_ENV === "development" && (
        <p className="text-xs text-red-400 font-mono bg-red-50 border border-red-200 rounded-lg px-4 py-2 mb-6 max-w-lg text-center">
          {error.message}
        </p>
      )}
      <div className="flex gap-3 flex-wrap justify-center mt-4">
        <button onClick={reset}
          className="px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-500 text-white rounded-xl font-bold
                     hover:from-green-700 hover:to-emerald-600 hover:shadow-lg hover:-translate-y-0.5 transition-all shadow-md">
          Try Again
        </button>
        <Link href="/"
          className="px-6 py-3 border-2 border-gray-200 text-gray-600 rounded-xl font-bold
                     hover:border-gray-400 hover:-translate-y-0.5 transition-all">
          ← Go Home
        </Link>
        <Link href="/contact"
          className="px-6 py-3 border-2 border-green-200 text-green-700 rounded-xl font-bold
                     hover:border-green-400 hover:bg-green-50 transition-all">
          Report Issue
        </Link>
      </div>
    </div>
  );
}
