"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { 
  Sparkles, ArrowLeft, Download, Copy, Check, Loader2, 
  Share2, FileText, Link2, X, Github, FileJson, FileCode
} from "lucide-react"
import Link from "next/link"
import { useEffect, useState, use } from "react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"

interface BlueprintContent {
  executive_summary: { description: string; value_propositions: string[] }
  target_users: { primary: string; secondary: string; problems_solved: string[] }
  core_features: { name: string; description: string; priority: string }[]
  website_structure: {
    public_pages: string[]
    landing_sections: {
      hero: { headline: string; subheadline: string; cta_primary: string; cta_secondary: string }
      benefits: string[]
      how_it_works: string[]
      use_cases: string[]
    }
    dashboard_structure: { navigation: string[]; widgets: string[]; primary_actions: string[] }
  }
  system_architecture: { frontend: string; backend: string; ai_layer: string; database: string; external_services: string[] }
  tech_stack: Record<string, { tech: string; reason: string }>
  database_design: { table_name: string; fields: { name: string; type: string; description: string }[]; relationships: string }[]
  api_design: { module: string; endpoints: { method: string; path: string; purpose: string; request_fields: string[]; response_fields: string[] }[] }[]
  ai_logic: { workflow: string; prompts: { name: string; template: string }[]; validation: string }
  user_flows: { name: string; steps: string[] }[]
  monetization: { free_tier: string[]; paid_tier: string[]; pricing: string }
  security: { authentication: string; data_protection: string; scalability: string }
  roadmap: { phase1_mvp: string[]; phase2_expansion: string[]; phase3_scale: string[] }
  use_cases: { title: string; description: string }[]
  pitch: string
}

interface Blueprint {
  id: string
  title: string
  idea: string
  content: BlueprintContent
  created_at: string
  share_token?: string
}

export default function BlueprintPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params)
  const [blueprint, setBlueprint] = useState<Blueprint | null>(null)
  const [loading, setLoading] = useState(true)
  const [copied, setCopied] = useState(false)
  const [shareDialogOpen, setShareDialogOpen] = useState(false)
  const [shareLoading, setShareLoading] = useState(false)
  const [shareUrl, setShareUrl] = useState("")
  const [readmeLoading, setReadmeLoading] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    async function loadBlueprint() {
      const { data: { user } } = await supabase.auth.getUser()
      
      if (!user) {
        router.push("/login")
        return
      }

      const { data, error } = await supabase
        .from("blueprints")
        .select("*")
        .eq("id", resolvedParams.id)
        .eq("user_id", user.id)
        .single()

      if (error || !data) {
        toast.error("Blueprint not found")
        router.push("/dashboard")
        return
      }

      setBlueprint(data)
      if (data.share_token) {
        setShareUrl(`${window.location.origin}/share/${data.share_token}`)
      }
      setLoading(false)
    }

    loadBlueprint()
  }, [resolvedParams.id, supabase, router])

  function copyToClipboard() {
    if (!blueprint) return
    navigator.clipboard.writeText(JSON.stringify(blueprint.content, null, 2))
    setCopied(true)
    toast.success("Blueprint copied to clipboard")
    setTimeout(() => setCopied(false), 2000)
  }

  function downloadJSON() {
    if (!blueprint) return
    const blob = new Blob([JSON.stringify(blueprint.content, null, 2)], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${blueprint.title.toLowerCase().replace(/\s+/g, "-")}-blueprint.json`
    a.click()
    URL.revokeObjectURL(url)
    toast.success("Blueprint downloaded as JSON")
  }

  async function generateReadme() {
    if (!blueprint) return
    setReadmeLoading(true)
    try {
      const response = await fetch("/api/readme", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ blueprintId: blueprint.id }),
      })
      
      if (!response.ok) throw new Error("Failed to generate README")
      
      const { readme } = await response.json()
      const blob = new Blob([readme], { type: "text/markdown" })
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = "README.md"
      a.click()
      URL.revokeObjectURL(url)
      toast.success("README.md downloaded")
    } catch {
      toast.error("Failed to generate README")
    } finally {
      setReadmeLoading(false)
    }
  }

  async function generateShareLink() {
    if (!blueprint) return
    setShareLoading(true)
    try {
      const response = await fetch("/api/share", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ blueprintId: blueprint.id }),
      })
      
      if (!response.ok) throw new Error("Failed to generate share link")
      
      const { shareToken } = await response.json()
      const url = `${window.location.origin}/share/${shareToken}`
      setShareUrl(url)
      setBlueprint({ ...blueprint, share_token: shareToken })
      toast.success("Share link generated!")
    } catch {
      toast.error("Failed to generate share link")
    } finally {
      setShareLoading(false)
    }
  }

  function copyShareLink() {
    navigator.clipboard.writeText(shareUrl)
    toast.success("Share link copied!")
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  if (!blueprint) return null

  const content = blueprint.content

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <Link href="/dashboard">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                <Sparkles className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="font-semibold">{blueprint.title}</h1>
                <p className="text-xs text-muted-foreground">
                  Created {new Date(blueprint.created_at).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Dialog open={shareDialogOpen} onOpenChange={setShareDialogOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" size="sm" className="gap-2">
                  <Share2 className="h-4 w-4" />
                  <span className="hidden sm:inline">Share</span>
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Share Blueprint</DialogTitle>
                  <DialogDescription>
                    Generate a public link to share this blueprint with others.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  {shareUrl ? (
                    <div className="flex gap-2">
                      <Input value={shareUrl} readOnly className="flex-1" />
                      <Button onClick={copyShareLink} size="icon">
                        <Copy className="h-4 w-4" />
                      </Button>
                    </div>
                  ) : (
                    <Button onClick={generateShareLink} disabled={shareLoading} className="w-full">
                      {shareLoading ? (
                        <Loader2 className="h-4 w-4 animate-spin mr-2" />
                      ) : (
                        <Link2 className="h-4 w-4 mr-2" />
                      )}
                      Generate Share Link
                    </Button>
                  )}
                </div>
              </DialogContent>
            </Dialog>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button size="sm" className="gap-2">
                  <Download className="h-4 w-4" />
                  <span className="hidden sm:inline">Export</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={downloadJSON}>
                  <FileJson className="h-4 w-4 mr-2" />
                  Export as JSON
                </DropdownMenuItem>
                <DropdownMenuItem onClick={copyToClipboard}>
                  {copied ? <Check className="h-4 w-4 mr-2" /> : <Copy className="h-4 w-4 mr-2" />}
                  Copy to Clipboard
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={generateReadme} disabled={readmeLoading}>
                  {readmeLoading ? (
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  ) : (
                    <Github className="h-4 w-4 mr-2" />
                  )}
                  Generate README.md
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-8">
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
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="tech">Tech Stack</TabsTrigger>
            <TabsTrigger value="database">Database</TabsTrigger>
            <TabsTrigger value="api">API</TabsTrigger>
            <TabsTrigger value="ai">AI Logic</TabsTrigger>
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
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Problems Solved</p>
                    <ul className="mt-2 list-disc list-inside space-y-1">
                      {content.target_users?.problems_solved?.map((problem, i) => (
                        <li key={i}>{problem}</li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>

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
            </div>

            <Card>
              <CardHeader>
                <CardTitle>User Flows</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-6 md:grid-cols-3">
                  {content.user_flows?.map((flow, i) => (
                    <div key={i}>
                      <h4 className="font-medium mb-2">{flow.name}</h4>
                      <ol className="list-decimal list-inside space-y-1 text-sm text-muted-foreground">
                        {flow.steps?.map((step, j) => (
                          <li key={j}>{step}</li>
                        ))}
                      </ol>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Use Cases</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2">
                  {content.use_cases?.map((useCase, i) => (
                    <div key={i} className="p-4 rounded-lg bg-muted/50">
                      <h4 className="font-medium">{useCase.title}</h4>
                      <p className="text-sm text-muted-foreground mt-1">{useCase.description}</p>
                    </div>
                  ))}
                </div>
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
                <div className="mt-4">
                  <p className="text-sm font-medium text-muted-foreground mb-2">External Services</p>
                  <div className="flex flex-wrap gap-2">
                    {content.system_architecture?.external_services?.map((service, i) => (
                      <Badge key={i} variant="outline">{service}</Badge>
                    ))}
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

          <TabsContent value="database" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Database Schema</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {content.database_design?.map((table, i) => (
                    <div key={i} className="p-4 rounded-lg border">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="font-mono font-medium text-primary">{table.table_name}</h4>
                        <Badge variant="outline">{table.relationships}</Badge>
                      </div>
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b">
                            <th className="text-left py-2 font-medium">Field</th>
                            <th className="text-left py-2 font-medium">Type</th>
                            <th className="text-left py-2 font-medium">Description</th>
                          </tr>
                        </thead>
                        <tbody>
                          {table.fields?.map((field, j) => (
                            <tr key={j} className="border-b border-border/50">
                              <td className="py-2 font-mono text-xs">{field.name}</td>
                              <td className="py-2"><Badge variant="secondary" className="font-mono text-xs">{field.type}</Badge></td>
                              <td className="py-2 text-muted-foreground">{field.description}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="api" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>API Endpoints</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {content.api_design?.map((module, i) => (
                    <div key={i}>
                      <h4 className="font-medium mb-4">{module.module}</h4>
                      <div className="space-y-3">
                        {module.endpoints?.map((endpoint, j) => (
                          <div key={j} className="p-4 rounded-lg border">
                            <div className="flex items-center gap-2 mb-2">
                              <Badge className={
                                endpoint.method === "GET" ? "bg-green-500" :
                                endpoint.method === "POST" ? "bg-blue-500" :
                                endpoint.method === "PUT" ? "bg-yellow-500" :
                                "bg-red-500"
                              }>{endpoint.method}</Badge>
                              <code className="text-sm font-mono">{endpoint.path}</code>
                            </div>
                            <p className="text-sm text-muted-foreground mb-2">{endpoint.purpose}</p>
                            <div className="grid gap-2 md:grid-cols-2 text-xs">
                              <div>
                                <p className="font-medium mb-1">Request</p>
                                <div className="flex flex-wrap gap-1">
                                  {endpoint.request_fields?.map((field, k) => (
                                    <Badge key={k} variant="outline" className="font-mono">{field}</Badge>
                                  ))}
                                </div>
                              </div>
                              <div>
                                <p className="font-medium mb-1">Response</p>
                                <div className="flex flex-wrap gap-1">
                                  {endpoint.response_fields?.map((field, k) => (
                                    <Badge key={k} variant="outline" className="font-mono">{field}</Badge>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="ai" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>AI Workflow</CardTitle>
              </CardHeader>
              <CardContent>
                <p>{content.ai_logic?.workflow}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>AI Prompts</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {content.ai_logic?.prompts?.map((prompt, i) => (
                    <div key={i} className="p-4 rounded-lg bg-muted/50">
                      <p className="font-medium mb-2">{prompt.name}</p>
                      <code className="text-sm block p-3 rounded bg-background border">{prompt.template}</code>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Validation</CardTitle>
              </CardHeader>
              <CardContent>
                <p>{content.ai_logic?.validation}</p>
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

            <Card>
              <CardHeader>
                <CardTitle>Monetization</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-3">
                  <div>
                    <p className="font-medium mb-2">Free Tier</p>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      {content.monetization?.free_tier?.map((feature, i) => (
                        <li key={i}>• {feature}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="font-medium mb-2">Paid Tier</p>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      {content.monetization?.paid_tier?.map((feature, i) => (
                        <li key={i}>• {feature}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="font-medium mb-2">Pricing</p>
                    <p className="text-sm text-muted-foreground">{content.monetization?.pricing}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-primary/20 bg-primary/5">
              <CardHeader>
                <CardTitle>Elevator Pitch</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg italic">&quot;{content.pitch}&quot;</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}