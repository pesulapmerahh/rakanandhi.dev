import * as React from "react";
import Link from "next/link";
import { Mail } from "lucide-react";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import { siteProfile } from "@/lib/site";

export function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="border-t-[3px] border-border bg-card text-card-foreground">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div className="flex flex-col space-y-4">
            <Link href="/" className="inline-block w-fit">
              <span className="font-heading text-3xl font-black tracking-tight brutal-shadow bg-neon text-black px-2 py-1">
                RAKA.
              </span>
            </Link>
            <p className="font-bold text-muted-foreground mt-4 max-w-sm">
              Menggabungkan kreativitas dan teknologi untuk membangun solusi digital serta visual yang berkualitas.
            </p>
          </div>
          
          <div className="flex flex-col space-y-4">
            <h3 className="font-heading text-xl font-bold bg-black text-white dark:bg-white dark:text-black px-2 py-1 w-fit brutal-shadow">Sitemap</h3>
            <nav className="flex flex-col space-y-2 font-bold">
              <Link href="#about" className="hover:text-neon hover:translate-x-2 transition-transform w-fit">About</Link>
              <Link href="#projects" className="hover:text-neon hover:translate-x-2 transition-transform w-fit">Projects</Link>
              <Link href="#creative" className="hover:text-neon hover:translate-x-2 transition-transform w-fit">Creative Works</Link>
              <Link href="#experience" className="hover:text-neon hover:translate-x-2 transition-transform w-fit">Experience</Link>
            </nav>
          </div>
          
          <div className="flex flex-col space-y-4">
            <h3 className="font-heading text-xl font-bold bg-black text-white dark:bg-white dark:text-black px-2 py-1 w-fit brutal-shadow">Connect</h3>
            <div className="flex gap-4">
              <a href={`mailto:${siteProfile.email}`} className="p-3 border-[3px] border-border bg-background brutal-shadow-hover hover:bg-neon hover:text-black">
                <Mail className="h-6 w-6" />
                <span className="sr-only">Email</span>
              </a>
              <a href="https://github.com/pesulapmerahh" target="_blank" rel="noreferrer" className="p-3 border-[3px] border-border bg-background brutal-shadow-hover hover:bg-neon hover:text-black">
                <FaGithub className="h-6 w-6" />
                <span className="sr-only">GitHub</span>
              </a>
              <a href="https://www.linkedin.com/in/raka-nandhi-rizaldi-751b36412/" target="_blank" rel="noreferrer" className="p-3 border-[3px] border-border bg-background brutal-shadow-hover hover:bg-neon hover:text-black">
                <FaLinkedin className="h-6 w-6" />
                <span className="sr-only">LinkedIn</span>
              </a>
              <a href="https://instagram.com/rzl.r4ka" target="_blank" rel="noreferrer" className="p-3 border-[3px] border-border bg-background brutal-shadow-hover hover:bg-neon hover:text-black">
                <FaInstagram className="h-6 w-6" />
                <span className="sr-only">Instagram</span>
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t-2 border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-bold text-sm">
            &copy; {currentYear} Raka Nandhi Rizaldi. All rights reserved.
          </p>
          <p className="font-bold text-sm bg-neon text-black px-2 py-1 brutal-shadow">
            Built with Next.js & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
