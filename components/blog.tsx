import Image from "next/image"
import Link from "next/link"

const featuredPost = {
  title: "Building Accessible React Components: A Complete Guide",
  excerpt:
    "Learn how to create React components that work for everyone, including users with disabilities. This comprehensive guide covers ARIA attributes, keyboard navigation, and testing strategies.",
  image: "/accessibility-coding-interface.jpg",
  slug: "accessible-react-components",
  date: "2024-01-15",
}

const blogPosts = [
  {
    title: "The Future of Web Development: Trends to Watch",
    excerpt:
      "Exploring emerging technologies and patterns that will shape how we build for the web in the coming years.",
    slug: "future-web-development",
    date: "2024-01-10",
  },
  {
    title: "Optimizing React Performance: Beyond the Basics",
    excerpt:
      "Advanced techniques for improving React application performance, from code splitting to memory management.",
    slug: "react-performance-optimization",
    date: "2024-01-05",
  },
  {
    title: "CSS Grid vs Flexbox: When to Use Which",
    excerpt: "A practical guide to choosing the right layout method for your specific use case.",
    slug: "css-grid-vs-flexbox",
    date: "2023-12-28",
  },
  {
    title: "Building a Design System from Scratch",
    excerpt: "Step-by-step process for creating a scalable design system that grows with your product.",
    slug: "building-design-system",
    date: "2023-12-20",
  },
]

export default function Blog() {
  return (
    <section id="blog" className="py-32 px-8">
      <div className="container mx-auto max-w-6xl">
        <div className="space-y-16">
          <div className="text-center space-y-6">
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-serif font-light text-balance">
              Latest <span className="font-serif italic text-accent">Writing</span>
            </h2>
            <p className="text-muted-foreground text-xl md:text-2xl max-w-3xl mx-auto font-sans leading-relaxed">
              Thoughts on web development, design, and the intersection of technology and creativity.
            </p>
          </div>

          <div className="grid lg:grid-cols-5 gap-12">
            {/* Left Column - Featured Article (60-65% width) */}
            <div className="lg:col-span-3">
              <Link href={`/blog/${featuredPost.slug}`} className="group block">
                <article className="space-y-6">
                  <div className="relative overflow-hidden rounded-2xl">
                    <Image
                      src={featuredPost.image || "/placeholder.svg"}
                      alt={featuredPost.title}
                      width={800}
                      height={400}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="space-y-4">
                    <time className="text-sm text-muted-foreground font-sans" dateTime={featuredPost.date}>
                      {new Date(featuredPost.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </time>
                    <h3 className="text-2xl lg:text-3xl font-serif font-medium text-balance group-hover:text-accent transition-colors duration-300 leading-tight">
                      {featuredPost.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed font-sans">{featuredPost.excerpt}</p>
                    <div className="inline-flex items-center gap-3 text-accent font-sans font-medium group-hover:gap-4 transition-all duration-300">
                      Read More
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17 8l4 4m0 0l-4 4m4-4H3"
                        />
                      </svg>
                    </div>
                  </div>
                </article>
              </Link>
            </div>

            {/* Right Column - Article List (35-40% width) */}
            <div className="lg:col-span-2">
              <div className="space-y-8">
                {blogPosts.map((post, index) => (
                  <div key={post.slug}>
                    <Link href={`/blog/${post.slug}`} className="group block">
                      <article className="space-y-3">
                        <h4 className="text-lg font-serif font-medium text-balance group-hover:text-accent transition-colors duration-300 leading-tight">
                          {post.title}
                        </h4>
                        <time className="text-sm text-muted-foreground font-sans" dateTime={post.date}>
                          {new Date(post.date).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })}
                        </time>
                      </article>
                    </Link>
                    {index < blogPosts.length - 1 && <hr className="mt-8 border-border/50" />}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
