import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const NavLinks = ({ mobile = false }) => (
    <>
      <a 
        href="#services" 
        className={`hover:text-primary transition-colors ${mobile ? 'text-lg font-medium py-2' : ''}`}
        onClick={() => mobile && setIsOpen(false)}
      >
        Services
      </a>
      <a 
        href="#about" 
        className={`hover:text-primary transition-colors ${mobile ? 'text-lg font-medium py-2' : ''}`}
        onClick={() => mobile && setIsOpen(false)}
      >
        About
      </a>
      <a 
        href="#testimonials" 
        className={`hover:text-primary transition-colors ${mobile ? 'text-lg font-medium py-2' : ''}`}
        onClick={() => mobile && setIsOpen(false)}
      >
        Testimonials
      </a>
      <Button asChild variant="default" className={`rounded-none font-bold ${mobile ? 'w-full mt-4' : ''}`}>
        <a href="#contact" onClick={() => mobile && setIsOpen(false)}>Contact Us</a>
      </Button>
    </>
  );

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
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <NavLinks />
          </nav>

          {/* Mobile Navigation */}
          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="h-10 w-10">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <div className="flex flex-col gap-6 mt-8">
                  <NavLinks mobile={true} />
                </div>
              </SheetContent>
            </Sheet>
          </div>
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
              <li><a href="#services" className="hover:text-primary transition-colors">AI Consulting</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">Bitcoin ATM</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">Refurbished PCs</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">Web Development</a></li>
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
