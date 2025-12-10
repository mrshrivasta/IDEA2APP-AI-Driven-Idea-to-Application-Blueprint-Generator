"use client"

import { Header } from "@/components/landing/header"
import { Footer } from "@/components/landing/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Calendar, Clock, User, ArrowRight } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"

const BLOG_POSTS = [
  {
    id: 1,
    title: "How to Validate Your Startup Idea in 24 Hours",
    excerpt: "Learn the step-by-step process to test your assumptions and find product-market fit before writing a single line of code.",
    author: "Alex Chen",
    date: "Mar 15, 2024",
    readTime: "5 min read",
    category: "Startup Strategy",
    image: "bg-blue-500/10"
  },
  {
    id: 2,
    title: "The Ultimate Guide to Technical Architecture for Non-Technical Founders",
    excerpt: "Demystifying tech stacks, databases, and APIs. What you actually need to know to build your MVP.",
    author: "Sarah Jones",
    date: "Mar 12, 2024",
    readTime: "8 min read",
    category: "Technical Guide",
    image: "bg-purple-500/10"
  },
  {
    id: 3,
    title: "Why You Should Start with a Blueprint Before Hiring Developers",
    excerpt: "Save thousands of dollars and months of development time by having a clear implementation plan first.",
    author: "Mike Ross",
    date: "Mar 10, 2024",
    readTime: "4 min read",
    category: "Product Management",
    image: "bg-green-500/10"
  },
  {
    id: 4,
    title: "Top 10 AI Tools for Product Managers in 2024",
    excerpt: "A curated list of the best AI tools that can help you speed up your product development lifecycle.",
    author: "Emily White",
    date: "Mar 5, 2024",
    readTime: "6 min read",
    category: "Tools & Resources",
    image: "bg-orange-500/10"
  },
  {
    id: 5,
    title: "From Idea to Exit: The Journey of a SaaS Startup",
    excerpt: "An inspiring case study of how a simple idea evolved into a successful SaaS company.",
    author: "David Lee",
    date: "Feb 28, 2024",
    readTime: "7 min read",
    category: "Case Study",
    image: "bg-pink-500/10"
  },
  {
    id: 6,
    title: "Scaling Your Application: When to Move from MVP to Production",
    excerpt: "Key indicators that it's time to upgrade your infrastructure and how to do it without downtime.",
    author: "Lisa Wang",
    date: "Feb 20, 2024",
    readTime: "9 min read",
    category: "Scaling",
    image: "bg-indigo-500/10"
  }
]

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-32 pb-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-16">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl font-bold tracking-tight md:text-5xl"
            >
              Latest Insights
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mt-4 text-lg text-muted-foreground"
            >
              Tips, strategies, and guides for building successful products.
            </motion.p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {BLOG_POSTS.map((post, i) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i }}
              >
                <Card className="h-full overflow-hidden border-border/50 transition-all hover:border-primary/30 hover:shadow-lg">
                  <div className={`h-48 w-full ${post.image}`} />
                  <CardHeader>
                    <div className="mb-2 flex items-center gap-2 text-xs text-primary font-medium">
                      <span className="rounded-full bg-primary/10 px-2.5 py-0.5">{post.category}</span>
                    </div>
                    <CardTitle className="line-clamp-2">{post.title}</CardTitle>
                    <CardDescription className="line-clamp-3 mt-2">
                      {post.excerpt}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <User className="h-3 w-3" />
                        {post.author}
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {post.date}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {post.readTime}
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Link href={`/blog/${post.id}`} className="w-full">
                      <Button variant="ghost" className="w-full justify-between hover:bg-primary/5">
                        Read Article <ArrowRight className="h-4 w-4" />
                      </Button>
                    </Link>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
