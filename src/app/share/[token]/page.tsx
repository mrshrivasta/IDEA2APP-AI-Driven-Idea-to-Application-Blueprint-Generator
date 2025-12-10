"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Sparkles, Loader2, Lock, ArrowRight } from "lucide-react"
import Link from "next/link"
import { useEffect, useState, use } from "react"
import { createClient } from "@/lib/supabase/client"
import { Header } from "@/components/landing/header"
import { Footer } from "@/components/landing/footer"

interface BlueprintContent {
  executive_summary: { description: string; value_propositions: string[] }
  target_users: { primary: string; secondary: string; problems_solved: string[] }
  core_features: { name: string; description: string; priority: string }[]
  system_architecture: { frontend: string; backend: string; ai_layer: string; database: string; external_services: string[] }
  tech_stack: Record<string, { tech: string; reason: string }>
  roadmap: { phase1_mvp: string[]; phase2_expansion: string[]; phase3_scale: string[] }
  pitch: string
}

interface Blueprint {
  id: string
  title: string
  idea: string
  content: BlueprintContent
  created_at: string
}

export default function SharedBlueprintPage({ params }: { params: Promise<{ token: string }> }) {
  const resolvedParams = use(params)
  const [blueprint, setBlueprint] = useState<Blueprint | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const supabase = createClient()

  useEffect(() => {
    async function loadBlueprint() {
      const { data, error } = await supabase
        .from("blueprints")
        .select("id, title, idea, content, created_at")
        .eq("share_token", resolvedParams.token)
        .single()

      if (error || !data) {
        setError(true)
        setLoading(false)
        return
      }

      setBlueprint(data)
      setLoading(false)
    }

    loadBlueprint()
  }, [resolvedParams.token, supabase])

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  if (error || !blueprint) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="flex flex-col items-center justify-center min-h-[80vh] px-6">
          <Lock className="h-16 w-16 text-muted-foreground mb-4" />
          <h1 className="text-2xl font-bold mb-2">Blueprint Not Found</h1>
          <p className="text-muted-foreground mb-8">This blueprint doesn&apos;t exist or the link has expired.</p>
          <Link href="/register">
            <Button className="gap-2">
              Create Your Own Blueprint <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </main>
        <Footer />
      </div>
    )
  }

  const content = blueprint.content

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-24 pb-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-8 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary">
              <Sparkles className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <Badge className="mb-1">Shared Blueprint</Badge>
              <h1 className="text-3xl font-bold">{blueprint.title}</h1>
              <p className="text-muted-foreground">
                Created {new Date(blueprint.created_at).toLocaleDateString()}
              </p>
            </div>
          </div>

          <Card className="mb-8 border-primary/20 bg-primary/5">
            <CardHeader>
              <CardTitle>Executive Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg">{content.executive_summary?.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {content.executive_summary?.value_propositions?.map((prop, i) => (
                  <Badge key={i} variant="secondary">{prop}</Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="tech">Tech Stack</TabsTrigger>
              <TabsTrigger value="features">Features</TabsTrigger>
              <TabsTrigger value="roadmap">Roadmap</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Target Users</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Primary</p>
                      <p>{content.target_users?.primary}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Secondary</p>
                      <p>{content.target_users?.secondary}</p>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Problems Solved</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {content.target_users?.problems_solved?.map((problem, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                          {problem}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
              <Card className="border-primary/20 bg-primary/5">
                <CardHeader>
                  <CardTitle>Elevator Pitch</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-lg italic">&quot;{content.pitch}&quot;</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="tech" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>System Architecture</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="p-4 rounded-lg bg-muted/50">
                      <p className="text-sm font-medium text-muted-foreground">Frontend</p>
                      <p>{content.system_architecture?.frontend}</p>
                    </div>
                    <div className="p-4 rounded-lg bg-muted/50">
                      <p className="text-sm font-medium text-muted-foreground">Backend</p>
                      <p>{content.system_architecture?.backend}</p>
                    </div>
                    <div className="p-4 rounded-lg bg-muted/50">
                      <p className="text-sm font-medium text-muted-foreground">AI Layer</p>
                      <p>{content.system_architecture?.ai_layer}</p>
                    </div>
                    <div className="p-4 rounded-lg bg-muted/50">
                      <p className="text-sm font-medium text-muted-foreground">Database</p>
                      <p>{content.system_architecture?.database}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Tech Stack</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {content.tech_stack && Object.entries(content.tech_stack).map(([key, value]) => (
                      <div key={key} className="p-4 rounded-lg border">
                        <p className="text-sm font-medium text-muted-foreground capitalize">{key}</p>
                        <p className="font-medium mt-1">{value.tech}</p>
                        <p className="text-sm text-muted-foreground mt-1">{value.reason}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="features" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Core Features</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {content.core_features?.map((feature, i) => (
                      <div key={i} className="flex items-start justify-between gap-4 p-3 rounded-lg bg-muted/50">
                        <div>
                          <p className="font-medium">{feature.name}</p>
                          <p className="text-sm text-muted-foreground">{feature.description}</p>
                        </div>
                        <Badge variant={feature.priority === "MVP" ? "default" : feature.priority === "Advanced" ? "secondary" : "outline"}>
                          {feature.priority}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="roadmap" className="space-y-6">
              <div className="grid gap-6 md:grid-cols-3">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Badge>Phase 1</Badge>
                      MVP
                    </CardTitle>
                    <CardDescription>2-4 weeks</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {content.roadmap?.phase1_mvp?.map((task, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm">
                          <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                          {task}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Badge variant="secondary">Phase 2</Badge>
                      Expansion
                    </CardTitle>
                    <CardDescription>1-2 months</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {content.roadmap?.phase2_expansion?.map((task, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm">
                          <div className="h-1.5 w-1.5 rounded-full bg-secondary" />
                          {task}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Badge variant="outline">Phase 3</Badge>
                      Scale
                    </CardTitle>
                    <CardDescription>3+ months</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {content.roadmap?.phase3_scale?.map((task, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm">
                          <div className="h-1.5 w-1.5 rounded-full bg-muted-foreground" />
                          {task}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>

          <Card className="mt-12 border-primary/20">
            <CardContent className="flex flex-col md:flex-row items-center justify-between gap-6 py-8">
              <div>
                <h3 className="text-xl font-bold mb-2">Create Your Own Blueprint</h3>
                <p className="text-muted-foreground">Turn your ideas into implementation-ready plans with IDEA2APP</p>
              </div>
              <Link href="/register">
                <Button size="lg" className="gap-2">
                  Get Started Free <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  )
}
