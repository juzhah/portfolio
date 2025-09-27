"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

export default function Hero() {
  const [isVisible, setIsVisible] = useState(true);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      <div className="relative z-10 container mx-auto px-8 py-32 max-w-6xl">
        <div className="text-center space-y-12">
          <div
            className={`space-y-8 transition-opacity duration-1000 ${
              isVisible ? "opacity-100" : "opacity-0"
            }`}
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-light text-balance animate-fade-in-up  [animation-delay:0.2s] [animation-fill-mode:forwards]">
              Juanes <i className="font-serif italic text-accent">Lozada</i>
            </h1>

            <h2 className="text-xl md:text-3xl lg:text-4xl font-serif font-light text-muted-foreground animate-fade-in-up  [animation-delay:0.4s] [animation-fill-mode:forwards]">
              Full-Stack{" "}
              <span className="font-serif italic text-accent">Developer</span>
            </h2>

            <p className="text-lg md:text-xl font-sans text-muted-foreground max-w-3xl mx-auto leading-relaxed animate-fade-in-up  [animation-delay:0.6s] [animation-fill-mode:forwards]">
              I build accessible, pixel-perfect digital experiences for the web,
              crafting thoughtful interfaces that blend design with robust
              engineering.
            </p>
          </div>

          <div className="animate-fade-in-up  [animation-delay:0.8s] [animation-fill-mode:forwards]">
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {[
                "React",
                "Next.js",
                "TypeScript",
                "Node.js",
                "PostgreSQL",
                "Tailwind CSS",
              ].map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 bg-secondary/50 text-secondary-foreground rounded-full text-sm font-sans border border-border/50 hover:border-accent/50 transition-colors duration-300 backdrop-blur-sm"
                >
                  {tech}
                </span>
              ))}
            </div>

            <Button
              size="lg"
              variant={"outline"}
              className="px-12 py-6 rounded-full transition-all duration-300 hover:border-[var(--accent)]"
            >
              View My Work
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
