"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Header } from "@/components/landing/header"
import { Footer } from "@/components/landing/footer"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  Sparkles, ArrowRight, Target, Heart, Zap, Users,
  Globe, Award, Rocket, CheckCircle2, Timer, BarChart3, Shield, Cpu
} from "lucide-react"

const values = [
  {
    icon: Zap,
    title: "Speed",
    description: "We believe in rapid iteration. Transform ideas to blueprints in minutes, not weeks."
  },
  {
    icon: Target,
    title: "Precision",
    description: "Every blueprint is comprehensive and actionable, designed for immediate implementation."
  },
  {
    icon: Heart,
    title: "Empowerment",
    description: "We democratize software architecture, making it accessible to everyone."
  },
  {
    icon: Users,
    title: "Community",
    description: "Built by developers, for developers. We listen and continuously improve."
  }
]

const stats = [
  { value: "10,000+", label: "Blueprints Generated" },
  { value: "5,000+", label: "Happy Users" },
  { value: "50+", label: "Countries" },
  { value: "99.9%", label: "Uptime" }
]

const performanceFeatures = [
  {
    icon: Timer,
    title: "Real-time Generation",
    description: "Watch your blueprint come to life with live streaming as AI generates each section instantly."
  },
  {
    icon: BarChart3,
    title: "Progress Analytics",
    description: "Track your blueprint generation history and measure productivity improvements over time."
  },
  {
    icon: Shield,
    title: "Secure Processing",
    description: "Enterprise-grade security with encrypted data processing and secure API communications."
  },
  {
    icon: Cpu,
    title: "Smart Caching",
    description: "Intelligent caching system reduces load times and improves response speed for repeat queries."
  }
]

export default function AboutPage() {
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
            <Badge className="mb-6">About Us</Badge>
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
              Building the Future of
              <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent"> Product Development</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
              We&apos;re on a mission to democratize software architecture and make professional-grade planning accessible to everyone.
            </p>
          </motion.div>
        </section>

        <section className="py-20 bg-muted/20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid gap-12 lg:grid-cols-2 items-center">
              <div>
                <h2 className="text-3xl font-bold">Our Story</h2>
                <div className="mt-6 space-y-4 text-muted-foreground">
                  <p>
                    IDEA2APP was born from a simple observation: too many great ideas never become reality because the technical planning phase is overwhelming.
                  </p>
                  <p>
                    Our founders, experienced software architects, spent countless hours helping startups and enterprises plan their applications. They realized that much of this work could be automated with AI.
                  </p>
                  <p>
                    What started as a hackathon project has evolved into a platform used by thousands of developers, founders, and product teams worldwide.
                  </p>
                  <p>
                    Today, IDEA2APP generates comprehensive application blueprints in minutes, saving weeks of planning time and helping teams start building faster than ever before.
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <Card className="text-center border-border/50">
                      <CardContent className="pt-6">
                        <p className="text-4xl font-bold text-primary">{stat.value}</p>
                        <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold">Our Values</h2>
              <p className="mt-4 text-muted-foreground">The principles that guide everything we do</p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {values.map((value, i) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-full border-border/50 text-center">
                    <CardHeader>
                      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                        <value.icon className="h-6 w-6 text-primary" />
                      </div>
                      <CardTitle className="mt-4">{value.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription>{value.description}</CardDescription>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-muted/20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="text-center mb-12">
              <Badge className="mb-4">Performance</Badge>
              <h2 className="text-3xl font-bold">Built for Speed & Efficiency</h2>
              <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
                We&apos;ve optimized every aspect of IDEA2APP to help you work faster and smarter
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {performanceFeatures.map((feature, i) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-full border-border/50 hover:border-primary/50 transition-colors">
                    <CardHeader>
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-primary/5">
                        <feature.icon className="h-6 w-6 text-primary" />
                      </div>
                      <CardTitle className="mt-4 text-lg">{feature.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription>{feature.description}</CardDescription>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-border/50 py-24 bg-muted/20">
          <div className="mx-auto max-w-3xl px-6 text-center">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Start Building Today</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Join thousands of developers and founders who are transforming their ideas into reality with IDEA2APP.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/register">
                <Button size="lg" className="h-12 gap-2 px-8 text-base">
                  Get Started <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="h-12 px-8 text-base">
                  Contact Us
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