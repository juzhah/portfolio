export default function About() {
  return (
    <section id="about" className="py-32 px-8">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center space-y-12">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-serif font-light text-balance">
            About <span className="font-serif italic text-accent">Me</span>
          </h2>

          <div className="space-y-8 text-muted-foreground leading-relaxed font-sans text-lg md:text-xl max-w-3xl mx-auto">
            <p>
              I'm a developer passionate about crafting accessible, pixel-perfect user interfaces that blend thoughtful
              design with robust engineering. My favorite work lies at the intersection of design and development,
              creating experiences that not only look great but are meticulously built for performance and usability.
            </p>
            <p>
              Currently, I'm a Senior Full-Stack Developer at{" "}
              <span className="text-foreground font-medium">TechCorp</span>, specializing in React, Node.js, and modern
              web technologies. I contribute to the creation and maintenance of scalable applications that serve
              millions of users worldwide.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
