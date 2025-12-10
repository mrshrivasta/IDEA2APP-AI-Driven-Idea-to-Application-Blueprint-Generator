"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Sparkles, Plus, FileText, Clock, Loader2, Trash2, Menu, Code2, Zap, TrendingUp, Keyboard, Download, Lightbulb } from "lucide-react"
import Link from "next/link"
import { useEffect, useState, useCallback } from "react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { DashboardSidebar } from "@/components/dashboard/sidebar"
import { Badge } from "@/components/ui/badge"

interface Blueprint {
  id: string
  title: string
  idea: string
  status: string
  created_at: string
}

interface Profile {
  id: string
  email: string
  full_name: string
  credits: number
  plan: string
}

const productivityTips = [
  "Be specific about your target audience when describing your idea",
  "Include key features you want in your application",
  "Mention any integrations or APIs you need",
  "Describe the problem your app solves clearly",
  "Add details about monetization if applicable"
]

export default function DashboardPage() {
  const [blueprints, setBlueprints] = useState<Blueprint[]>([])
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)
  const [generating, setGenerating] = useState(false)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [title, setTitle] = useState("")
  const [idea, setIdea] = useState("")
  const [currentTip, setCurrentTip] = useState(0)
  const router = useRouter()
  const supabase = createClient()

  const openNewBlueprintDialog = useCallback(() => {
    setDialogOpen(true)
  }, [])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "n") {
        e.preventDefault()
        openNewBlueprintDialog()
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [openNewBlueprintDialog])

  useEffect(() => {
    const tipInterval = setInterval(() => {
      setCurrentTip((prev) => (prev + 1) % productivityTips.length)
    }, 8000)
    return () => clearInterval(tipInterval)
  }, [])

  useEffect(() => {
    async function loadData() {
      const { data: { user } } = await supabase.auth.getUser()
      
      if (!user) {
        router.push("/login")
        return
      }

      const { data: profileData } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single()

      if (profileData) {
        setProfile(profileData)
      } else {
        const { data: newProfile } = await supabase
          .from("profiles")
          .insert({
            id: user.id,
            email: user.email,
            full_name: user.user_metadata?.full_name || "",
          })
          .select()
          .single()
        setProfile(newProfile)
      }

      const { data: blueprintsData } = await supabase
        .from("blueprints")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })

      setBlueprints(blueprintsData || [])
      setLoading(false)
    }

    loadData()
  }, [supabase, router])

  function calculateStreak() {
    if (blueprints.length === 0) return 0
    let streak = 0
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    
    const sortedDates = [...new Set(
      blueprints.map(b => {
        const d = new Date(b.created_at)
        d.setHours(0, 0, 0, 0)
        return d.getTime()
      })
    )].sort((a, b) => b - a)

    for (let i = 0; i < sortedDates.length; i++) {
      const expectedDate = new Date(today)
      expectedDate.setDate(expectedDate.getDate() - i)
      if (sortedDates[i] === expectedDate.getTime()) {
        streak++
      } else {
        break
      }
    }
    return streak
  }

  async function handleSignOut() {
    await supabase.auth.signOut()
    router.push("/")
    router.refresh()
  }

  async function handleGenerate() {
    if (!title.trim() || !idea.trim()) {
      toast.error("Please fill in all fields")
      return
    }

    if (profile && profile.credits <= 0 && profile.plan === "free") {
      toast.error("No credits remaining. Upgrade to Pro for unlimited blueprints.")
      return
    }

    setGenerating(true)

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, idea }),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || "Failed to generate blueprint")
      }

      const { blueprint } = await response.json()
      
      toast.success("Blueprint generated!")
      setDialogOpen(false)
      setTitle("")
      setIdea("")
      router.push(`/blueprint/${blueprint.id}`)
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to generate blueprint")
    } finally {
      setGenerating(false)
    }
  }

  async function handleDelete(id: string) {
    const { error } = await supabase.from("blueprints").delete().eq("id", id)
    if (error) {
      toast.error("Failed to delete blueprint")
      return
    }
    setBlueprints(blueprints.filter(b => b.id !== id))
    toast.success("Blueprint deleted")
  }

  function handleExportAll() {
    if (blueprints.length === 0) {
      toast.error("No blueprints to export")
      return
    }
    const exportData = blueprints.map(b => ({
      title: b.title,
      idea: b.idea,
      created_at: b.created_at
    }))
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `blueprints-${new Date().toISOString().split("T")[0]}.json`
    a.click()
    URL.revokeObjectURL(url)
    toast.success("Blueprints exported!")
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  const streak = calculateStreak()

  return (
    <div className="min-h-screen bg-background p-6 pb-16">
      <div className="mb-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="md:hidden">
                <Menu className="h-4 w-4" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="p-0 w-64">
              <DashboardSidebar isAdmin={profile?.plan === "admin"} />
            </SheetContent>
          </Sheet>
          <div>
            <h1 className="text-3xl font-bold">Overview</h1>
            <p className="mt-1 text-muted-foreground">Welcome back, {profile?.full_name}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
           <div className="hidden md:block text-sm text-muted-foreground">
              {profile?.plan === "free" ? (
                <span>{profile.credits} credits left</span>
              ) : (
                <span className="text-primary font-medium">Pro Plan</span>
              )}
            </div>
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                <span className="hidden sm:inline">New Blueprint</span>
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-lg">
              <DialogHeader>
                <DialogTitle>Create New Blueprint</DialogTitle>
                <DialogDescription>
                  Describe your idea and our AI will generate a complete implementation blueprint.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Project Title</Label>
                  <Input
                    id="title"
                    placeholder="e.g., AI Task Manager"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="idea">Your Idea</Label>
                  <Textarea
                    id="idea"
                    placeholder="Describe your app or startup idea in detail. What problem does it solve? Who is the target audience?"
                    className="min-h-32"
                    value={idea}
                    onChange={(e) => setIdea(e.target.value)}
                  />
                </div>
              </div>
              <Button onClick={handleGenerate} disabled={generating} className="w-full">
                {generating ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating Blueprint...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Generate Blueprint
                  </>
                )}
              </Button>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card className="border-border/50">
          <CardHeader className="pb-2">
            <CardDescription>Total Blueprints</CardDescription>
            <CardTitle className="text-3xl">{blueprints.length}</CardTitle>
          </CardHeader>
        </Card>
        <Card className="border-border/50">
          <CardHeader className="pb-2">
            <CardDescription>This Month</CardDescription>
            <CardTitle className="text-3xl">
              {blueprints.filter(b => {
                const date = new Date(b.created_at)
                const now = new Date()
                return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear()
              }).length}
            </CardTitle>
          </CardHeader>
        </Card>
        <Card className="border-border/50">
          <CardHeader className="pb-2">
            <CardDescription className="flex items-center gap-1">
              <Zap className="h-3 w-3 text-amber-500" /> Streak
            </CardDescription>
            <CardTitle className="text-3xl">{streak} {streak === 1 ? "day" : "days"}</CardTitle>
          </CardHeader>
        </Card>
        <Card className="border-border/50">
          <CardHeader className="pb-2">
            <CardDescription>Plan</CardDescription>
            <CardTitle className="text-3xl capitalize">{profile?.plan || "Free"}</CardTitle>
          </CardHeader>
        </Card>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <Card className="border-border/50 bg-gradient-to-br from-primary/5 to-transparent">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <Keyboard className="h-4 w-4" /> Quick Actions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span>New Blueprint</span>
              <Badge variant="secondary" className="font-mono text-xs">Ctrl + N</Badge>
            </div>
            <Button variant="outline" size="sm" className="w-full gap-2" onClick={handleExportAll}>
              <Download className="h-4 w-4" /> Export All Blueprints
            </Button>
          </CardContent>
        </Card>
        
        <Card className="border-border/50 bg-gradient-to-br from-amber-500/5 to-transparent">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <Lightbulb className="h-4 w-4 text-amber-500" /> Productivity Tip
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground animate-fade-in">
              {productivityTips[currentTip]}
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="mt-8">
        <h2 className="mb-4 text-xl font-semibold">Your Blueprints</h2>
        {blueprints.length === 0 ? (
          <Card className="border-border/50 border-dashed">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <FileText className="h-12 w-12 text-muted-foreground/50" />
              <p className="mt-4 text-lg font-medium">No blueprints yet</p>
              <p className="mt-1 text-sm text-muted-foreground">Create your first blueprint to get started</p>
              <Button className="mt-4" onClick={() => setDialogOpen(true)}>
                <Plus className="mr-2 h-4 w-4" />
                Create Blueprint
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {blueprints.map((blueprint) => (
              <Card key={blueprint.id} className="group relative border-border/50 transition-all hover:border-primary/30 hover:shadow-lg">
                <Link href={`/blueprint/${blueprint.id}`}>
                  <CardHeader>
                    <CardTitle className="line-clamp-1">{blueprint.title}</CardTitle>
                    <CardDescription className="line-clamp-2">{blueprint.idea}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      {new Date(blueprint.created_at).toLocaleDateString()}
                    </div>
                  </CardContent>
                </Link>
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-2 top-2 opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={(e) => {
                    e.preventDefault()
                    handleDelete(blueprint.id)
                  }}
                >
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </Card>
            ))}
          </div>
        )}
      </div>

      <div className="mt-8 pt-4 border-t border-border/50 text-center text-xs text-muted-foreground">
        <div className="flex items-center justify-center gap-2">
          <Code2 className="h-3 w-3 text-primary" />
          <span>Developed By</span>
          <span className="font-semibold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
            Karanam Shrivasta
          </span>
        </div>
      </div>
    </div>
  )
}