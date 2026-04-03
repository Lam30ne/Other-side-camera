import type { EquipmentAnalysis } from '@/types/analysis'
import { Badge } from '@/components/ui/badge'

interface Props {
  equipment: EquipmentAnalysis
}

function ListSection({ label, items }: { label: string; items: string[] }) {
  if (!items || items.length === 0) return null
  return (
    <div className="space-y-2">
      <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400">{label}</p>
      <ul className="space-y-1">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-zinc-100">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-500" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

function BadgeSection({ label, items }: { label: string; items: string[] }) {
  if (!items || items.length === 0) return null
  return (
    <div className="space-y-2">
      <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400">{label}</p>
      <div className="flex flex-wrap gap-2">
        {items.map((item, i) => (
          <Badge key={i} variant="outline" className="text-xs border-zinc-600 text-zinc-300">
            {item}
          </Badge>
        ))}
      </div>
    </div>
  )
}

export function EquipmentPanel({ equipment }: Props) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <ListSection label="Camera Bodies" items={equipment.cameraBodies} />
        <ListSection label="Lenses" items={equipment.lenses} />
        <ListSection label="Lighting Equipment" items={equipment.lightingEquipment} />
        <ListSection label="Grip Equipment" items={equipment.gripEquipment} />
      </div>

      <BadgeSection label="Light Modifiers" items={equipment.lightModifiers} />
      <BadgeSection label="Additional Equipment" items={equipment.additionalEquipment} />

      <div className="rounded-md border border-zinc-700 bg-zinc-800/50 p-4">
        <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400 mb-2">
          Set Notes
        </p>
        <p className="text-sm leading-relaxed text-zinc-200">{equipment.setNotes}</p>
      </div>
    </div>
  )
}
