import Header from "@/components/header";
import Hero from "@/components/hero";
import About from "@/components/about";
import Projects from "@/components/projects";
/* import Blog from "@/components/blog"; */
import Footer from "@/components/footer";
import Contact from "@/components/contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <About />
      <Projects />
      <Contact />
      {/* <Blog /> */}
      <Footer />
    </main>
  );
}
