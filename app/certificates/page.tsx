"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Navigation } from "@/components/navigation"
import {
  FileCheck,
  Download,
  Shield,
  CheckCircle,
  Calendar,
  User,
  HardDrive,
  Search,
  FileText,
  Lock,
  Verified,
} from "lucide-react"

interface Certificate {
  id: string
  deviceName: string
  deviceId: string
  userName: string
  wipeDate: string
  wipeTime: string
  partitions: string[]
  algorithm: string
  passes: number
  status: "verified" | "pending"
  signature: string
}

export default function CertificatesPage() {
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null)
  const [verificationId, setVerificationId] = useState("")

  // Mock certificates data
  const certificates: Certificate[] = [
    {
      id: "CERT-2024-001",
      deviceName: "Samsung SSD 970 EVO",
      deviceId: "S4EWNX0N123456",
      userName: "John Doe",
      wipeDate: "2024-01-15",
      wipeTime: "14:30:25 UTC",
      partitions: ["C: (Windows)", "D: (Data)"],
      algorithm: "DoD 5220.22-M",
      passes: 3,
      status: "verified",
      signature: "SHA256:a1b2c3d4e5f6...",
    },
    {
      id: "CERT-2024-002",
      deviceName: "WD Blue HDD",
      deviceId: "WD-WCC4N7123456",
      userName: "John Doe",
      wipeDate: "2024-01-10",
      wipeTime: "09:15:42 UTC",
      partitions: ["E: (Storage)", "F: (Backup)"],
      algorithm: "NIST 800-88",
      passes: 1,
      status: "verified",
      signature: "SHA256:f6e5d4c3b2a1...",
    },
    {
      id: "CERT-2024-003",
      deviceName: "Kingston DataTraveler",
      deviceId: "KDT-USB123456",
      userName: "John Doe",
      wipeDate: "2024-01-08",
      wipeTime: "16:45:18 UTC",
      partitions: ["G: (Removable)"],
      algorithm: "Random Overwrite",
      passes: 1,
      status: "verified",
      signature: "SHA256:123456abcdef...",
    },
  ]

  const handleDownloadPDF = (certificate: Certificate) => {
    // Mock PDF download
    console.log("Downloading PDF for certificate:", certificate.id)
  }

  const handleDownloadJSON = (certificate: Certificate) => {
    // Mock JSON download
    const jsonData = JSON.stringify(certificate, null, 2)
    const blob = new Blob([jsonData], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${certificate.id}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleVerifyCertificate = () => {
    const cert = certificates.find((c) => c.id === verificationId)
    if (cert) {
      setSelectedCertificate(cert)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Certificates List */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <h1 className="text-2xl font-bold mb-2">Your Certificates</h1>
              <p className="text-muted-foreground">Digital proof of secure data destruction</p>
            </div>

            <div className="space-y-4">
              {certificates.map((certificate) => (
                <Card
                  key={certificate.id}
                  className={`bg-card border-border cursor-pointer transition-all hover:border-accent ${
                    selectedCertificate?.id === certificate.id ? "border-accent glow-accent" : ""
                  }`}
                  onClick={() => setSelectedCertificate(certificate)}
                >
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
                          <FileCheck className="h-5 w-5 text-accent-foreground" />
                        </div>
                        <div>
                          <h3 className="font-semibold">{certificate.id}</h3>
                          <p className="text-sm text-muted-foreground">{certificate.deviceName}</p>
                        </div>
                      </div>
                      <Badge className="bg-accent text-accent-foreground">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Verified
                      </Badge>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Date:</span>
                        <span className="ml-2">{certificate.wipeDate}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Algorithm:</span>
                        <span className="ml-2">{certificate.algorithm}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Partitions:</span>
                        <span className="ml-2">{certificate.partitions.length}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Passes:</span>
                        <span className="ml-2">{certificate.passes}</span>
                      </div>
                    </div>

                    <div className="flex gap-2 mt-4">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={(e) => {
                          e.stopPropagation()
                          handleDownloadPDF(certificate)
                        }}
                        className="bg-transparent"
                      >
                        <Download className="h-3 w-3 mr-1" />
                        PDF
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={(e) => {
                          e.stopPropagation()
                          handleDownloadJSON(certificate)
                        }}
                        className="bg-transparent"
                      >
                        <Download className="h-3 w-3 mr-1" />
                        JSON
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Certificate Details & Verification */}
          <div className="space-y-6">
            {/* Certificate Verification */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-secondary" />
                  Verify Certificate
                </CardTitle>
                <CardDescription>Enter a certificate ID to verify its authenticity</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="verification">Certificate ID</Label>
                  <Input
                    id="verification"
                    placeholder="CERT-2024-XXX"
                    value={verificationId}
                    onChange={(e) => setVerificationId(e.target.value)}
                    className="bg-input border-border focus:border-accent focus:ring-accent/20"
                  />
                </div>
                <Button
                  onClick={handleVerifyCertificate}
                  className="w-full bg-secondary text-secondary-foreground hover:glow-secondary"
                >
                  <Search className="h-4 w-4 mr-2" />
                  Verify Certificate
                </Button>
              </CardContent>
            </Card>

            {/* Selected Certificate Details */}
            {selectedCertificate && (
              <Card className="bg-card border-accent glow-accent">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Verified className="h-5 w-5 text-accent" />
                    Certificate Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Certificate Header */}
                  <div className="text-center p-4 bg-accent/10 rounded-lg border border-accent/20">
                    <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center mx-auto mb-3">
                      <FileCheck className="h-6 w-6 text-accent-foreground" />
                    </div>
                    <h3 className="font-bold text-lg text-accent mb-1">Data Wipe Certificate</h3>
                    <p className="text-sm text-muted-foreground">Digital Signature Verified</p>
                  </div>

                  {/* Certificate Content */}
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <FileText className="h-4 w-4 text-muted-foreground" />
                          <span className="font-medium">Certificate ID</span>
                        </div>
                        <p className="text-accent font-mono">{selectedCertificate.id}</p>
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <User className="h-4 w-4 text-muted-foreground" />
                          <span className="font-medium">User</span>
                        </div>
                        <p>{selectedCertificate.userName}</p>
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <HardDrive className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium">Device Information</span>
                      </div>
                      <div className="bg-muted/30 p-3 rounded-lg">
                        <p className="font-medium">{selectedCertificate.deviceName}</p>
                        <p className="text-sm text-muted-foreground">ID: {selectedCertificate.deviceId}</p>
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium">Wipe Details</span>
                      </div>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Date & Time:</span>
                          <span>
                            {selectedCertificate.wipeDate} at {selectedCertificate.wipeTime}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>Algorithm:</span>
                          <span>{selectedCertificate.algorithm}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Overwrite Passes:</span>
                          <span>{selectedCertificate.passes}</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <span className="font-medium mb-2 block">Wiped Partitions:</span>
                      <div className="space-y-1">
                        {selectedCertificate.partitions.map((partition, index) => (
                          <div key={index} className="flex items-center gap-2 text-sm">
                            <CheckCircle className="h-3 w-3 text-accent" />
                            <span>{partition}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="border-t border-border pt-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Lock className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium">Digital Signature</span>
                      </div>
                      <p className="text-xs font-mono text-muted-foreground break-all bg-muted/30 p-2 rounded">
                        {selectedCertificate.signature}
                      </p>
                    </div>

                    <div className="bg-accent/10 p-3 rounded-lg border border-accent/20 text-center">
                      <CheckCircle className="h-5 w-5 text-accent mx-auto mb-1" />
                      <p className="text-sm font-medium text-accent">Data Not Recoverable ✓</p>
                      <p className="text-xs text-muted-foreground">
                        This certificate confirms that data has been securely wiped and cannot be recovered.
                      </p>
                    </div>
                  </div>

                  {/* Download Actions */}
                  <div className="flex gap-2">
                    <Button
                      onClick={() => handleDownloadPDF(selectedCertificate)}
                      className="flex-1 bg-accent text-accent-foreground hover:glow-accent"
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Download PDF
                    </Button>
                    <Button
                      onClick={() => handleDownloadJSON(selectedCertificate)}
                      variant="outline"
                      className="flex-1 bg-transparent"
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Download JSON
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
