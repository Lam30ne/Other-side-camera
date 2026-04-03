'use client'

import { useState } from 'react'
import type { PhotoAnalysis } from '@/types/analysis'
import { PhotoInput } from '@/components/PhotoInput'
import { AnalysisResults } from '@/components/AnalysisResults'
import { LoadingState } from '@/components/LoadingState'

export default function Home() {
  const [analysis, setAnalysis] = useState<PhotoAnalysis | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <div className="mx-auto max-w-5xl px-4 py-12">
        {/* Header */}
        <div className="mb-10 text-center">
          <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
            Editorial Intelligence
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Other Side Camera
          </h1>
          <p className="mt-3 text-sm text-zinc-400 max-w-xl mx-auto">
            Submit any magazine photograph. Receive a precise technical breakdown of the lighting
            setup, camera angles, and photography equipment used to create it.
          </p>
        </div>

        {/* Main content */}
        {analysis ? (
          <div className="space-y-6">
            <button
              onClick={() => setAnalysis(null)}
              className="flex items-center gap-1.5 text-xs text-zinc-500 hover:text-zinc-300 transition-colors"
            >
              <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Analyze another photo
            </button>
            <AnalysisResults analysis={analysis} />
          </div>
        ) : (
          <div className="mx-auto max-w-xl">
            <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-6 shadow-xl">
              {isLoading ? (
                <LoadingState />
              ) : (
                <PhotoInput
                  onAnalysisComplete={setAnalysis}
                  onLoadingChange={setIsLoading}
                  isLoading={isLoading}
                />
              )}
            </div>
          </div>
        )}
      </div>

      <div className="pb-8 text-center">
        <p className="text-xs text-zinc-700">Powered by Claude</p>
      </div>
    </main>
  )
}
