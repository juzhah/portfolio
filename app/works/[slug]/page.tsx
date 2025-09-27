import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import projects from "@/data/projects.json";

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = projects[params.slug as keyof typeof projects];

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-background pt-24">
      <div className="container mx-auto px-8 py-16 max-w-6xl">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-3 text-muted-foreground hover:text-accent transition-all duration-300 mb-12 font-sans text-lg p-3 rounded-full hover:bg-accent/10 soft-shadow hover:soft-shadow-lg"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Back to Projects
          </Link>

          <div className="space-y-8 mb-16">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-light text-balance leading-tight">
              {project.title}
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed font-sans max-w-3xl">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-6">
              <Button
                asChild
                className="bg-accent hover:bg-accent/90 text-accent-foreground font-sans text-lg px-8 py-4 rounded-full soft-shadow hover:soft-shadow-lg transition-all duration-300"
              >
                <Link
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Live Site
                </Link>
              </Button>
              <Button
                variant="outline"
                asChild
                className="font-sans text-lg px-8 py-4 rounded-full soft-shadow hover:soft-shadow-lg transition-all duration-300 bg-transparent"
              >
                <Link
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Code
                </Link>
              </Button>
            </div>
          </div>

          <div className="mb-16">
            <Image
              src={project.image || "/placeholder.svg"}
              alt={project.title}
              width={1200}
              height={600}
              className="w-full rounded-2xl soft-shadow-lg"
            />
          </div>

          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-medium mb-8">
              Technologies Used
            </h2>
            <div className="flex flex-wrap gap-3">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 bg-muted/50 text-muted-foreground rounded-full text-sm font-sans soft-shadow"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div
            className="prose prose-slate dark:prose-invert max-w-none prose-headings:font-serif prose-headings:font-medium prose-p:font-sans prose-p:text-lg prose-p:leading-relaxed prose-li:font-sans prose-li:text-lg"
            dangerouslySetInnerHTML={{ __html: project.content }}
          />
        </div>
      </div>
    </main>
  );
}
