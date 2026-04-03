import { NextRequest, NextResponse } from 'next/server'
import { analyzePhoto } from '@/lib/anthropic'
import type { AnalysisRequest, PhotoAnalysis, AnalysisError } from '@/types/analysis'

export const maxDuration = 120

export async function POST(
  request: NextRequest
): Promise<NextResponse<PhotoAnalysis | AnalysisError>> {
  try {
    const body: AnalysisRequest = await request.json()

    if (body.mode === 'url') {
      if (!body.imageUrl) {
        return NextResponse.json(
          { error: 'imageUrl is required for URL mode' },
          { status: 400 }
        )
      }
      try {
        new URL(body.imageUrl)
      } catch {
        return NextResponse.json(
          { error: 'imageUrl is not a valid URL' },
          { status: 400 }
        )
      }
    } else if (body.mode === 'upload') {
      if (!body.imageBase64 || !body.imageMediaType) {
        return NextResponse.json(
          { error: 'imageBase64 and imageMediaType are required for upload mode' },
          { status: 400 }
        )
      }
    } else {
      return NextResponse.json({ error: 'Invalid mode' }, { status: 400 })
    }

    const analysis = await analyzePhoto(body)
    analysis.analysisDepth = body.deepResearch ? 'deep' : 'standard'
    return NextResponse.json(analysis)
  } catch (error) {
    console.error('Analysis error:', error)
    const message = error instanceof Error ? error.message : 'Unknown error'
    return NextResponse.json(
      { error: 'Analysis failed', detail: message },
      { status: 500 }
    )
  }
}
