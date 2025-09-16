"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Navigation } from "@/components/navigation"
import { HardDrive, Usb, Shield, AlertTriangle, CheckCircle, FileX, Trash2, Lock } from "lucide-react"
import Link from "next/link"

interface StorageDevice {
  id: string
  name: string
  type: "ssd" | "hdd" | "usb"
  size: string
  partitions: string[]
  selected: boolean
}

export default function DataWipePage() {
  const [step, setStep] = useState<"permission" | "selection" | "wiping" | "complete">("permission")
  const [progress, setProgress] = useState(0)
  const [currentOperation, setCurrentOperation] = useState("")
  const [permissionGranted, setPermissionGranted] = useState(false)

  // Mock storage devices
  const [devices, setDevices] = useState<StorageDevice[]>([
    {
      id: "ssd-1",
      name: "Samsung SSD 970 EVO",
      type: "ssd",
      size: "500GB",
      partitions: ["C: (Windows)", "D: (Data)"],
      selected: false,
    },
    {
      id: "hdd-1",
      name: "WD Blue HDD",
      type: "hdd",
      size: "1TB",
      partitions: ["E: (Storage)", "F: (Backup)"],
      selected: false,
    },
    {
      id: "usb-1",
      name: "Kingston DataTraveler",
      type: "usb",
      size: "32GB",
      partitions: ["G: (Removable)"],
      selected: false,
    },
  ])

  const handlePermissionGrant = () => {
    setPermissionGranted(true)
    setStep("selection")
  }

  const handleDeviceToggle = (deviceId: string) => {
    setDevices((prev) =>
      prev.map((device) => (device.id === deviceId ? { ...device, selected: !device.selected } : device)),
    )
  }

  const handleStartWipe = () => {
    setStep("wiping")
    simulateWipeProcess()
  }

  const simulateWipeProcess = () => {
    const operations = [
      "Initializing secure wipe process...",
      "Scanning selected storage devices...",
      "Beginning DoD 5220.22-M standard wipe...",
      "Pass 1/3: Writing random data...",
      "Pass 2/3: Writing complement data...",
      "Pass 3/3: Writing random data...",
      "Verifying data destruction...",
      "Generating security certificate...",
      "Wipe process completed successfully!",
    ]

    let currentStep = 0
    const interval = setInterval(() => {
      if (currentStep < operations.length) {
        setCurrentOperation(operations[currentStep])
        setProgress(((currentStep + 1) / operations.length) * 100)
        currentStep++
      } else {
        clearInterval(interval)
        setTimeout(() => setStep("complete"), 1000)
      }
    }, 2000)
  }

  const selectedDevices = devices.filter((device) => device.selected)

  const getDeviceIcon = (type: string) => {
    switch (type) {
      case "ssd":
      case "hdd":
        return <HardDrive className="h-6 w-6" />
      case "usb":
        return <Usb className="h-6 w-6" />
      default:
        return <HardDrive className="h-6 w-6" />
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        {/* Permission Step */}
        {step === "permission" && (
          <div className="max-w-2xl mx-auto">
            <Card className="bg-card border-border glow-accent">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-primary-foreground" />
                </div>
                <CardTitle className="text-2xl">Grant Storage Access</CardTitle>
                <CardDescription>
                  SecureWipe needs permission to access your local storage devices for secure data wiping.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="bg-muted/30 p-4 rounded-lg border border-border">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="h-5 w-5 text-accent mt-0.5" />
                    <div>
                      <h4 className="font-medium mb-2">Important Security Notice</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• We only access storage devices you explicitly select</li>
                        <li>• No data is transmitted or stored on our servers</li>
                        <li>• All operations are performed locally on your device</li>
                        <li>• You can revoke access at any time</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="permission"
                    checked={permissionGranted}
                    onCheckedChange={(checked) => setPermissionGranted(checked as boolean)}
                  />
                  <label htmlFor="permission" className="text-sm">
                    I understand and grant permission to access my storage devices for secure wiping
                  </label>
                </div>

                <Button
                  onClick={handlePermissionGrant}
                  disabled={!permissionGranted}
                  className="w-full bg-accent text-accent-foreground hover:glow-accent"
                  size="lg"
                >
                  Grant Access & Continue
                </Button>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Selection Step */}
        {step === "selection" && (
          <div className="max-w-4xl mx-auto">
            <div className="mb-6">
              <h1 className="text-2xl font-bold mb-2">Select Storage Devices</h1>
              <p className="text-muted-foreground">Choose the drives and partitions you want to securely wipe.</p>
            </div>

            <div className="grid gap-6 mb-8">
              {devices.map((device) => (
                <Card
                  key={device.id}
                  className={`bg-card border-border cursor-pointer transition-all ${
                    device.selected ? "border-accent glow-accent" : "hover:border-secondary"
                  }`}
                  onClick={() => handleDeviceToggle(device.id)}
                >
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                          <Checkbox checked={device.selected} onChange={() => {}} />
                          <div className={`p-2 rounded-lg ${device.selected ? "bg-accent" : "bg-muted"}`}>
                            {getDeviceIcon(device.type)}
                          </div>
                        </div>
                        <div>
                          <h3 className="font-semibold">{device.name}</h3>
                          <p className="text-sm text-muted-foreground">
                            {device.size} • {device.type.toUpperCase()}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge variant={device.selected ? "default" : "secondary"} className="mb-2">
                          {device.partitions.length} partition{device.partitions.length > 1 ? "s" : ""}
                        </Badge>
                        <div className="text-xs text-muted-foreground">{device.partitions.join(", ")}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {selectedDevices.length > 0 && (
              <Card className="bg-destructive/10 border-destructive/20">
                <CardContent className="p-6">
                  <div className="flex items-start gap-3 mb-4">
                    <AlertTriangle className="h-5 w-5 text-destructive mt-0.5" />
                    <div>
                      <h4 className="font-medium text-destructive mb-2">Warning: Data Will Be Permanently Deleted</h4>
                      <p className="text-sm text-muted-foreground">
                        This action cannot be undone. All data on selected devices will be securely overwritten and
                        become unrecoverable.
                      </p>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-sm font-medium">
                        {selectedDevices.length} device{selectedDevices.length > 1 ? "s" : ""} selected
                      </p>
                      <p className="text-xs text-muted-foreground">{selectedDevices.map((d) => d.name).join(", ")}</p>
                    </div>
                    <Button onClick={handleStartWipe} className="bg-destructive text-destructive-foreground">
                      <Trash2 className="h-4 w-4 mr-2" />
                      Proceed to Secure Delete
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        )}

        {/* Wiping Step */}
        {step === "wiping" && (
          <div className="max-w-2xl mx-auto">
            <Card className="bg-card border-border">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-destructive rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                  <FileX className="h-8 w-8 text-destructive-foreground" />
                </div>
                <CardTitle className="text-2xl">Secure Wipe in Progress</CardTitle>
                <CardDescription>
                  Please do not disconnect or power off your device during this process.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex justify-between text-sm">
                    <span>Progress</span>
                    <span>{Math.round(progress)}%</span>
                  </div>
                  <Progress value={progress} className="h-3" />
                </div>

                <div className="bg-muted/30 p-4 rounded-lg border border-border">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
                    <span className="text-sm font-medium">Current Operation</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{currentOperation}</p>
                </div>

                <div className="space-y-2">
                  <h4 className="font-medium">Wiping Devices:</h4>
                  {selectedDevices.map((device) => (
                    <div key={device.id} className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-accent" />
                      <span>
                        {device.name} ({device.size})
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Complete Step */}
        {step === "complete" && (
          <div className="max-w-2xl mx-auto">
            <Card className="bg-card border-border glow-accent">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="h-8 w-8 text-accent-foreground" />
                </div>
                <CardTitle className="text-2xl text-accent">Wipe Completed Successfully!</CardTitle>
                <CardDescription>Your data has been securely wiped and is now unrecoverable.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="bg-accent/10 p-4 rounded-lg border border-accent/20">
                  <div className="flex items-center gap-2 mb-2">
                    <Lock className="h-5 w-5 text-accent" />
                    <span className="font-medium">Security Certificate Generated</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Certificate ID: CERT-{new Date().getFullYear()}-
                    {String(Math.floor(Math.random() * 1000)).padStart(3, "0")}
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="font-medium">Wiped Devices:</h4>
                  {selectedDevices.map((device) => (
                    <div key={device.id} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-accent" />
                        <span className="text-sm">
                          {device.name} ({device.size})
                        </span>
                      </div>
                      <Badge className="bg-accent text-accent-foreground">Wiped</Badge>
                    </div>
                  ))}
                </div>

                <div className="flex gap-4">
                  <Link href="/certificates" className="flex-1">
                    <Button className="w-full bg-accent text-accent-foreground hover:glow-accent">
                      View Certificate
                    </Button>
                  </Link>
                  <Link href="/dashboard" className="flex-1">
                    <Button variant="outline" className="w-full bg-transparent">
                      Back to Dashboard
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
