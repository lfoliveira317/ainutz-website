import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Check, Star, Cpu, Globe, Bitcoin } from "lucide-react";

export default function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden border-b border-border">
        <div className="container grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 relative z-10">
            <Badge variant="outline" className="rounded-none border-primary text-primary px-4 py-1 text-sm uppercase tracking-widest">
              Winnipeg, MB
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-tight">
              Real AI.<br />
              <span className="text-primary">No Hype.</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-lg leading-relaxed">
              AiNutz explores AI tools, AI agents, automation, and real-world crypto experience. We turn problems into simple, working systems.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="rounded-none text-lg px-8 h-14">
                <a href="#services">Explore Services <ArrowRight className="ml-2 h-5 w-5" /></a>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-none text-lg px-8 h-14">
                <a href="#about">Learn More</a>
              </Button>
            </div>
          </div>
          <div className="relative aspect-square md:aspect-[4/3] bg-muted">
            <img 
              src="/images/hero-ai-systems.jpg" 
              alt="AI Systems Visualization" 
              className="object-cover w-full h-full grayscale hover:grayscale-0 transition-all duration-700"
            />
            <div className="absolute inset-0 border-2 border-primary/20 m-4 pointer-events-none"></div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section id="about" className="py-24 bg-secondary/30">
        <div className="container max-w-4xl text-center space-y-8">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            "First off, never offer to sell them something again."
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed font-light">
            Find a problem that they have and solve it for them for nothing. If you can do that, you will be the person that solves problems for them, not the salesperson. So they will ask you to sell to them.
          </p>
          <div className="pt-8">
            <div className="w-24 h-1 bg-primary mx-auto"></div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 border-b border-border">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
            <div>
              <h2 className="text-4xl font-bold tracking-tighter mb-4">Products & Services</h2>
              <p className="text-muted-foreground text-lg max-w-xl">
                Practical solutions for businesses and individuals.
              </p>
            </div>
            <Button asChild variant="link" className="text-primary text-lg p-0 h-auto">
              <a href="#services">View all services <ArrowRight className="ml-2 h-4 w-4" /></a>
            </Button>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Service 1 */}
            <Card className="border-border rounded-none overflow-hidden group hover:border-primary transition-colors duration-300">
              <div className="aspect-video relative overflow-hidden">
                <img 
                  src="/images/service-bitcoin-atm.jpg" 
                  alt="Bitcoin ATM" 
                  className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-background/90 p-2">
                  <Bitcoin className="h-6 w-6 text-primary" />
                </div>
              </div>
              <CardHeader>
                <CardTitle className="text-2xl font-bold">Bitcoin ATM</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  We own the Bitcoin ATM in town at 1094 Nairn Avenue in the entrance of Rapid Water.
                </p>
                <div className="flex items-center text-sm font-medium">
                  <Check className="h-4 w-4 text-primary mr-2" />
                  Open 24/7
                </div>
              </CardContent>
            </Card>

            {/* Service 2 */}
            <Card className="border-border rounded-none overflow-hidden group hover:border-primary transition-colors duration-300">
              <div className="aspect-video relative overflow-hidden">
                <img 
                  src="/images/service-refurbished-pc.jpg" 
                  alt="Refurbished PCs" 
                  className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-background/90 p-2">
                  <Cpu className="h-6 w-6 text-primary" />
                </div>
              </div>
              <CardHeader>
                <CardTitle className="text-2xl font-bold">Refurbished PCs</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  Pay 1/2 the price of New for a grade A refurbished PC with warranty.
                </p>
                <div className="flex items-center text-sm font-medium">
                  <Check className="h-4 w-4 text-primary mr-2" />
                  Grade A Quality
                </div>
              </CardContent>
            </Card>

            {/* Service 3 */}
            <Card className="border-border rounded-none overflow-hidden group hover:border-primary transition-colors duration-300">
              <div className="aspect-video relative overflow-hidden">
                <img 
                  src="/images/service-web-dev.jpg" 
                  alt="Web Development" 
                  className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-background/90 p-2">
                  <Globe className="h-6 w-6 text-primary" />
                </div>
              </div>
              <CardHeader>
                <CardTitle className="text-2xl font-bold">Web Development</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  A refresh or a brand new site. I can take care of it for you for a fair price.
                </p>
                <div className="flex items-center text-sm font-medium">
                  <Check className="h-4 w-4 text-primary mr-2" />
                  Hosting Included
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-24 bg-foreground text-background">
        <div className="container">
          <h2 className="text-4xl font-bold tracking-tighter mb-16 text-center">Client Words</h2>
          
          <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            <div className="space-y-6 border border-white/20 p-8 hover:border-primary transition-colors">
              <div className="flex gap-1 text-primary">
                <Star className="fill-current h-5 w-5" />
                <Star className="fill-current h-5 w-5" />
                <Star className="fill-current h-5 w-5" />
                <Star className="fill-current h-5 w-5" />
                <Star className="fill-current h-5 w-5" />
              </div>
              <blockquote className="text-xl font-light leading-relaxed">
                "Kevin is extremely good at what he does!"
              </blockquote>
              <div className="flex items-center gap-4 pt-4 border-t border-white/10">
                <div className="h-12 w-12 bg-white/10 rounded-full overflow-hidden">
                  {/* Placeholder for avatar */}
                  <div className="w-full h-full bg-primary/50 flex items-center justify-center text-lg font-bold">W</div>
                </div>
                <div>
                  <div className="font-bold">Winn Adair</div>
                  <div className="text-sm text-white/60">Business Owner</div>
                </div>
              </div>
            </div>

            <div className="space-y-6 border border-white/20 p-8 hover:border-primary transition-colors">
              <div className="flex gap-1 text-primary">
                <Star className="fill-current h-5 w-5" />
                <Star className="fill-current h-5 w-5" />
                <Star className="fill-current h-5 w-5" />
                <Star className="fill-current h-5 w-5" />
                <Star className="fill-current h-5 w-5" />
              </div>
              <blockquote className="text-xl font-light leading-relaxed">
                "Highly recommended for heating and cooling solutions."
              </blockquote>
              <div className="flex items-center gap-4 pt-4 border-t border-white/10">
                <div className="h-12 w-12 bg-white/10 rounded-full overflow-hidden">
                  {/* Placeholder for avatar */}
                  <div className="w-full h-full bg-primary/50 flex items-center justify-center text-lg font-bold">T</div>
                </div>
                <div>
                  <div className="font-bold">Tom Booth</div>
                  <div className="text-sm text-white/60">South Key Heating</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-24">
        <div className="container max-w-3xl text-center space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter">
            Ready to solve problems?
          </h2>
          <p className="text-xl text-muted-foreground">
            Let's discuss how we can automate your workflow or build your next digital asset.
          </p>
          <Button asChild size="lg" className="rounded-none text-lg px-12 h-16 w-full md:w-auto">
            <a href="mailto:contact@ainutz.com">Get in Touch</a>
          </Button>
        </div>
      </section>
    </Layout>
  );
}
