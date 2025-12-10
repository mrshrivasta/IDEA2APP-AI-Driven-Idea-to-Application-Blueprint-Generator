"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Header } from "@/components/landing/header"
import { Footer } from "@/components/landing/footer"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  Sparkles, Brain, Database, Code2, Layers, Shield, Rocket,
  FileText, Share2, History, GitCompare, Zap, Globe, Lock,
  Server, Cloud, Cpu, BarChart3, Users, Clock, CheckCircle2,
  ArrowRight, Lightbulb, Target, Workflow, Palette, Terminal,
  Box, Smartphone, Mail, CreditCard, Search, Filter, Download,
  Copy, Link2, MessageSquare, Bot, Settings, Bell, LineChart,
  PieChart, TrendingUp, Award, Star, Heart, Bookmark
} from "lucide-react"

const featureCategories = [
  {
    title: "Core AI Features",
    description: "Primary value-generating AI capabilities",
    features: [
      { icon: Brain, name: "Idea Understanding & Intent Analysis", desc: "AI analyzes user-entered ideas using NLP to understand domain, scope, and goals", tag: "AI" },
      { icon: FileText, name: "Structured App Blueprint Generation", desc: "Converts raw ideas into professional, structured application blueprints", tag: "AI" },
      { icon: Zap, name: "Automated Feature List Generation", desc: "Generates categorized features: MVP, Advanced, and Future features", tag: "AI" },
      { icon: Server, name: "Recommended Technology Stack", desc: "Suggests frontend, backend, database, AI, and hosting technologies", tag: "AI" },
      { icon: Database, name: "Database Schema & Entity Design", desc: "Automatically designs tables, fields, and relationships", tag: "AI" },
      { icon: Code2, name: "API Design & Endpoint Generation", desc: "Generates REST API endpoints with request/response structures", tag: "AI" },
      { icon: Palette, name: "UI/UX Screen Flow Creation", desc: "Defines all screens, navigation flow, and key UI components", tag: "AI" },
      { icon: Lock, name: "Authentication & Authorization Design", desc: "Suggests login, signup, role-based access, and security strategies", tag: "AI" },
      { icon: Layers, name: "System Architecture Explanation", desc: "Provides high-level architecture describing frontend, backend, AI, and database layers", tag: "AI" },
      { icon: Rocket, name: "Development Roadmap Generator", desc: "Produces phase-wise development plan (MVP → Scaling)", tag: "AI" },
    ]
  },
  {
    title: "User Productivity & Workflow",
    description: "Features that enhance user experience and productivity",
    features: [
      { icon: Sparkles, name: "One-Click Blueprint Generation", desc: "Generate full blueprint from a single idea input", tag: "Productivity" },
      { icon: History, name: "Blueprint History & Storage", desc: "Save and manage previously generated ideas", tag: "Storage" },
      { icon: Settings, name: "Editable Blueprint Sections", desc: "Users can refine and regenerate specific sections", tag: "Edit" },
      { icon: Download, name: "Export & Copy Options", desc: "Export blueprint as JSON, PDF, or copy sections for reuse", tag: "Export" },
      { icon: Share2, name: "Shareable Blueprint Links", desc: "Generate read-only links to share with team members", tag: "Share" },
    ]
  },
  {
    title: "Dashboard & Account",
    description: "Comprehensive user management and workspace features",
    features: [
      { icon: BarChart3, name: "User Dashboard", desc: "Central dashboard showing recent ideas, stats, and quick actions", tag: "Dashboard" },
      { icon: Shield, name: "User Authentication", desc: "Secure account access using email/password or OAuth providers", tag: "Auth" },
      { icon: Users, name: "Profile & Settings Management", desc: "Manage user details, preferences, and activity history", tag: "Settings" },
      { icon: LineChart, name: "Usage Tracking", desc: "Track number of blueprints generated, credits used, and activity", tag: "Analytics" },
      { icon: Award, name: "Role-Based Access Control", desc: "Different permissions for free vs premium users", tag: "Access" },
    ]
  },
  {
    title: "Professional Web App",
    description: "Public-facing pages and conversion features",
    features: [
      { icon: Globe, name: "Landing Page with CTA", desc: "Clear product introduction and conversion flow", tag: "Marketing" },
      { icon: Star, name: "Features Showcase Page", desc: "Detailed explanation of all AI capabilities", tag: "Marketing" },
      { icon: Workflow, name: "How It Works Page", desc: "Step-by-step explanation of the AI workflow", tag: "Marketing" },
      { icon: CreditCard, name: "Pricing Page", desc: "Free and premium plan comparison with clear CTAs", tag: "Marketing" },
      { icon: Mail, name: "Contact & Support Page", desc: "Support and feedback channel with form submission", tag: "Support" },
    ]
  },
  {
    title: "Advanced / High-Impression",
    description: "Premium features for power users",
    features: [
      { icon: GitCompare, name: "Multiple Blueprint Comparison", desc: "Compare two or more generated plans side by side", tag: "Premium" },
      { icon: Terminal, name: "AI-Generated README Generator", desc: "Generates GitHub README from blueprint automatically", tag: "Premium" },
      { icon: Clock, name: "Time & Cost Estimation", desc: "AI estimates development time and cost based on blueprint", tag: "Premium" },
      { icon: Box, name: "Wireframe Suggestions", desc: "Generates UI wireframe ideas for screens", tag: "Premium" },
      { icon: Globe, name: "Multi-Language Idea Support", desc: "Accept ideas in different languages", tag: "Future" },
    ]
  },
  {
    title: "Security & Reliability",
    description: "Enterprise-grade security features",
    features: [
      { icon: Lock, name: "Secure API Key Handling", desc: "Uses environment variables for API keys, never exposed to client", tag: "Security" },
      { icon: Shield, name: "Input Validation & Sanitization", desc: "Ensures clean and safe user input at all times", tag: "Security" },
      { icon: Filter, name: "Rate Limiting & Abuse Protection", desc: "Prevents excessive AI requests and protects against abuse", tag: "Security" },
      { icon: Users, name: "Data Privacy & User Isolation", desc: "Each user's data remains private and isolated", tag: "Privacy" },
    ]
  },
  {
    title: "Scalability & Deployment",
    description: "Built for scale from day one",
    features: [
      { icon: Layers, name: "Modular Architecture", desc: "Separates frontend, backend, and AI layers for maintainability", tag: "Architecture" },
      { icon: Cloud, name: "Cloud-Ready Deployment Design", desc: "Designed for scalable cloud deployment on Vercel, AWS, etc.", tag: "Deploy" },
      { icon: BarChart3, name: "Logging & Monitoring", desc: "Tracks system health, errors, and performance metrics", tag: "Ops" },
      { icon: Cpu, name: "Future Integration Support", desc: "Designed for integration with design and code tools", tag: "Integration" },
    ]
  }
]

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
}

export default function FeaturesPage() {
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
            initial="initial"
            animate="animate"
            variants={fadeInUp}
          >
            <Badge className="mb-6">All Features</Badge>
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
              Powerful Features for
              <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent"> Every Need</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
              IDEA2APP comes packed with over 50+ features designed to transform your ideas into implementation-ready blueprints.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Link href="/register">
                <Button size="lg" className="gap-2">
                  Get Started Free <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/#pricing">
                <Button size="lg" variant="outline">
                  View Pricing
                </Button>
              </Link>
            </div>
          </motion.div>
        </section>

        {featureCategories.map((category, categoryIndex) => (
          <section 
            key={category.title} 
            className={`py-20 ${categoryIndex % 2 === 0 ? "bg-muted/20" : ""}`}
          >
            <div className="mx-auto max-w-7xl px-6">
              <div className="mb-12 text-center">
                <h2 className="text-3xl font-bold tracking-tight">{category.title}</h2>
                <p className="mt-2 text-muted-foreground">{category.description}</p>
              </div>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {category.features.map((feature, i) => (
                  <motion.div
                    key={feature.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    viewport={{ once: true }}
                  >
                    <Card className="h-full border-border/50 transition-all hover:border-primary/30 hover:shadow-lg">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                            <feature.icon className="h-5 w-5 text-primary" />
                          </div>
                          <Badge variant="secondary" className="text-xs">{feature.tag}</Badge>
                        </div>
                        <CardTitle className="text-lg mt-4">{feature.name}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <CardDescription className="text-sm">{feature.desc}</CardDescription>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        ))}

        <section className="border-t border-border/50 py-24">
          <div className="mx-auto max-w-3xl px-6 text-center">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Ready to Transform Your Ideas?</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Join thousands of founders and developers using IDEA2APP to accelerate their product development.
            </p>
            <Link href="/register" className="mt-8 inline-block">
              <Button size="lg" className="h-12 gap-2 px-8 text-base">
                Start Building Free <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
