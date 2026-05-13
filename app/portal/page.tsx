'use client'

import * as React from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Download,
  FileText,
  Key,
  Lock,
  MessageSquare,
  Scale,
  Shield,
} from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'

export default function PortalPage() {
  const [accessCode, setAccessCode] = React.useState('')
  const [isAuthenticated, setIsAuthenticated] = React.useState(false)
  const [isLoading, setIsLoading] = React.useState(false)
  const [error, setError] = React.useState('')

  const handleAccess = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    // Simulate authentication - in production this would verify the access code
    await new Promise((resolve) => setTimeout(resolve, 1000))

    if (accessCode.toLowerCase() === 'demo' || accessCode.length >= 8) {
      setIsAuthenticated(true)
    } else {
      setError('Invalid access code. Please check your code and try again.')
    }
    setIsLoading(false)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        {isAuthenticated ? <PortalDashboard /> : <AccessGate 
          accessCode={accessCode}
          setAccessCode={setAccessCode}
          onSubmit={handleAccess}
          isLoading={isLoading}
          error={error}
        />}
      </main>
      <Footer />
    </div>
  )
}

interface AccessGateProps {
  accessCode: string
  setAccessCode: (code: string) => void
  onSubmit: (e: React.FormEvent) => void
  isLoading: boolean
  error: string
}

function AccessGate({ accessCode, setAccessCode, onSubmit, isLoading, error }: AccessGateProps) {
  return (
    <section className="py-20 sm:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-md mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-8"
          >
            <div className="h-16 w-16 rounded-full bg-accent flex items-center justify-center mx-auto mb-6">
              <Lock className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-4">
              Client Portal
            </h1>
            <p className="text-muted-foreground">
              Enter your unique access code to view your assessment reports, 
              track progress, and access project resources.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Key className="h-5 w-5 text-primary" />
                  Secure Access
                </CardTitle>
                <CardDescription>
                  Your access code was provided in your welcome email.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={onSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="accessCode">Access Code</Label>
                    <Input
                      id="accessCode"
                      type="text"
                      placeholder="Enter your access code"
                      value={accessCode}
                      onChange={(e) => setAccessCode(e.target.value)}
                      className="font-mono"
                    />
                  </div>
                  {error && (
                    <p className="text-sm text-destructive">{error}</p>
                  )}
                  <Button type="submit" className="w-full" disabled={isLoading || !accessCode}>
                    {isLoading ? 'Verifying...' : 'Access Portal'}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </form>

                <div className="mt-6 pt-6 border-t">
                  <p className="text-sm text-muted-foreground text-center">
                    Don&apos;t have an access code?{' '}
                    <Link href="/book" className="text-primary hover:underline">
                      Request an assessment
                    </Link>{' '}
                    to get started.
                  </p>
                </div>
              </CardContent>
            </Card>

            <div className="mt-6 p-4 bg-muted/50 rounded-lg">
              <p className="text-sm text-muted-foreground text-center">
                <Shield className="h-4 w-4 inline-block mr-1" />
                Your data is encrypted and secure. We never share your information.
              </p>
            </div>

            {/* Demo hint */}
            <div className="mt-4 p-4 bg-accent/50 rounded-lg">
              <p className="text-sm text-center text-muted-foreground">
                <span className="font-medium text-foreground">Demo Mode:</span> Enter &quot;demo&quot; as the access code to preview the portal.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function PortalDashboard() {
  const [activeTab, setActiveTab] = React.useState('overview')

  return (
    <section className="py-12 sm:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <Badge className="mb-2">Active Project</Badge>
                <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
                  Westfield High School
                </h1>
                <p className="text-muted-foreground">
                  Solar Feasibility Assessment - Phase 2
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Contact Team
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Dashboard Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="w-full flex-wrap h-auto gap-2 bg-muted/50 p-2 mb-6">
                <TabsTrigger value="overview" className="flex-1 min-w-[100px]">
                  Overview
                </TabsTrigger>
                <TabsTrigger value="documents" className="flex-1 min-w-[100px]">
                  Documents
                </TabsTrigger>
                <TabsTrigger value="timeline" className="flex-1 min-w-[100px]">
                  Timeline
                </TabsTrigger>
                <TabsTrigger value="vendors" className="flex-1 min-w-[100px]">
                  Vendors
                </TabsTrigger>
              </TabsList>

              <TabsContent value="overview">
                <OverviewTab />
              </TabsContent>
              <TabsContent value="documents">
                <DocumentsTab />
              </TabsContent>
              <TabsContent value="timeline">
                <TimelineTab />
              </TabsContent>
              <TabsContent value="vendors">
                <VendorsTab />
              </TabsContent>
            </Tabs>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function OverviewTab() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {/* Progress Card */}
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Assessment Progress</CardTitle>
          <CardDescription>Current status of your feasibility assessment</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="font-medium">Overall Progress</span>
                <span className="text-muted-foreground">65%</span>
              </div>
              <Progress value={65} className="h-3" />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { label: 'Data Collection', status: 'complete', progress: 100 },
                { label: 'Site Analysis', status: 'complete', progress: 100 },
                { label: 'Financial Modeling', status: 'in-progress', progress: 60 },
                { label: 'Report Writing', status: 'upcoming', progress: 0 },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3">
                  <div className={`h-8 w-8 rounded-full flex items-center justify-center ${
                    item.status === 'complete' ? 'bg-primary text-primary-foreground' :
                    item.status === 'in-progress' ? 'bg-accent text-primary' :
                    'bg-muted text-muted-foreground'
                  }`}>
                    {item.status === 'complete' ? (
                      <CheckCircle2 className="h-4 w-4" />
                    ) : item.status === 'in-progress' ? (
                      <Clock className="h-4 w-4" />
                    ) : (
                      <span className="text-xs font-medium">4</span>
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{item.label}</p>
                    <p className="text-xs text-muted-foreground capitalize">{item.status.replace('-', ' ')}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Stats</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between items-center py-2 border-b">
            <span className="text-muted-foreground">Project Started</span>
            <span className="font-medium">Feb 12, 2026</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b">
            <span className="text-muted-foreground">Est. Completion</span>
            <span className="font-medium">Mar 28, 2026</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b">
            <span className="text-muted-foreground">Documents</span>
            <span className="font-medium">8 files</span>
          </div>
          <div className="flex justify-between items-center py-2">
            <span className="text-muted-foreground">Project Team</span>
            <span className="font-medium">HelioBridge</span>
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card className="lg:col-span-3">
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { date: 'Mar 8, 2026', action: 'Site analysis completed', type: 'milestone' },
              { date: 'Mar 5, 2026', action: 'Energy consumption data received', type: 'document' },
              { date: 'Mar 1, 2026', action: 'Initial site visit conducted', type: 'activity' },
              { date: 'Feb 25, 2026', action: 'Utility bills uploaded', type: 'document' },
              { date: 'Feb 12, 2026', action: 'Project kickoff meeting', type: 'milestone' },
            ].map((activity, index) => (
              <div key={index} className="flex items-center gap-4">
                <div className={`h-2 w-2 rounded-full ${
                  activity.type === 'milestone' ? 'bg-primary' :
                  activity.type === 'document' ? 'bg-blue-500' :
                  'bg-muted-foreground'
                }`} />
                <span className="text-sm text-muted-foreground w-24">{activity.date}</span>
                <span className="text-sm">{activity.action}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function DocumentsTab() {
  const documents = [
    { name: 'Initial Assessment Summary', type: 'PDF', size: '2.4 MB', date: 'Mar 1, 2026', status: 'available' },
    { name: 'Site Photos & Documentation', type: 'ZIP', size: '45.2 MB', date: 'Mar 3, 2026', status: 'available' },
    { name: 'Energy Usage Analysis', type: 'PDF', size: '1.8 MB', date: 'Mar 5, 2026', status: 'available' },
    { name: 'Preliminary Financial Model', type: 'XLSX', size: '856 KB', date: 'Mar 8, 2026', status: 'draft' },
    { name: 'Final Feasibility Report', type: 'PDF', size: '-', date: 'Expected Mar 28', status: 'pending' },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Project Documents</CardTitle>
        <CardDescription>Download reports, data, and project files</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {documents.map((doc, index) => (
            <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-lg bg-accent flex items-center justify-center">
                  <FileText className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium">{doc.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {doc.type} {doc.size !== '-' && `• ${doc.size}`} • {doc.date}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {doc.status === 'available' && (
                  <Button size="sm" variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </Button>
                )}
                {doc.status === 'draft' && (
                  <Badge variant="secondary">Draft</Badge>
                )}
                {doc.status === 'pending' && (
                  <Badge variant="outline">Pending</Badge>
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

function TimelineTab() {
  const timeline = [
    { phase: 'Project Kickoff', date: 'Feb 12, 2026', status: 'complete', description: 'Initial meeting and scope definition' },
    { phase: 'Data Collection', date: 'Feb 12-20', status: 'complete', description: 'Gathering utility bills, site info, and requirements' },
    { phase: 'Site Visit', date: 'Mar 1, 2026', status: 'complete', description: 'On-site assessment and measurements' },
    { phase: 'Site Analysis', date: 'Mar 1-8', status: 'complete', description: 'Roof evaluation, shading analysis, solar potential' },
    { phase: 'Financial Modeling', date: 'Mar 8-18', status: 'in-progress', description: 'ROI calculations, incentive analysis, projections' },
    { phase: 'Report Writing', date: 'Mar 18-25', status: 'upcoming', description: 'Compiling findings into comprehensive report' },
    { phase: 'Report Delivery', date: 'Mar 28, 2026', status: 'upcoming', description: 'Final report presentation and discussion' },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Project Timeline</CardTitle>
        <CardDescription>Track your assessment progress through each phase</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="relative">
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-border" />
          <div className="space-y-8">
            {timeline.map((item, index) => (
              <div key={index} className="relative flex gap-6 pl-12">
                <div className={`absolute left-0 h-8 w-8 rounded-full flex items-center justify-center ${
                  item.status === 'complete' ? 'bg-primary text-primary-foreground' :
                  item.status === 'in-progress' ? 'bg-accent border-2 border-primary text-primary' :
                  'bg-muted text-muted-foreground'
                }`}>
                  {item.status === 'complete' ? (
                    <CheckCircle2 className="h-4 w-4" />
                  ) : item.status === 'in-progress' ? (
                    <Clock className="h-4 w-4" />
                  ) : (
                    <span className="text-xs font-medium">{index + 1}</span>
                  )}
                </div>
                <div className="flex-1 pb-2">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-semibold text-foreground">{item.phase}</h4>
                    {item.status === 'in-progress' && (
                      <Badge className="bg-primary/10 text-primary border-0">In Progress</Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mb-1">{item.date}</p>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function VendorsTab() {
  const vendors = [
    {
      name: 'SunPower Commercial',
      rating: 'Highly Rated',
      systemSize: '150 kW',
      cost: '$375,000',
      payback: '6.8 years',
      warranty: '25 years',
    },
    {
      name: 'Green Energy Solutions',
      rating: 'Good',
      systemSize: '145 kW',
      cost: '$348,000',
      payback: '7.2 years',
      warranty: '20 years',
    },
    {
      name: 'Regional Solar Co.',
      rating: 'Good',
      systemSize: '155 kW',
      cost: '$362,000',
      payback: '7.5 years',
      warranty: '25 years',
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Scale className="h-5 w-5 text-primary" />
          Vendor Comparison
        </CardTitle>
        <CardDescription>
          Compare proposals from qualified solar installers (sample data for demonstration)
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4 font-medium">Vendor</th>
                <th className="text-left py-3 px-4 font-medium">System Size</th>
                <th className="text-left py-3 px-4 font-medium">Total Cost</th>
                <th className="text-left py-3 px-4 font-medium">Payback</th>
                <th className="text-left py-3 px-4 font-medium">Warranty</th>
                <th className="text-left py-3 px-4 font-medium">Rating</th>
              </tr>
            </thead>
            <tbody>
              {vendors.map((vendor, index) => (
                <tr key={index} className="border-b last:border-0">
                  <td className="py-4 px-4">
                    <p className="font-medium">{vendor.name}</p>
                  </td>
                  <td className="py-4 px-4 text-muted-foreground">{vendor.systemSize}</td>
                  <td className="py-4 px-4 text-muted-foreground">{vendor.cost}</td>
                  <td className="py-4 px-4 text-muted-foreground">{vendor.payback}</td>
                  <td className="py-4 px-4 text-muted-foreground">{vendor.warranty}</td>
                  <td className="py-4 px-4">
                    <Badge variant={vendor.rating === 'Highly Rated' ? 'default' : 'secondary'}>
                      {vendor.rating}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 p-4 bg-muted/50 rounded-lg">
          <p className="text-sm text-muted-foreground">
            <strong className="text-foreground">Note:</strong> This comparison is for demonstration purposes. 
            Your actual vendor comparison will include detailed analysis of equipment quality, 
            installation approach, financing options, and customer references.
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
