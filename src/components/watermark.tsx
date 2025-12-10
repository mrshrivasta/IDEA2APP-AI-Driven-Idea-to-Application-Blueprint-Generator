"use client"

import { Code2 } from "lucide-react"

export function Watermark() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 border-t border-primary/20 py-2 backdrop-blur-sm">
      <div className="flex items-center justify-center gap-2 text-sm">
        <Code2 className="h-4 w-4 text-primary" />
        <span className="text-muted-foreground">Developed By</span>
        <span className="font-semibold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
          Karanam Shrivasta
        </span>
      </div>
    </div>
  )
}
