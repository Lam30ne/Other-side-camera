export type InputMode = 'upload' | 'url'

export interface AnalysisRequest {
  mode: InputMode
  imageUrl?: string
  imageBase64?: string
  imageMediaType?: 'image/jpeg' | 'image/png' | 'image/gif' | 'image/webp'
  deepResearch: boolean
}

export interface LightingAnalysis {
  keyLight: string
  fillLight: string
  rimLight: string | null
  backgroundLight: string | null
  lightingRatio: string
  colorTemperature: string
  lightingStyle: string
  shadowAnalysis: string
  catchlightDescription: string
  modifiers: string[]
  overallSetup: string
}

export interface CameraAnalysis {
  focalLengthEstimate: string
  shootingAngle: string
  cameraToSubjectDistance: string
  depthOfField: string
  perspective: string
  bokehCharacteristics: string
  lensDistortion: string
  framing: string
}

export interface EquipmentAnalysis {
  cameraBodies: string[]
  lenses: string[]
  lightingEquipment: string[]
  lightModifiers: string[]
  gripEquipment: string[]
  additionalEquipment: string[]
  setNotes: string
}

export interface PhotoAnalysis {
  lighting: LightingAnalysis
  camera: CameraAnalysis
  equipment: EquipmentAnalysis
  analysisDepth: 'standard' | 'deep'
}

export interface AnalysisError {
  error: string
  detail?: string
}
