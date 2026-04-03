'use client'

import type { PhotoAnalysis } from '@/types/analysis'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { LightingPanel } from './LightingPanel'
import { CameraPanel } from './CameraPanel'
import { EquipmentPanel } from './EquipmentPanel'

interface Props {
  analysis: PhotoAnalysis
}

export function AnalysisResults({ analysis }: Props) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-white">Technical Analysis</h2>
        {analysis.analysisDepth === 'deep' && (
          <span className="rounded-full border border-amber-500/40 bg-amber-500/10 px-2.5 py-0.5 text-xs font-medium text-amber-400">
            Deep Research
          </span>
        )}
      </div>

      <Tabs defaultValue="lighting">
        <TabsList className="bg-zinc-800 border border-zinc-700 w-full">
          <TabsTrigger value="lighting" className="flex-1 data-[state=active]:bg-zinc-700">
            Lighting
          </TabsTrigger>
          <TabsTrigger value="camera" className="flex-1 data-[state=active]:bg-zinc-700">
            Camera & Angles
          </TabsTrigger>
          <TabsTrigger value="equipment" className="flex-1 data-[state=active]:bg-zinc-700">
            Equipment
          </TabsTrigger>
        </TabsList>

        <TabsContent value="lighting" className="mt-4">
          <LightingPanel lighting={analysis.lighting} />
        </TabsContent>
        <TabsContent value="camera" className="mt-4">
          <CameraPanel camera={analysis.camera} />
        </TabsContent>
        <TabsContent value="equipment" className="mt-4">
          <EquipmentPanel equipment={analysis.equipment} />
        </TabsContent>
      </Tabs>
    </div>
  )
}
