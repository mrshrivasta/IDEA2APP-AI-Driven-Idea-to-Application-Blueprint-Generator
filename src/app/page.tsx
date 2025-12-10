"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Sparkles, Code2, Database, Shield, Layers, Rocket, CheckCircle2 } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Header } from "@/components/landing/header"
import { Footer } from "@/components/landing/footer"

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
}

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        <section className="relative overflow-hidden pt-32 pb-24">
          <div className="absolute inset-0 -z-10">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,oklch(0.55_0.25_280/0.3),transparent)]" />
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
          </div>
          <motion.div 
            className="mx-auto max-w-7xl px-6 text-center"
            initial="initial"
            animate="animate"
            variants={stagger}
          >
            <motion.div variants={fadeInUp} className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm text-primary">
              <Sparkles className="h-4 w-4" />
              <span>AI-Powered Blueprint Generator</span>
            </motion.div>
            <motion.h1 variants={fadeInUp} className="mx-auto max-w-4xl text-5xl font-bold leading-tight tracking-tight md:text-6xl lg:text-7xl">
              Transform Ideas into
              <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent"> Implementation-Ready </span>
              Blueprints
            </motion.h1>
            <motion.p variants={fadeInUp} className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">
              Convert your startup or app ideas into complete, professional application blueprints with architecture, database design, APIs, and deployment strategies.
            </motion.p>
            <motion.div variants={fadeInUp} className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/register">
                <Button size="lg" className="h-12 gap-2 px-8 text-base">
                  Start Building Free <Rocket className="h-5 w-5" />
                </Button>
              </Link>
              <Link href="#how-it-works">
                <Button variant="outline" size="lg" className="h-12 px-8 text-base">
                  See How It Works
                </Button>
              </Link>
            </motion.div>
            <motion.div variants={fadeInUp} className="mt-16">
              <div className="relative mx-auto max-w-4xl overflow-hidden rounded-2xl border border-border/50 bg-card shadow-2xl shadow-primary/10">
                <div className="flex items-center gap-2 border-b border-border bg-muted/30 px-4 py-3">
                  <div className="h-3 w-3 rounded-full bg-destructive/60" />
                  <div className="h-3 w-3 rounded-full bg-yellow-500/60" />
                  <div className="h-3 w-3 rounded-full bg-green-500/60" />
                  <span className="ml-2 text-xs text-muted-foreground">IDEA2APP Blueprint Generator</span>
                </div>
                <div className="p-6 md:p-8">
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                        <Code2 className="h-4 w-4 text-primary" />
                      </div>
                      <div className="flex-1 space-y-1">
                        <p className="text-sm font-medium">Your Idea</p>
                        <div className="rounded-lg border border-border bg-background p-3 text-sm text-muted-foreground">
                          &quot;Build an AI platform that converts startup ideas into complete blueprints&quot;
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-center py-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary animate-pulse">
                        <Sparkles className="h-4 w-4 text-primary-foreground" />
                      </div>
                    </div>
                    <div className="grid gap-3 md:grid-cols-3">
                      {["System Architecture", "Database Design", "API Endpoints"].map((item, i) => (
                        <div key={i} className="rounded-lg border border-border/50 bg-muted/30 p-3">
                          <p className="text-xs font-medium text-primary">{item}</p>
                          <div className="mt-2 space-y-1">
                            {[1, 2, 3].map((j) => (
                              <div key={j} className="h-2 rounded-full bg-border" style={{ width: `${70 + j * 10}%` }} />
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </section>

        <section id="features" className="border-t border-border/50 bg-muted/20 py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Everything You Need to Build</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Comprehensive blueprints that cover every aspect of your application
              </p>
            </div>
            <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[
                { icon: Layers, title: "System Architecture", desc: "Complete high-level architecture with frontend, backend, AI, and infrastructure layers" },
                { icon: Database, title: "Database Design", desc: "Detailed entity relationships, schemas, and indexing strategies for optimal performance" },
                { icon: Code2, title: "API Design", desc: "RESTful API endpoints with request/response schemas and authentication flows" },
                { icon: Sparkles, title: "AI Integration", desc: "Prompt engineering strategies, model selection, and output validation workflows" },
                { icon: Shield, title: "Security & Auth", desc: "JWT authentication, role-based access control, and security best practices" },
                { icon: Rocket, title: "Deployment Guide", desc: "Infrastructure recommendations, scaling strategies, and CI/CD pipelines" },
              ].map((feature, i) => (
                <Card key={i} className="group relative overflow-hidden border-border/50 bg-card/50 transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5">
                  <CardContent className="p-6">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 transition-colors group-hover:bg-primary/20">
                      <feature.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold">{feature.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{feature.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="how-it-works" className="border-t border-border/50 py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">How It Works</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Three simple steps to transform your idea into a blueprint
              </p>
            </div>
            <div className="mt-16 grid gap-8 md:grid-cols-3">
              {[
                { step: "01", title: "Describe Your Idea", desc: "Enter your startup or app concept. Be as detailed or brief as you like." },
                { step: "02", title: "AI Generates Blueprint", desc: "Our AI analyzes your idea and creates a comprehensive implementation plan." },
                { step: "03", title: "Export & Build", desc: "Download your blueprint in multiple formats and start building immediately." },
              ].map((item, i) => (
                <div key={i} className="relative">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-2xl font-bold text-primary-foreground">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                  <p className="mt-2 text-muted-foreground">{item.desc}</p>
                  {i < 2 && (
                    <div className="absolute right-0 top-7 hidden h-0.5 w-full -translate-y-1/2 bg-gradient-to-r from-primary/50 to-transparent md:block" style={{ left: "80px", width: "calc(100% - 80px)" }} />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="pricing" className="border-t border-border/50 bg-muted/20 py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Simple, Transparent Pricing</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Start free and upgrade as you grow
              </p>
            </div>
            <div className="mt-16 grid gap-8 md:grid-cols-3">
              {[
                { name: "Free", price: "$0", period: "forever", features: ["3 blueprints/month", "Basic sections", "PDF export", "Community support"], cta: "Get Started", popular: false },
                { name: "Pro", price: "$19", period: "/month", features: ["Unlimited blueprints", "All sections included", "Multiple export formats", "Priority support", "API access"], cta: "Start Pro Trial", popular: true },
                { name: "Enterprise", price: "Custom", period: "", features: ["Custom integrations", "Team collaboration", "Dedicated support", "SSO & advanced security", "Custom AI training"], cta: "Contact Sales", popular: false },
              ].map((plan, i) => (
                <Card key={i} className={`relative overflow-hidden border-border/50 ${plan.popular ? "border-primary shadow-xl shadow-primary/10" : ""}`}>
                  {plan.popular && (
                    <div className="absolute right-4 top-4 rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
                      Most Popular
                    </div>
                  )}
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold">{plan.name}</h3>
                    <div className="mt-4 flex items-baseline gap-1">
                      <span className="text-4xl font-bold">{plan.price}</span>
                      <span className="text-muted-foreground">{plan.period}</span>
                    </div>
                    <ul className="mt-6 space-y-3">
                      {plan.features.map((feature, j) => (
                        <li key={j} className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-primary" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Link href="/register" className="block mt-8">
                      <Button className="w-full" variant={plan.popular ? "default" : "outline"}>
                        {plan.cta}
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-border/50 py-24">
          <div className="mx-auto max-w-3xl px-6 text-center">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Ready to Build Your Next Big Idea?</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Join thousands of founders and developers who use IDEA2APP to accelerate their product development.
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