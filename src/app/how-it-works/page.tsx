"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Header } from "@/components/landing/header"
import { Footer } from "@/components/landing/footer"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  Sparkles, ArrowRight, Lightbulb, Brain, FileText, Rocket,
  CheckCircle2, Code2, Database, Layers, Shield, Zap, Clock,
  Download, Share2, Users, Terminal, Palette
} from "lucide-react"

const steps = [
  {
    number: "01",
    title: "Enter Your Idea",
    description: "Simply describe your startup or app concept in plain language. Be as detailed or brief as you like - our AI understands context.",
    icon: Lightbulb,
    details: [
      "Natural language input - no technical jargon required",
      "Support for any type of application idea",
      "Examples and templates to guide you",
      "Multi-language support coming soon"
    ]
  },
  {
    number: "02",
    title: "AI Analyzes & Processes",
    description: "Our advanced AI engine analyzes your idea, understanding the domain, scope, target users, and business requirements.",
    icon: Brain,
    details: [
      "NLP-powered intent understanding",
      "Domain and industry classification",
      "Competitive landscape analysis",
      "Problem-solution mapping"
    ]
  },
  {
    number: "03",
    title: "Blueprint Generation",
    description: "The AI generates a comprehensive blueprint covering architecture, database design, APIs, UI flows, and more.",
    icon: FileText,
    details: [
      "System architecture design",
      "Database schema generation",
      "API endpoint mapping",
      "Security recommendations"
    ]
  },
  {
    number: "04",
    title: "Review & Customize",
    description: "Review the generated blueprint, make edits to specific sections, and regenerate parts as needed.",
    icon: Palette,
    details: [
      "Section-by-section editing",
      "AI-powered regeneration",
      "Version history tracking",
      "Collaborative editing"
    ]
  },
  {
    number: "05",
    title: "Export & Build",
    description: "Export your blueprint in multiple formats and start building with a clear roadmap and specifications.",
    icon: Rocket,
    details: [
      "JSON, PDF, and Markdown export",
      "GitHub README generation",
      "Shareable links",
      "Team collaboration"
    ]
  }
]

const blueprintSections = [
  { icon: Layers, title: "System Architecture", desc: "Complete high-level design with frontend, backend, AI, and infrastructure layers" },
  { icon: Database, title: "Database Design", desc: "Entity relationships, schemas, indexes, and data models" },
  { icon: Code2, title: "API Specification", desc: "RESTful endpoints with request/response schemas" },
  { icon: Palette, title: "UI/UX Flows", desc: "Screen designs, navigation, and user journey maps" },
  { icon: Shield, title: "Security Plan", desc: "Authentication, authorization, and data protection strategies" },
  { icon: Rocket, title: "Development Roadmap", desc: "Phase-wise development plan from MVP to scale" },
  { icon: Terminal, title: "Tech Stack", desc: "Recommended technologies with justifications" },
  { icon: Users, title: "User Personas", desc: "Target audience profiles and use cases" },
]

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-24">
        <section className="relative overflow-hidden py-20">
          <div className="absolute inset-0 -z-10">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,oklch(0.55_0.25_280/0.3),transparent)]" />
          </div>
          <motion.div 
            className="mx-auto max-w-7xl px-6 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Badge className="mb-6">How It Works</Badge>
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
              From Idea to Blueprint in
              <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent"> Minutes</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
              Our AI-powered platform transforms your raw ideas into implementation-ready blueprints through a simple 5-step process.
            </p>
          </motion.div>
        </section>

        <section className="py-20 bg-muted/20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="space-y-24">
              {steps.map((step, index) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  viewport={{ once: true }}
                  className={`flex flex-col gap-8 lg:flex-row lg:items-center ${index % 2 === 1 ? "lg:flex-row-reverse" : ""}`}
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-3xl font-bold text-primary-foreground">
                        {step.number}
                      </div>
                      <div className="h-12 w-12 flex items-center justify-center rounded-xl bg-primary/10">
                        <step.icon className="h-6 w-6 text-primary" />
                      </div>
                    </div>
                    <h2 className="text-3xl font-bold">{step.title}</h2>
                    <p className="mt-4 text-lg text-muted-foreground">{step.description}</p>
                    <ul className="mt-6 space-y-3">
                      {step.details.map((detail, i) => (
                        <li key={i} className="flex items-center gap-3">
                          <CheckCircle2 className="h-5 w-5 text-primary" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex-1">
                    <Card className="border-border/50 bg-card/50 overflow-hidden">
                      <CardContent className="p-8">
                        <div className="aspect-video rounded-lg bg-muted/50 flex items-center justify-center">
                          <step.icon className="h-24 w-24 text-primary/20" />
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight">What You Get in Your Blueprint</h2>
              <p className="mt-4 text-muted-foreground">Every blueprint includes comprehensive documentation for all aspects of your application</p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {blueprintSections.map((section, i) => (
                <motion.div
                  key={section.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-full border-border/50 hover:border-primary/30 transition-colors">
                    <CardHeader>
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 mb-4">
                        <section.icon className="h-5 w-5 text-primary" />
                      </div>
                      <CardTitle className="text-lg">{section.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription>{section.desc}</CardDescription>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-muted/20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid gap-12 lg:grid-cols-2 items-center">
              <div>
                <Badge className="mb-4">Example</Badge>
                <h2 className="text-3xl font-bold">See It In Action</h2>
                <p className="mt-4 text-muted-foreground">
                  Here&apos;s an example of how IDEA2APP transforms a simple idea into a comprehensive blueprint.
                </p>
                <div className="mt-8 p-6 rounded-lg border border-border bg-card">
                  <p className="text-sm font-medium text-muted-foreground mb-2">Input Idea:</p>
                  <p className="text-lg">&quot;Build an AI platform that helps developers convert startup ideas into technical blueprints&quot;</p>
                </div>
              </div>
              <div>
                <Card className="border-primary/20">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Sparkles className="h-5 w-5 text-primary" />
                      Generated Blueprint Preview
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {[
                      { label: "Architecture", value: "Next.js + Supabase + OpenAI" },
                      { label: "Database Tables", value: "5 core tables designed" },
                      { label: "API Endpoints", value: "12 RESTful endpoints" },
                      { label: "UI Screens", value: "8 pages mapped" },
                      { label: "Dev Timeline", value: "4-6 weeks estimated" },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                        <span className="text-sm text-muted-foreground">{item.label}</span>
                        <span className="font-medium">{item.value}</span>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-border/50 py-24">
          <div className="mx-auto max-w-3xl px-6 text-center">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Ready to Transform Your Idea?</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Get started in seconds and receive your first blueprint in minutes.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/register">
                <Button size="lg" className="h-12 gap-2 px-8 text-base">
                  Start Building Free <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link href="/features">
                <Button size="lg" variant="outline" className="h-12 px-8 text-base">
                  View All Features
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
