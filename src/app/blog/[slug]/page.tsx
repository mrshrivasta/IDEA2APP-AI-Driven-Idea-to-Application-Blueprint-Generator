"use client"

import { Header } from "@/components/landing/header"
import { Footer } from "@/components/landing/footer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Calendar, Clock, User, Facebook, Twitter, Linkedin, Share2 } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"
import { useParams } from "next/navigation"

// Mock data - would normally come from an API/database
const POSTS: Record<string, any> = {
  "1": {
    title: "How to Validate Your Startup Idea in 24 Hours",
    content: `
      <p>Validating a startup idea doesn't have to take months. In fact, you can get significant signal in just 24 hours if you focus on the right things.</p>
      
      <h3>1. The Mom Test</h3>
      <p>Talk to people about their life, not your idea. Ask about specific past events, not future opinions. If they tell you "that sounds like a good idea", you've failed the test.</p>
      
      <h3>2. Landing Page Smoke Test</h3>
      <p>Build a simple landing page describing your value proposition. Use tools like Carrd or Framer. Run $50 of ads to it. See if people click "Sign Up".</p>
      
      <h3>3. Pre-sales</h3>
      <p>The ultimate validation is money. Can you get someone to pay you before the product exists? Even a deposit of $1 counts infinitely more than 100 people saying they "would buy it".</p>
      
      <h3>Conclusion</h3>
      <p>Don't build until you've validated. The goal is to learn, not to sell. At least not yet.</p>
    `,
    author: "Alex Chen",
    date: "Mar 15, 2024",
    readTime: "5 min read",
    category: "Startup Strategy",
    image: "bg-blue-500/10"
  },
  "2": {
    title: "The Ultimate Guide to Technical Architecture",
    content: "<p>Content for technical architecture...</p>",
    author: "Sarah Jones",
    date: "Mar 12, 2024",
    readTime: "8 min read",
    category: "Technical Guide",
    image: "bg-purple-500/10"
  }
  // ... other posts would go here
}

export default function BlogPostPage() {
  const params = useParams()
  const id = typeof params.slug === 'string' ? params.slug : '1' // default to 1 if not found or array
  const post = POSTS[id] || POSTS["1"]

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-32 pb-24">
        <article className="mx-auto max-w-3xl px-6">
          <Link href="/blog">
            <Button variant="ghost" size="sm" className="mb-8 gap-2 pl-0 hover:pl-2 transition-all">
              <ArrowLeft className="h-4 w-4" /> Back to Blog
            </Button>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="mb-6 flex items-center gap-3">
              <Badge variant="secondary" className="rounded-full px-3 py-1">
                {post.category}
              </Badge>
              <span className="text-sm text-muted-foreground">{post.readTime}</span>
            </div>

            <h1 className="mb-6 text-4xl font-bold leading-tight tracking-tight md:text-5xl">
              {post.title}
            </h1>

            <div className="mb-12 flex items-center justify-between border-b border-border/50 pb-8">
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <User className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="font-medium">{post.author}</div>
                  <div className="text-sm text-muted-foreground">{post.date}</div>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="ghost" size="icon" className="rounded-full">
                  <Share2 className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <Twitter className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <Linkedin className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div 
              className="prose prose-lg dark:prose-invert max-w-none"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </motion.div>
        </article>
      </main>

      <Footer />
    </div>
  )
}
