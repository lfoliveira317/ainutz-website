import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-background font-sans">
      {/* Header */}
      <header className="border-b border-border sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-20 items-center justify-between">
          <Link href="/">
            <a className="flex items-center gap-2 font-bold text-2xl tracking-tighter">
              <span className="text-primary">Ai</span>Nutz
            </a>
          </Link>
          
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <Link href="/#services">
              <a className="hover:text-primary transition-colors">Services</a>
            </Link>
            <Link href="/#about">
              <a className="hover:text-primary transition-colors">About</a>
            </Link>
            <Link href="/#testimonials">
              <a className="hover:text-primary transition-colors">Testimonials</a>
            </Link>
            <Button asChild variant="default" className="rounded-none font-bold">
              <Link href="/#contact">Contact Us</Link>
            </Button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-foreground text-background py-12 border-t border-border">
        <div className="container grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">AiNutz</h3>
            <p className="text-muted-foreground max-w-xs">
              Practical AI solutions and automation for real-world business problems.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold mb-4 uppercase tracking-wider text-sm">Services</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>AI Consulting</li>
              <li>Bitcoin ATM</li>
              <li>Refurbished PCs</li>
              <li>Web Development</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-4 uppercase tracking-wider text-sm">Contact</h4>
            <address className="not-italic text-muted-foreground">
              Winnipeg, MB<br />
              <a href="mailto:contact@ainutz.com" className="hover:text-primary transition-colors">contact@ainutz.com</a>
            </address>
          </div>
        </div>
        <div className="container mt-12 pt-8 border-t border-white/10 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} AiNutz. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
