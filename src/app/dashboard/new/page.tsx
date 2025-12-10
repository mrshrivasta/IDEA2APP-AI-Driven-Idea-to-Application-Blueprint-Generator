"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Sparkles, Lightbulb, ArrowLeft, Loader2, Info } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"

const exampleIdeas = [
  {
    title: "AI Task Manager",
    idea: "A task management app that uses AI to automatically prioritize tasks based on deadlines, dependencies, and user behavior patterns."
  },
  {
    title: "Fitness Social Network",
    idea: "A social platform for fitness enthusiasts to share workouts, track progress, challenge friends, and connect with personal trainers."
  },
  {
    title: "Smart Recipe App",
    idea: "An app that suggests recipes based on ingredients you have, dietary restrictions, and learns your taste preferences over time."
  }
]

const tips = [
  "Describe the problem your app solves",
  "Mention your target audience",
  "Include key features you envision",
  "Be specific about unique differentiators"
]

export default function NewIdeaPage() {
  const [title, setTitle] = useState("")
  const [idea, setIdea] = useState("")
  const [generating, setGenerating] = useState(false)
  const router = useRouter()

  async function handleGenerate() {
    if (!title.trim() || !idea.trim()) {
      toast.error("Please fill in all fields")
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
      router.push(`/blueprint/${blueprint.id}`)
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to generate blueprint")
    } finally {
      setGenerating(false)
    }
  }

  function useExample(example: typeof exampleIdeas[0]) {
    setTitle(example.title)
    setIdea(example.idea)
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 flex items-center gap-4">
          <Link href="/dashboard">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold">New Blueprint</h1>
            <p className="text-muted-foreground">
              Describe your idea and we&apos;ll generate a complete blueprint
            </p>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="h-5 w-5 text-primary" />
                  Your Idea
                </CardTitle>
                <CardDescription>
                  Tell us about your startup or app concept
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Project Title</Label>
                  <Input
                    id="title"
                    placeholder="e.g., AI Task Manager, Social Fitness App"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="idea">Describe Your Idea</Label>
                  <Textarea
                    id="idea"
                    placeholder="Describe your app or startup idea in detail. What problem does it solve? Who is the target audience? What makes it unique?"
                    className="min-h-40 resize-none"
                    value={idea}
                    onChange={(e) => setIdea(e.target.value)}
                  />
                  <p className="text-xs text-muted-foreground">
                    {idea.length} characters • More detail = better blueprint
                  </p>
                </div>
                <Button 
                  onClick={handleGenerate} 
                  disabled={generating || !title.trim() || !idea.trim()} 
                  className="w-full"
                  size="lg"
                >
                  {generating ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Generating Blueprint...
                    </>
                  ) : (
                    <>
                      <Sparkles className="mr-2 h-5 w-5" />
                      Generate Blueprint
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Example Ideas</CardTitle>
                <CardDescription>
                  Click to use as a starting point
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-3">
                  {exampleIdeas.map((example, i) => (
                    <button
                      key={i}
                      onClick={() => useExample(example)}
                      className="text-left p-4 rounded-lg border border-border/50 hover:border-primary/30 hover:bg-muted/50 transition-colors"
                    >
                      <p className="font-medium">{example.title}</p>
                      <p className="text-sm text-muted-foreground line-clamp-2 mt-1">{example.idea}</p>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Info className="h-4 w-4 text-primary" />
                  Tips for Better Results
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {tips.map((tip, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <Badge variant="outline" className="mt-0.5 h-5 w-5 shrink-0 rounded-full p-0 flex items-center justify-center text-xs">
                        {i + 1}
                      </Badge>
                      {tip}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="border-primary/20 bg-primary/5">
              <CardHeader>
                <CardTitle className="text-lg">What You&apos;ll Get</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  {[
                    "Executive summary",
                    "Feature breakdown (MVP, Advanced, Future)",
                    "Tech stack recommendations",
                    "Database schema design",
                    "API endpoint specifications",
                    "UI/UX screen flows",
                    "Development roadmap",
                    "Monetization strategies"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
