import type { LightingAnalysis } from '@/types/analysis'
import { Badge } from '@/components/ui/badge'

interface Props {
  lighting: LightingAnalysis
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="space-y-1">
      <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400">{label}</p>
      <p className="text-sm leading-relaxed text-zinc-100">{value}</p>
    </div>
  )
}

export function LightingPanel({ lighting }: Props) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="space-y-4">
          <Field label="Key Light" value={lighting.keyLight} />
          <Field label="Fill Light" value={lighting.fillLight} />
          {lighting.rimLight && <Field label="Rim Light" value={lighting.rimLight} />}
          {lighting.backgroundLight && (
            <Field label="Background Light" value={lighting.backgroundLight} />
          )}
          <Field label="Catchlights" value={lighting.catchlightDescription} />
        </div>
        <div className="space-y-4">
          <Field label="Lighting Ratio" value={lighting.lightingRatio} />
          <Field label="Color Temperature" value={lighting.colorTemperature} />
          <Field label="Lighting Style" value={lighting.lightingStyle} />
          <Field label="Shadow Analysis" value={lighting.shadowAnalysis} />
        </div>
      </div>

      {lighting.modifiers.length > 0 && (
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
            Modifiers Used
          </p>
          <div className="flex flex-wrap gap-2">
            {lighting.modifiers.map((mod, i) => (
              <Badge key={i} variant="secondary" className="text-xs">
                {mod}
              </Badge>
            ))}
          </div>
        </div>
      )}

      <div className="rounded-md border border-zinc-700 bg-zinc-800/50 p-4">
        <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400 mb-2">
          Complete Setup
        </p>
        <p className="text-sm leading-relaxed text-zinc-200">{lighting.overallSetup}</p>
      </div>
    </div>
  )
}
