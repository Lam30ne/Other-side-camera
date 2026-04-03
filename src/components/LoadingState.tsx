import { Skeleton } from '@/components/ui/skeleton'

export function LoadingState() {
  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="flex items-center gap-3">
        <div className="h-2 w-2 rounded-full bg-zinc-400 animate-pulse" />
        <p className="text-sm text-zinc-400">Analyzing photograph...</p>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="space-y-2">
            <Skeleton className="h-3 w-24 bg-zinc-700" />
            <Skeleton className="h-4 w-full bg-zinc-800" />
            <Skeleton className="h-4 w-3/4 bg-zinc-800" />
          </div>
        ))}
      </div>
      <Skeleton className="h-24 w-full bg-zinc-800" />
    </div>
  )
}
