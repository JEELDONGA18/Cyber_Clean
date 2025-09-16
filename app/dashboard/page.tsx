import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Navigation } from "@/components/navigation"
import { Play, FileCheck, HardDrive, Clock, CheckCircle, AlertTriangle, HelpCircle } from "lucide-react"
import Link from "next/link"

export default function DashboardPage() {
  // Mock data for demonstration
  const recentWipes = [
    {
      id: 1,
      device: "Samsung SSD 970 EVO",
      size: "500GB",
      date: "2024-01-15",
      status: "completed",
      certificate: "CERT-2024-001",
    },
    {
      id: 2,
      device: "WD Blue HDD",
      size: "1TB",
      date: "2024-01-10",
      status: "completed",
      certificate: "CERT-2024-002",
    },
    {
      id: 3,
      device: "USB Flash Drive",
      size: "32GB",
      date: "2024-01-08",
      status: "in-progress",
      certificate: null,
    },
  ]

  const certificates = [
    { id: "CERT-2024-001", device: "Samsung SSD 970 EVO", date: "2024-01-15", verified: true },
    { id: "CERT-2024-002", device: "WD Blue HDD", date: "2024-01-10", verified: true },
    { id: "CERT-2024-003", device: "Kingston USB", date: "2024-01-05", verified: true },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation Header */}
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2 text-glow">Welcome back, User</h1>
          <p className="text-muted-foreground">Manage your secure data wiping operations and certificates.</p>
        </div>

        {/* Quick Action */}
        <div className="mb-8">
          <Card className="bg-gradient-to-r from-primary to-secondary border-accent glow-accent">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-primary-foreground mb-2">Ready to Wipe Data?</h2>
                  <p className="text-primary-foreground/80">
                    Securely delete files and get certified proof of data destruction.
                  </p>
                </div>
                <Link href="/data-wipe">
                  <Button size="lg" className="bg-accent text-accent-foreground hover:text-accent  hover:glow-accent">
                    <Play className="h-5 w-5 mr-2" />
                    Start Data Wipe
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Dashboard Grid */}
        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* Recent Wipes */}
          <Card className="lg:col-span-2 bg-card border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <HardDrive className="h-5 w-5 text-accent" />
                Recent Wipes
              </CardTitle>
              <CardDescription>Your latest data wiping operations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentWipes.map((wipe) => (
                  <div key={wipe.id} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                        <HardDrive className="h-5 w-5 text-primary-foreground" />
                      </div>
                      <div>
                        <p className="font-medium">{wipe.device}</p>
                        <p className="text-sm text-muted-foreground">
                          {wipe.size} • {wipe.date}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge
                        variant={wipe.status === "completed" ? "default" : "secondary"}
                        className={
                          wipe.status === "completed"
                            ? "bg-accent text-accent-foreground"
                            : "bg-secondary text-secondary-foreground"
                        }
                      >
                        {wipe.status === "completed" ? (
                          <CheckCircle className="h-3 w-3 mr-1" />
                        ) : (
                          <Clock className="h-3 w-3 mr-1" />
                        )}
                        {wipe.status}
                      </Badge>
                      {wipe.certificate && (
                        <Button variant="ghost" size="sm" className="text-accent hover:text-accent/80">
                          View Certificate
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Storage Summary */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <HardDrive className="h-5 w-5 text-secondary" />
                Storage Summary
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent mb-1">1.5TB</div>
                  <div className="text-sm text-muted-foreground">Total Data Wiped</div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm">SSDs</span>
                    <span className="text-sm font-medium">850GB</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">HDDs</span>
                    <span className="text-sm font-medium">600GB</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">USB Drives</span>
                    <span className="text-sm font-medium">50GB</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Certificates Section */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileCheck className="h-5 w-5 text-accent" />
              Certificates Generated
            </CardTitle>
            <CardDescription>Digital proof of secure data destruction</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {certificates.map((cert) => (
                <div key={cert.id} className="p-4 bg-muted/30 rounded-lg border border-border">
                  <div className="flex items-center justify-between mb-2">
                    <Badge className="bg-accent text-accent-foreground">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Verified
                    </Badge>
                    <span className="text-xs text-muted-foreground">{cert.date}</span>
                  </div>
                  <p className="font-medium mb-1">{cert.id}</p>
                  <p className="text-sm text-muted-foreground mb-3">{cert.device}</p>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="flex-1 text-xs bg-transparent">
                      Download PDF
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1 text-xs bg-transparent">
                      Verify
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Help Section */}
        <div className="mt-8 grid md:grid-cols-2 gap-6">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <HelpCircle className="h-5 w-5 text-secondary" />
                Need Help?
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Get assistance with data wiping, certificates, or security questions.
              </p>
              <Link href="/help">
                <Button variant="outline" className="w-full bg-transparent">
                  Contact Support
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-accent" />
                Security Notice
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Always verify certificates and ensure proper data destruction before device disposal.
              </p>
              <Button variant="outline" className="w-full bg-transparent">
                Learn More
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
