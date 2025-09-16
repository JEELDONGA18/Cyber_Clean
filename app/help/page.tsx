import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Navigation } from "@/components/navigation"
import { HelpCircle, Shield, FileCheck, AlertTriangle, Mail, MessageCircle, Book } from "lucide-react"

export default function HelpPage() {
  const faqs = [
    {
      question: "How secure is the data wiping process?",
      answer:
        "Our data wiping process uses military-grade algorithms including DoD 5220.22-M and NIST 800-88 standards. Data is overwritten multiple times with random patterns, making recovery virtually impossible.",
    },
    {
      question: "Can I recover data after wiping?",
      answer:
        "No, once data is wiped using our secure deletion process, it cannot be recovered. This is the purpose of secure wiping - to ensure complete data destruction.",
    },
    {
      question: "What types of storage devices are supported?",
      answer:
        "We support all major storage types including SSDs, HDDs, USB drives, SD cards, and other removable media. The wiping algorithm is automatically optimized for each device type.",
    },
    {
      question: "How long does the wiping process take?",
      answer:
        "Wiping time depends on the storage size and algorithm selected. Typically, it takes 1-3 hours for a 500GB drive using DoD standards. USB drives usually complete within 30 minutes.",
    },
    {
      question: "Are the certificates legally valid?",
      answer:
        "Yes, our certificates meet international standards for data destruction compliance and can be used for regulatory requirements, audits, and legal documentation.",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-3xl font-bold mb-4 text-glow">Help & Support</h1>
            <p className="text-muted-foreground text-lg">
              Get answers to common questions and learn how to use CyberClean effectively.
            </p>
          </div>

          {/* Quick Actions */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Card className="bg-card border-border hover:border-accent transition-colors">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <MessageCircle className="h-6 w-6 text-accent-foreground" />
                </div>
                <h3 className="font-semibold mb-2">Live Chat</h3>
                <p className="text-sm text-muted-foreground mb-4">Get instant help from our support team</p>
                <Button className="bg-accent text-accent-foreground hover:text-accent hover:glow-accent">Start Chat</Button>
              </CardContent>
            </Card>

            <Card className="bg-card border-border hover:border-secondary transition-colors">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="h-6 w-6 text-secondary-foreground" />
                </div>
                <h3 className="font-semibold mb-2">Email Support</h3>
                <p className="text-sm text-muted-foreground mb-4">Send us a detailed message</p>
                <Button variant="outline" className="bg-transparent">
                  Contact Us
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-card border-border hover:border-accent transition-colors">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Book className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="font-semibold mb-2">Documentation</h3>
                <p className="text-sm text-muted-foreground mb-4">Browse our comprehensive guides</p>
                <Button variant="outline" className="bg-transparent">
                  View Docs
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* FAQ Section */}
          <Card className="bg-card border-border mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <HelpCircle className="h-5 w-5 text-accent" />
                Frequently Asked Questions
              </CardTitle>
              <CardDescription>Common questions about CyberClean and data security</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {faqs.map((faq, index) => (
                  <div key={index} className="border-b border-border last:border-b-0 pb-6 last:pb-0">
                    <h4 className="font-semibold mb-3 text-accent">{faq.question}</h4>
                    <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Security Information */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-accent" />
                  Security Standards
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">DoD 5220.22-M</h4>
                    <p className="text-sm text-muted-foreground">
                      US Department of Defense standard for secure data deletion with 3-pass overwrite.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">NIST 800-88</h4>
                    <p className="text-sm text-muted-foreground">
                      National Institute of Standards guidelines for media sanitization.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">CESG CPA</h4>
                    <p className="text-sm text-muted-foreground">
                      UK government security standards for data destruction.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileCheck className="h-5 w-5 text-secondary" />
                  Certificate Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">Digital Signatures</h4>
                    <p className="text-sm text-muted-foreground">
                      All certificates are cryptographically signed for authenticity verification.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Compliance Ready</h4>
                    <p className="text-sm text-muted-foreground">
                      Certificates meet requirements for GDPR, HIPAA, and other regulatory standards.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Audit Trail</h4>
                    <p className="text-sm text-muted-foreground">
                      Complete documentation of the wiping process for compliance audits.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Emergency Contact */}
          <Card className="bg-destructive/10 border-destructive/20 mt-8">
            <CardContent className="p-6">
              <div className="flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 text-destructive mt-0.5" />
                <div>
                  <h4 className="font-medium text-destructive mb-2">Emergency Support</h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    If you're experiencing critical issues with data wiping or need immediate assistance, contact our
                    emergency support line.
                  </p>
                  <Button
                    variant="outline"
                    className="border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground bg-transparent"
                  >
                    Emergency Contact
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
