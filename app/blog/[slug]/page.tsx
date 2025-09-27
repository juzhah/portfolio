"use client"

import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"

// TODO: Fetch data from Headless CMS
const blogPosts = {
  "accessible-react-components": {
    title: "Building Accessible React Components: A Complete Guide",
    excerpt: "Learn how to create React components that work for everyone, including users with disabilities.",
    image: "/accessibility-coding-interface.jpg",
    date: "2024-01-15",
    readTime: "12 min read",
    content: `
      <p>Accessibility in web development isn't just a nice-to-have feature—it's a fundamental requirement for creating inclusive digital experiences. When building React components, we have the opportunity to bake accessibility into our applications from the ground up.</p>
      
      <h2>Why Accessibility Matters</h2>
      <p>Over 1 billion people worldwide live with some form of disability. By creating accessible components, we ensure our applications work for everyone, regardless of their abilities or the assistive technologies they use.</p>
      
      <h2>The Foundation: Semantic HTML</h2>
      <p>The first step in building accessible React components is using semantic HTML elements. Instead of relying solely on div and span elements, use elements that convey meaning:</p>
      
      <pre><code>// Instead of this
&lt;div onClick={handleClick}&gt;Submit&lt;/div&gt;

// Use this
&lt;button onClick={handleClick}&gt;Submit&lt;/button&gt;</code></pre>
      
      <h2>ARIA Attributes</h2>
      <p>When semantic HTML isn't enough, ARIA (Accessible Rich Internet Applications) attributes help provide additional context to assistive technologies.</p>
      
      <h2>Keyboard Navigation</h2>
      <p>Ensure all interactive elements are keyboard accessible. Users should be able to navigate your entire application using only the keyboard.</p>
      
      <h2>Testing Your Components</h2>
      <p>Regular testing with screen readers and automated accessibility tools helps catch issues early in the development process.</p>
    `,
  },
  // Add more blog posts as needed
}

export default function BlogPage({ params }: { params: { slug: string } }) {
  const post = blogPosts[params.slug as keyof typeof blogPosts]

  if (!post) {
    notFound()
  }

  return (
    <main className="min-h-screen bg-background pt-24">
      <div className="container mx-auto px-8 py-16 max-w-5xl">
        <div className="max-w-3xl mx-auto">
          <Link
            href="/#blog"
            className="inline-flex items-center gap-3 text-muted-foreground hover:text-accent transition-all duration-300 mb-12 font-sans text-lg p-3 rounded-full hover:bg-accent/10 soft-shadow hover:soft-shadow-lg"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Blog
          </Link>

          <article className="space-y-12">
            <header className="space-y-8">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-light text-balance leading-tight">
                {post.title}
              </h1>

              <div className="flex items-center gap-4 text-muted-foreground font-sans text-lg">
                <time dateTime={post.date} className="bg-muted/50 px-4 py-2 rounded-full">
                  {new Date(post.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </time>
                <span>•</span>
                <span className="bg-accent/20 text-accent px-4 py-2 rounded-full">{post.readTime}</span>
              </div>

              <Image
                src={post.image || "/placeholder.svg"}
                alt={post.title}
                width={800}
                height={400}
                className="w-full rounded-2xl soft-shadow-lg"
              />
            </header>

            <div
              className="prose prose-slate dark:prose-invert max-w-none prose-headings:font-serif prose-headings:font-medium prose-p:font-sans prose-p:text-xl prose-p:leading-relaxed prose-li:font-sans prose-li:text-lg prose-code:font-mono prose-pre:soft-shadow"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </article>
        </div>
      </div>
    </main>
  )
}
