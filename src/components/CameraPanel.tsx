import type { CameraAnalysis } from '@/types/analysis'

interface Props {
  camera: CameraAnalysis
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="space-y-1">
      <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400">{label}</p>
      <p className="text-sm leading-relaxed text-zinc-100">{value}</p>
    </div>
  )
}

export function CameraPanel({ camera }: Props) {
  return (
    <div className="space-y-6">
      <div className="rounded-md border border-zinc-700 bg-zinc-800/50 p-4">
        <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400 mb-1">
          Focal Length
        </p>
        <p className="text-2xl font-bold text-white">{camera.focalLengthEstimate}</p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <Field label="Shooting Angle" value={camera.shootingAngle} />
        <Field label="Camera-to-Subject Distance" value={camera.cameraToSubjectDistance} />
        <Field label="Depth of Field" value={camera.depthOfField} />
        <Field label="Perspective" value={camera.perspective} />
        <Field label="Bokeh Characteristics" value={camera.bokehCharacteristics} />
        <Field label="Lens Distortion" value={camera.lensDistortion} />
      </div>

      <Field label="Framing & Composition" value={camera.framing} />
    </div>
  )
}
