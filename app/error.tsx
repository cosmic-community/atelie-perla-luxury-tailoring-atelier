'use client'

import { useEffect } from 'react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-50 px-4">
      <div className="text-center max-w-md mx-auto">
        <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4">
          Oops! Something went wrong
        </h2>
        <p className="text-gray-600 mb-8 leading-relaxed">
          We apologize for the inconvenience. Please try refreshing the page or contact us if the problem persists.
        </p>
        <div className="space-x-4">
          <button
            onClick={reset}
            className="bg-accent-burgundy hover:bg-red-900 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-300"
          >
            Try Again
          </button>
          <a
            href="/"
            className="inline-block border-2 border-accent-burgundy text-accent-burgundy hover:bg-accent-burgundy hover:text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-300"
          >
            Go Home
          </a>
        </div>
      </div>
    </div>
  )
}