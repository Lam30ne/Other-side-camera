'use client'

import { useState, useRef, useCallback } from 'react'
import type { PhotoAnalysis, AnalysisError } from '@/types/analysis'
import { Button } from '@/components/ui/button'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'

interface Props {
  onAnalysisComplete: (analysis: PhotoAnalysis) => void
  onLoadingChange: (loading: boolean) => void
  isLoading: boolean
}

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      const result = reader.result as string
      resolve(result.split(',')[1])
    }
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

export function PhotoInput({ onAnalysisComplete, onLoadingChange, isLoading }: Props) {
  const [mode, setMode] = useState<'upload' | 'url'>('upload')
  const [file, setFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [url, setUrl] = useState('')
  const [deepResearch, setDeepResearch] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFile = useCallback((f: File) => {
    setFile(f)
    setPreviewUrl(URL.createObjectURL(f))
    setError(null)
  }, [])

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragging(false)
      const dropped = e.dataTransfer.files[0]
      if (dropped && dropped.type.startsWith('image/')) {
        handleFile(dropped)
      }
    },
    [handleFile]
  )

  const handleAnalyze = async () => {
    setError(null)

    if (mode === 'upload' && !file) {
      setError('Select an image to analyze.')
      return
    }
    if (mode === 'url' && !url.trim()) {
      setError('Enter a magazine photo URL.')
      return
    }

    onLoadingChange(true)
    try {
      let body: Record<string, unknown>

      if (mode === 'url') {
        body = { mode: 'url', imageUrl: url.trim(), deepResearch }
      } else {
        const base64 = await fileToBase64(file!)
        const mediaType = file!.type as 'image/jpeg' | 'image/png' | 'image/gif' | 'image/webp'
        body = { mode: 'upload', imageBase64: base64, imageMediaType: mediaType, deepResearch }
      }

      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })

      const data: PhotoAnalysis | AnalysisError = await res.json()

      if (!res.ok || 'error' in data) {
        const errData = data as AnalysisError
        setError(errData.detail ?? errData.error ?? 'Analysis failed.')
        return
      }

      onAnalysisComplete(data as PhotoAnalysis)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unexpected error.')
    } finally {
      onLoadingChange(false)
    }
  }

  return (
    <div className="space-y-4">
      <Tabs value={mode} onValueChange={(v) => setMode(v as 'upload' | 'url')}>
        <TabsList className="bg-zinc-800 border border-zinc-700 w-full">
          <TabsTrigger value="upload" className="flex-1 data-[state=active]:bg-zinc-700">
            Upload Photo
          </TabsTrigger>
          <TabsTrigger value="url" className="flex-1 data-[state=active]:bg-zinc-700">
            Paste URL
          </TabsTrigger>
        </TabsList>

        <TabsContent value="upload" className="mt-3">
          <div
            className={`relative flex min-h-[180px] cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed transition-colors ${
              isDragging
                ? 'border-zinc-400 bg-zinc-800/70'
                : 'border-zinc-700 bg-zinc-900 hover:border-zinc-500'
            }`}
            onClick={() => fileInputRef.current?.click()}
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true) }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
          >
            {previewUrl && mode === 'upload' ? (
              <img
                src={previewUrl}
                alt="Preview"
                className="max-h-64 max-w-full rounded object-contain"
              />
            ) : (
              <div className="text-center">
                <svg className="mx-auto mb-2 h-10 w-10 text-zinc-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
                </svg>
                <p className="text-sm text-zinc-400">Drop a magazine photo here, or click to select</p>
                <p className="mt-1 text-xs text-zinc-600">JPEG, PNG, WEBP, GIF</p>
              </div>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/gif,image/webp"
              className="hidden"
              onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
            />
          </div>
          {file && (
            <p className="mt-1.5 text-xs text-zinc-500 truncate">{file.name}</p>
          )}
        </TabsContent>

        <TabsContent value="url" className="mt-3">
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://magazine.com/photo.jpg"
            className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 outline-none focus:border-zinc-500 focus:ring-1 focus:ring-zinc-500"
          />
          {url && (
            <div className="mt-3">
              <img
                src={url}
                alt="URL preview"
                className="max-h-48 max-w-full rounded border border-zinc-800 object-contain"
                onError={(e) => (e.currentTarget.style.display = 'none')}
              />
            </div>
          )}
        </TabsContent>
      </Tabs>

      <div className="flex items-center gap-3">
        <button
          type="button"
          role="switch"
          aria-checked={deepResearch}
          onClick={() => setDeepResearch(!deepResearch)}
          className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors focus:outline-none ${
            deepResearch ? 'bg-amber-500' : 'bg-zinc-700'
          }`}
        >
          <span
            className={`pointer-events-none inline-block h-4 w-4 rounded-full bg-white shadow ring-0 transition-transform ${
              deepResearch ? 'translate-x-4' : 'translate-x-0'
            }`}
          />
        </button>
        <div>
          <span className="text-sm text-zinc-300">Deep Research</span>
          <p className="text-xs text-zinc-600">Extended analysis using Claude&apos;s extended thinking</p>
        </div>
      </div>

      {error && (
        <p className="rounded-md border border-red-900 bg-red-950/50 px-3 py-2 text-xs text-red-400">
          {error}
        </p>
      )}

      <Button
        onClick={handleAnalyze}
        disabled={isLoading}
        className="w-full bg-white text-black hover:bg-zinc-200 disabled:opacity-50"
        size="lg"
      >
        {isLoading ? (
          <span className="flex items-center gap-2">
            <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 00-8 8h4z" />
            </svg>
            Analyzing...
          </span>
        ) : (
          'Analyze Photograph'
        )}
      </Button>
    </div>
  )
}
