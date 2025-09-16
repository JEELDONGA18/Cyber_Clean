import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ShieldLockIcon, RecycleIcon, CircuitIcon } from "@/components/icons"
import { CheckCircle, ArrowRight, Shield, FileCheck, Trash2 } from "lucide-react"
import Link from "next/link"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              <ShieldLockIcon className="h-8 w-8 text-accent" />
              <RecycleIcon className="h-6 w-6 text-secondary" />
            </div>
            <span className="text-xl font-bold text-glow">CyberClean</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost" className="text-foreground hover:text-accent hover:glow-accent">
                Log In
              </Button>
            </Link>
            <Link href="/signup">
              <Button className="bg-accent text-accent-foreground  hover:text-accent hover:glow-accent">Sign Up</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 px-4 circuit-pattern">
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 to-background"></div>
        <div className="container mx-auto text-center relative z-10">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">
            <span className="text-glow">Securely Erase Your Data.</span>
            <br />
            <span className="text-accent">Protect Your Privacy.</span>
            <br />
            <span className="text-secondary">Promote Recycling.</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto text-pretty">
            India generates over 3.2 million tonnes of e-waste annually. Before recycling your devices, ensure your
            sensitive data is completely and securely wiped with military-grade deletion standards.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/dashboard">
              <Button size="lg" className="bg-accent text-accent-foreground hover:glow-accent hover:text-accent text-lg px-8 py-3">
                Get Started
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Button
              size="lg"
              variant="outline"
              className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground text-lg px-8 py-3 bg-transparent"
            >
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Solution Steps */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-glow">How CyberClean Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-card border-border hover:border-accent transition-colors group">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6 group-hover:glow-accent transition-all">
                  <Shield className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-4">1. Select Storage</h3>
                <p className="text-muted-foreground">
                  Choose the drives, partitions, or specific files you want to securely delete from your system.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border hover:border-secondary transition-colors group">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6 group-hover:glow-secondary transition-all">
                  <Trash2 className="h-8 w-8 text-secondary-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-4">2. Wipe Securely</h3>
                <p className="text-muted-foreground">
                  Our military-grade algorithms overwrite your data multiple times, making it completely unrecoverable.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border hover:border-accent transition-colors group">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-6 group-hover:glow-accent transition-all">
                  <FileCheck className="h-8 w-8 text-accent-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-4">3. Get Certificate</h3>
                <p className="text-muted-foreground">
                  Receive a digital certificate proving your data has been securely wiped and is not recoverable.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-card/30">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6 text-glow">Military-Grade Security Standards</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Our data wiping solution meets international security standards including DoD 5220.22-M, NIST 800-88,
                and CESG CPA guidelines for secure data destruction.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-accent" />
                  <span>Multiple overwrite passes for complete data destruction</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-accent" />
                  <span>Verification of successful data wiping</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-accent" />
                  <span>Detailed audit logs and certificates</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-accent" />
                  <span>Support for all storage types (HDD, SSD, USB)</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-primary to-secondary p-8 rounded-lg glow-accent">
                <CircuitIcon className="h-24 w-24 text-accent mx-auto mb-4" />
                <div className="text-center">
                  <div className="text-2xl font-bold text-accent mb-2">99.99%</div>
                  <div className="text-sm text-muted-foreground">Data Recovery Prevention</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-12 text-glow">Trusted by Security Professionals</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6">
              <div className="text-3xl font-bold text-accent mb-2">10,000+</div>
              <div className="text-muted-foreground">Devices Securely Wiped</div>
            </div>
            <div className="p-6">
              <div className="text-3xl font-bold text-secondary mb-2">100%</div>
              <div className="text-muted-foreground">Data Privacy Guaranteed</div>
            </div>
            <div className="p-6">
              <div className="text-3xl font-bold text-accent mb-2">24/7</div>
              <div className="text-muted-foreground">Security Monitoring</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 py-12 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <ShieldLockIcon className="h-6 w-6 text-accent" />
                <span className="font-bold text-glow">CyberClean</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Professional data wiping solution for secure device recycling and privacy protection.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <div className="space-y-2 text-sm">
                <Link href="/features" className="block text-muted-foreground hover:text-accent">
                  Features
                </Link>
                <Link href="/pricing" className="block text-muted-foreground hover:text-accent">
                  Pricing
                </Link>
                <Link href="/security" className="block text-muted-foreground hover:text-accent">
                  Security
                </Link>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <div className="space-y-2 text-sm">
                <Link href="/about" className="block text-muted-foreground hover:text-accent">
                  About
                </Link>
                <Link href="/contact" className="block text-muted-foreground hover:text-accent">
                  Contact
                </Link>
                <Link href="/careers" className="block text-muted-foreground hover:text-accent">
                  Careers
                </Link>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <div className="space-y-2 text-sm">
                <Link href="/privacy" className="block text-muted-foreground hover:text-accent">
                  Privacy Policy
                </Link>
                <Link href="/terms" className="block text-muted-foreground hover:text-accent">
                  Terms of Service
                </Link>
                <Link href="/compliance" className="block text-muted-foreground hover:text-accent">
                  Compliance
                </Link>
              </div>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 CyberClean. All rights reserved. Protecting your privacy, promoting sustainability.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
