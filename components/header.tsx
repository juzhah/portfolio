"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import Logo from "@/public/logos/logo.svg";
import LogoWhite from "@/public/logos/logo-white.svg";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl">
      <nav className="container mx-auto px-8 py-6 max-w-6xl">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="text-2xl font-serif font-medium text-foreground hover:text-accent transition-colors duration-300"
          >
            <Image
              src={Logo}
              alt="Logo"
              width={50}
              height={50}
              className="rounded-full"
            ></Image>
          </Link>

          <div className="hidden md:flex items-center space-x-12">
            <Link
              href="#about"
              className="text-muted-foreground hover:text-foreground transition-colors duration-300 font-sans text-lg"
            >
              About
            </Link>
            <Link
              href="#projects"
              className="text-muted-foreground hover:text-foreground transition-colors duration-300 font-sans text-lg"
            >
              Work
            </Link>
            <Link
              href="#blog"
              className="text-muted-foreground hover:text-foreground transition-colors duration-300 font-sans text-lg"
            >
              Blog
            </Link>
          </div>

          <button
            className="md:hidden text-foreground hover:text-accent transition-colors duration-300"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden mt-6 pb-6 border-t border-border/50">
            <div className="flex flex-col space-y-6 pt-6">
              <Link
                href="#about"
                className="text-muted-foreground hover:text-foreground transition-colors duration-300 font-sans text-lg"
              >
                About
              </Link>
              <Link
                href="#projects"
                className="text-muted-foreground hover:text-foreground transition-colors duration-300 font-sans text-lg"
              >
                Projects
              </Link>
              <Link
                href="#blog"
                className="text-muted-foreground hover:text-foreground transition-colors duration-300 font-sans text-lg"
              >
                Blog
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
