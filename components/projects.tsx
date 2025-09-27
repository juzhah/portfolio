"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const categories = [
  "Landing",
  "Backend",
  "Blogs",
  "Creative",
  "In Production",
  "Working On",
];

const projects = [
  {
    id: 1,
    title: "How can we streamline music discovery?",
    image: "/music-streaming-app.png",
    categories: ["In Production", "Creative"],
    slug: "music-discovery-app",
  },
  {
    id: 2,
    title: "What makes e-commerce checkout seamless?",
    image: "/e-commerce-checkout-interface.jpg",
    categories: ["Landing", "In Production"],
    slug: "seamless-checkout",
  },
  {
    id: 3,
    title: "How do we visualize complex data simply?",
    image: "/data-visualization-dashboard.png",
    categories: ["Backend", "Working On"],
    slug: "data-visualization",
  },
  {
    id: 4,
    title: "Can AI enhance creative workflows?",
    image: "/ai-creative-tool-interface.jpg",
    categories: ["Creative", "Working On"],
    slug: "ai-creative-tool",
  },
  {
    id: 5,
    title: "How do we build better developer tools?",
    image: "/developer-tools-interface.png",
    categories: ["Backend", "In Production"],
    slug: "developer-tools",
  },
  {
    id: 6,
    title: "What makes content management intuitive?",
    image: "/content-management-system.png",
    categories: ["Blogs", "In Production"],
    slug: "content-management",
  },
];

export default function Projects() {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  const toggleCategory = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const clearFilters = () => {
    setSelectedCategories([]);
  };

  const filteredProjects =
    selectedCategories.length === 0
      ? projects
      : projects.filter((project) =>
          project.categories.some((category) =>
            selectedCategories.includes(category)
          )
        );

  return (
    <section id="projects" className="py-32 px-8">
      <div className="container mx-auto max-w-6xl">
        <div className="space-y-16">
          <div className="text-center space-y-6">
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-serif font-light text-balance">
              Selected{" "}
              <span className="font-serif italic text-accent">Projects</span>
            </h2>
            <p className="text-muted-foreground text-xl md:text-2xl max-w-3xl mx-auto font-sans leading-relaxed">
              A collection of work spanning web applications, creative
              experiments, and technical solutions.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 justify-center items-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => toggleCategory(category)}
                className={`px-6 py-3 rounded-full text-sm font-sans font-medium transition-all duration-300 soft-shadow ${
                  selectedCategories.includes(category)
                    ? "bg-accent text-accent-foreground soft-shadow-lg scale-105"
                    : "bg-card text-muted-foreground hover:bg-muted/80 hover:text-foreground hover:soft-shadow-lg"
                }`}
                aria-label={`Filter by ${category}`}
              >
                {category}
              </button>
            ))}

            {selectedCategories.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={clearFilters}
                className="text-muted-foreground hover:text-foreground font-sans px-6 py-3 rounded-full soft-shadow hover:soft-shadow-lg transition-all duration-300"
                aria-label="Clear all filters"
              >
                <svg
                  className="w-4 h-4 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
                Clear
              </Button>
            )}
          </div>

          <div className="masonry-grid">
            {filteredProjects.map((project) => (
              <Link
                key={project.id}
                href={`/works/${project.slug}`}
                className="masonry-item group block mb-4"
              >
                <div className="border-2 border-border rounded-2xl overflow-hidden transition-all duration-500 group-hover:border-accent group-hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] bg-transparent">
                  <div className="relative overflow-hidden">
                    <Image
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      width={600}
                      height={400}
                      className="w-full h-auto object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-8">
                    <h3 className="text-xl md:text-2xl font-serif font-medium text-balance group-hover:text-accent transition-colors duration-300 leading-tight">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground font-sans mt-4 leading-relaxed">
                      Exploring innovative solutions through thoughtful design
                      and robust engineering.
                    </p>
                    <div className="flex flex-wrap gap-2 mt-6">
                      {project.categories.map((category) => (
                        <span
                          key={category}
                          className="px-3 py-1 border border-border text-muted-foreground text-xs font-sans rounded-full"
                        >
                          {category}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-16">
              <p className="text-muted-foreground text-lg font-sans">
                No projects match the selected filters.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
