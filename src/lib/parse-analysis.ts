import type { PhotoAnalysis } from '@/types/analysis'

export function parseAnalysisResponse(raw: string): PhotoAnalysis {
  let cleaned = raw.trim()

  // Strip accidental markdown code fences
  if (cleaned.startsWith('```')) {
    cleaned = cleaned.replace(/^```(?:json)?\n?/, '').replace(/\n?```$/, '').trim()
  }

  // Find the outermost JSON object in case there is any preamble
  const jsonStart = cleaned.indexOf('{')
  const jsonEnd = cleaned.lastIndexOf('}')
  if (jsonStart === -1 || jsonEnd === -1) {
    throw new Error('Response did not contain a JSON object')
  }
  cleaned = cleaned.slice(jsonStart, jsonEnd + 1)

  let parsed: unknown
  try {
    parsed = JSON.parse(cleaned)
  } catch (e) {
    throw new Error(`JSON parse failed: ${e instanceof Error ? e.message : String(e)}`)
  }

  if (
    typeof parsed !== 'object' ||
    parsed === null ||
    !('lighting' in parsed) ||
    !('camera' in parsed) ||
    !('equipment' in parsed)
  ) {
    throw new Error('Response JSON missing required top-level keys')
  }

  return parsed as PhotoAnalysis
}
