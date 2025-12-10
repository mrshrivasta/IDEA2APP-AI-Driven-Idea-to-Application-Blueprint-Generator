"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Loader2, GitCompare, CheckCircle2, XCircle } from "lucide-react"
import Link from "next/link"
import { useEffect, useState, Suspense } from "react"
import { createClient } from "@/lib/supabase/client"
import { useRouter, useSearchParams } from "next/navigation"
import { toast } from "sonner"

interface BlueprintContent {
  executive_summary: { description: string; value_propositions: string[] }
  core_features: { name: string; description: string; priority: string }[]
  tech_stack: Record<string, { tech: string; reason: string }>
  database_design: { table_name: string }[]
  api_design: { module: string; endpoints: { method: string; path: string }[] }[]
  roadmap: { phase1_mvp: string[]; phase2_expansion: string[]; phase3_scale: string[] }
}

interface Blueprint {
  id: string
  title: string
  idea: string
  content: BlueprintContent
  created_at: string
}

function CompareContent() {
  const searchParams = useSearchParams()
  const [blueprints, setBlueprints] = useState<Blueprint[]>([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    async function loadBlueprints() {
      const ids = searchParams.get("ids")?.split(",") || []
      
      if (ids.length !== 2) {
        toast.error("Please select exactly 2 blueprints to compare")
        router.push("/dashboard/history")
        return
      }

      const { data: { user } } = await supabase.auth.getUser()
      
      if (!user) {
        router.push("/login")
        return
      }

      const { data, error } = await supabase
        .from("blueprints")
        .select("*")
        .in("id", ids)
        .eq("user_id", user.id)

      if (error || !data || data.length !== 2) {
        toast.error("Could not load blueprints")
        router.push("/dashboard/history")
        return
      }

      setBlueprints(data)
      setLoading(false)
    }

    loadBlueprints()
  }, [searchParams, supabase, router])

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  if (blueprints.length !== 2) return null

  const [bp1, bp2] = blueprints

  const comparisons = [
    {
      title: "Core Features",
      items: [
        { label: "MVP Features", value1: bp1.content.core_features?.filter(f => f.priority === "MVP").length || 0, value2: bp2.content.core_features?.filter(f => f.priority === "MVP").length || 0 },
        { label: "Advanced Features", value1: bp1.content.core_features?.filter(f => f.priority === "Advanced").length || 0, value2: bp2.content.core_features?.filter(f => f.priority === "Advanced").length || 0 },
        { label: "Future Features", value1: bp1.content.core_features?.filter(f => f.priority === "Future").length || 0, value2: bp2.content.core_features?.filter(f => f.priority === "Future").length || 0 },
      ]
    },
    {
      title: "Database",
      items: [
        { label: "Total Tables", value1: bp1.content.database_design?.length || 0, value2: bp2.content.database_design?.length || 0 },
      ]
    },
    {
      title: "API Design",
      items: [
        { label: "API Modules", value1: bp1.content.api_design?.length || 0, value2: bp2.content.api_design?.length || 0 },
        { label: "Total Endpoints", value1: bp1.content.api_design?.reduce((sum, m) => sum + (m.endpoints?.length || 0), 0) || 0, value2: bp2.content.api_design?.reduce((sum, m) => sum + (m.endpoints?.length || 0), 0) || 0 },
      ]
    },
    {
      title: "Roadmap",
      items: [
        { label: "MVP Tasks", value1: bp1.content.roadmap?.phase1_mvp?.length || 0, value2: bp2.content.roadmap?.phase1_mvp?.length || 0 },
        { label: "Expansion Tasks", value1: bp1.content.roadmap?.phase2_expansion?.length || 0, value2: bp2.content.roadmap?.phase2_expansion?.length || 0 },
        { label: "Scale Tasks", value1: bp1.content.roadmap?.phase3_scale?.length || 0, value2: bp2.content.roadmap?.phase3_scale?.length || 0 },
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="mb-8 flex items-center gap-4">
        <Link href="/dashboard/history">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <GitCompare className="h-8 w-8 text-primary" />
            Blueprint Comparison
          </h1>
          <p className="mt-1 text-muted-foreground">
            Compare two blueprints side by side
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2 mb-8">
        {[bp1, bp2].map((bp, i) => (
          <Card key={bp.id} className={`border-2 ${i === 0 ? "border-blue-500/50" : "border-green-500/50"}`}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <Badge variant={i === 0 ? "default" : "secondary"}>
                  Blueprint {i + 1}
                </Badge>
                <span className="text-sm text-muted-foreground">
                  {new Date(bp.created_at).toLocaleDateString()}
                </span>
              </div>
              <CardTitle>{bp.title}</CardTitle>
              <CardDescription className="line-clamp-2">{bp.idea}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm">{bp.content.executive_summary?.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="space-y-6">
        {comparisons.map((section) => (
          <Card key={section.title} className="border-border/50">
            <CardHeader>
              <CardTitle className="text-lg">{section.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {section.items.map((item) => (
                  <div key={item.label} className="grid grid-cols-3 items-center gap-4">
                    <div className="text-right">
                      <span className={`text-2xl font-bold ${item.value1 > item.value2 ? "text-blue-500" : item.value1 < item.value2 ? "text-muted-foreground" : ""}`}>
                        {item.value1}
                      </span>
                      {item.value1 > item.value2 && <CheckCircle2 className="inline ml-2 h-4 w-4 text-blue-500" />}
                    </div>
                    <div className="text-center">
                      <span className="text-sm text-muted-foreground">{item.label}</span>
                    </div>
                    <div className="text-left">
                      <span className={`text-2xl font-bold ${item.value2 > item.value1 ? "text-green-500" : item.value2 < item.value1 ? "text-muted-foreground" : ""}`}>
                        {item.value2}
                      </span>
                      {item.value2 > item.value1 && <CheckCircle2 className="inline ml-2 h-4 w-4 text-green-500" />}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="mt-6 border-border/50">
        <CardHeader>
          <CardTitle className="text-lg">Tech Stack Comparison</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            {[bp1, bp2].map((bp, i) => (
              <div key={bp.id} className={`p-4 rounded-lg border-2 ${i === 0 ? "border-blue-500/20 bg-blue-500/5" : "border-green-500/20 bg-green-500/5"}`}>
                <h4 className="font-medium mb-3">{bp.title}</h4>
                <div className="space-y-2">
                  {bp.content.tech_stack && Object.entries(bp.content.tech_stack).map(([key, value]) => (
                    <div key={key} className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground capitalize">{key}</span>
                      <Badge variant="outline">{value.tech}</Badge>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default function ComparePage() {
  return (
    <Suspense fallback={
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    }>
      <CompareContent />
    </Suspense>
  )
}
