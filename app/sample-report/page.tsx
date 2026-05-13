'use client'

import * as React from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import {
  ArrowRight,
  BarChart3,
  Calendar,
  CheckCircle2,
  Download,
  FileText,
  Leaf,
  Sun,
  TrendingUp,
  Zap,
} from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'

export default function SampleReportPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ReportViewer />
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}

function HeroSection() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-20">
      <div className="absolute inset-0 bg-gradient-to-b from-accent/50 via-background to-background" />
      <div className="absolute top-20 right-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      
      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent text-accent-foreground text-sm font-medium mb-6"
          >
            <FileText className="h-4 w-4" />
            Sample Report
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-6"
          >
            See What You&apos;ll Receive
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg sm:text-xl text-muted-foreground leading-relaxed"
          >
            Explore a sample feasibility report to understand the clarity and 
            depth of analysis we provide to every institution we work with.
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-sm text-muted-foreground/70 mt-4"
          >
            Note: This is a demonstration report with sample data for illustrative purposes.
          </motion.p>
        </div>
      </div>
    </section>
  )
}

function ReportViewer() {
  const [activeSection, setActiveSection] = React.useState('executive')

  return (
    <section className="py-12 sm:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          {/* Report Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Card className="mb-8">
              <CardHeader className="pb-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <CardDescription className="text-primary font-medium mb-1">
                      SAMPLE FEASIBILITY REPORT
                    </CardDescription>
                    <CardTitle className="text-2xl sm:text-3xl">
                      Lincoln Elementary School
                    </CardTitle>
                    <p className="text-muted-foreground mt-2">
                      Solar Feasibility Assessment - Prepared by HelioBridge
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">Report Date</p>
                      <p className="font-medium">March 15, 2026</p>
                    </div>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-2" />
                      Download PDF
                    </Button>
                  </div>
                </div>
              </CardHeader>
            </Card>
          </motion.div>

          {/* Report Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <Tabs value={activeSection} onValueChange={setActiveSection} className="w-full">
              <TabsList className="w-full flex-wrap h-auto gap-2 bg-muted/50 p-2">
                <TabsTrigger value="executive" className="flex-1 min-w-[120px]">
                  Executive Summary
                </TabsTrigger>
                <TabsTrigger value="site" className="flex-1 min-w-[120px]">
                  Site Analysis
                </TabsTrigger>
                <TabsTrigger value="financial" className="flex-1 min-w-[120px]">
                  Financial
                </TabsTrigger>
                <TabsTrigger value="environmental" className="flex-1 min-w-[120px]">
                  Environmental
                </TabsTrigger>
                <TabsTrigger value="recommendations" className="flex-1 min-w-[120px]">
                  Recommendations
                </TabsTrigger>
              </TabsList>

              <div className="mt-6">
                <TabsContent value="executive">
                  <ExecutiveSummary />
                </TabsContent>
                <TabsContent value="site">
                  <SiteAnalysis />
                </TabsContent>
                <TabsContent value="financial">
                  <FinancialAnalysis />
                </TabsContent>
                <TabsContent value="environmental">
                  <EnvironmentalImpact />
                </TabsContent>
                <TabsContent value="recommendations">
                  <Recommendations />
                </TabsContent>
              </div>
            </Tabs>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function ExecutiveSummary() {
  const keyMetrics = [
    {
      icon: Sun,
      label: 'System Size',
      value: '125 kW',
      description: 'Recommended capacity',
    },
    {
      icon: TrendingUp,
      label: 'Annual Savings',
      value: '$28,400',
      description: 'Estimated yearly savings',
    },
    {
      icon: Calendar,
      label: 'Payback Period',
      value: '7.2 years',
      description: 'Simple payback',
    },
    {
      icon: Zap,
      label: 'Energy Offset',
      value: '78%',
      description: 'Of annual consumption',
    },
  ]

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-primary" />
            Executive Summary
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="text-muted-foreground leading-relaxed">
            Lincoln Elementary School presents a strong candidate for solar adoption. 
            With approximately 22,000 square feet of suitable roof space, favorable 
            sun exposure, and consistent daytime energy usage patterns typical of 
            educational facilities, the site is well-positioned to benefit from 
            on-site solar generation.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {keyMetrics.map((metric) => (
              <Card key={metric.label} className="bg-muted/30">
                <CardContent className="pt-6">
                  <metric.icon className="h-8 w-8 text-primary mb-3" />
                  <p className="text-sm text-muted-foreground">{metric.label}</p>
                  <p className="text-2xl font-bold text-foreground">{metric.value}</p>
                  <p className="text-xs text-muted-foreground mt-1">{metric.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="bg-accent/50 rounded-lg p-6">
            <h4 className="font-semibold text-foreground mb-3">Key Findings</h4>
            <ul className="space-y-2">
              {[
                'Roof structure is adequate for solar installation with no reinforcement needed',
                'Current utility rate structure favors solar with net metering available',
                'Federal ITC (30%) and state rebates significantly improve project economics',
                'School schedule aligns well with peak solar production hours',
              ].map((finding, index) => (
                <li key={index} className="flex items-start gap-2 text-muted-foreground">
                  <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-1" />
                  <span>{finding}</span>
                </li>
              ))}
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function SiteAnalysis() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sun className="h-5 w-5 text-primary" />
            Site Analysis
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-foreground mb-4">Roof Assessment</h4>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-muted-foreground">Usable Roof Area</span>
                    <span className="font-medium">22,000 sq ft</span>
                  </div>
                  <Progress value={85} className="h-2" />
                  <p className="text-xs text-muted-foreground mt-1">85% of total roof area</p>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-muted-foreground">Roof Condition</span>
                    <span className="font-medium">Good</span>
                  </div>
                  <Progress value={80} className="h-2" />
                  <p className="text-xs text-muted-foreground mt-1">15+ years remaining life</p>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-muted-foreground">Sun Exposure</span>
                    <span className="font-medium">Excellent</span>
                  </div>
                  <Progress value={92} className="h-2" />
                  <p className="text-xs text-muted-foreground mt-1">Minimal shading impact</p>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">Energy Profile</h4>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="text-muted-foreground">Annual Consumption</span>
                  <span className="font-medium">245,000 kWh</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="text-muted-foreground">Peak Demand</span>
                  <span className="font-medium">85 kW</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="text-muted-foreground">Current Rate</span>
                  <span className="font-medium">$0.14/kWh</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-muted-foreground">Annual Energy Cost</span>
                  <span className="font-medium">$34,300</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-muted/30 rounded-lg p-6">
            <h4 className="font-semibold text-foreground mb-3">Site Considerations</h4>
            <p className="text-muted-foreground leading-relaxed">
              The main building roof has a slight south-facing orientation (approximately 
              15 degrees from true south), which is nearly optimal for solar production 
              in this region. The flat sections of the roof can accommodate tilted 
              racking systems to maximize production. No significant trees or adjacent 
              buildings create shading concerns during peak sun hours.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function FinancialAnalysis() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            Financial Analysis
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid md:grid-cols-3 gap-4">
            <Card className="bg-primary text-primary-foreground">
              <CardContent className="pt-6 text-center">
                <p className="text-sm opacity-80">Total System Cost</p>
                <p className="text-3xl font-bold">$312,500</p>
                <p className="text-xs opacity-70 mt-1">Before incentives</p>
              </CardContent>
            </Card>
            <Card className="bg-accent">
              <CardContent className="pt-6 text-center">
                <p className="text-sm text-muted-foreground">After Incentives</p>
                <p className="text-3xl font-bold text-foreground">$203,125</p>
                <p className="text-xs text-muted-foreground mt-1">Net cost</p>
              </CardContent>
            </Card>
            <Card className="bg-muted/30">
              <CardContent className="pt-6 text-center">
                <p className="text-sm text-muted-foreground">25-Year Savings</p>
                <p className="text-3xl font-bold text-foreground">$507,000</p>
                <p className="text-xs text-muted-foreground mt-1">Projected total</p>
              </CardContent>
            </Card>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Incentives Breakdown</h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center py-3 border-b">
                <div>
                  <p className="font-medium">Federal Investment Tax Credit (ITC)</p>
                  <p className="text-sm text-muted-foreground">30% of system cost</p>
                </div>
                <span className="text-lg font-semibold text-primary">-$93,750</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b">
                <div>
                  <p className="font-medium">State Solar Rebate</p>
                  <p className="text-sm text-muted-foreground">$0.10/W for schools</p>
                </div>
                <span className="text-lg font-semibold text-primary">-$12,500</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b">
                <div>
                  <p className="font-medium">Utility Rebate Program</p>
                  <p className="text-sm text-muted-foreground">Commercial solar incentive</p>
                </div>
                <span className="text-lg font-semibold text-primary">-$3,125</span>
              </div>
              <div className="flex justify-between items-center py-3 bg-accent/50 px-4 rounded-lg">
                <p className="font-semibold">Total Incentives</p>
                <span className="text-xl font-bold text-primary">-$109,375</span>
              </div>
            </div>
          </div>

          <div className="bg-muted/30 rounded-lg p-6">
            <h4 className="font-semibold text-foreground mb-3">ROI Summary</h4>
            <div className="grid sm:grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold text-foreground">7.2 years</p>
                <p className="text-sm text-muted-foreground">Simple Payback</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">12.8%</p>
                <p className="text-sm text-muted-foreground">Internal Rate of Return</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">2.5x</p>
                <p className="text-sm text-muted-foreground">Return on Investment</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function EnvironmentalImpact() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Leaf className="h-5 w-5 text-primary" />
            Environmental Impact
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="text-muted-foreground leading-relaxed">
            Beyond financial benefits, solar adoption provides significant environmental 
            advantages and educational opportunities for Lincoln Elementary School.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { value: '135', unit: 'tons', label: 'CO2 Avoided Annually', sublabel: 'Equivalent to planting 2,200 trees' },
              { value: '191', unit: 'MWh', label: 'Clean Energy Generated', sublabel: 'Per year' },
              { value: '67', unit: 'cars', label: 'Emissions Equivalent', sublabel: 'Cars off the road' },
              { value: '3,375', unit: 'tons', label: '25-Year CO2 Reduction', sublabel: 'Lifetime impact' },
            ].map((stat) => (
              <Card key={stat.label} className="bg-accent/50 text-center">
                <CardContent className="pt-6">
                  <p className="text-3xl font-bold text-foreground">
                    {stat.value}<span className="text-lg font-normal text-muted-foreground ml-1">{stat.unit}</span>
                  </p>
                  <p className="text-sm font-medium text-foreground mt-2">{stat.label}</p>
                  <p className="text-xs text-muted-foreground mt-1">{stat.sublabel}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="bg-muted/30 rounded-lg p-6">
            <h4 className="font-semibold text-foreground mb-3">Educational Opportunities</h4>
            <ul className="space-y-2">
              {[
                'Real-time energy monitoring dashboard for STEM curriculum integration',
                'Hands-on learning about renewable energy and sustainability',
                'Student-led energy conservation initiatives',
                'Community visibility and environmental leadership',
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-2 text-muted-foreground">
                  <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function Recommendations() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-primary" />
            Recommendations
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="bg-primary/10 border border-primary/20 rounded-lg p-6">
            <h4 className="font-semibold text-foreground mb-2">Primary Recommendation</h4>
            <p className="text-muted-foreground leading-relaxed">
              Based on our analysis, Lincoln Elementary School is a strong candidate 
              for solar adoption. We recommend proceeding to the vendor evaluation 
              phase to obtain detailed proposals and finalize system specifications.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Next Steps</h4>
            <div className="space-y-4">
              {[
                {
                  step: 1,
                  title: 'Request Vendor Proposals',
                  description: 'Solicit detailed proposals from 3-5 qualified installers for comparison.',
                },
                {
                  step: 2,
                  title: 'Conduct Stakeholder Review',
                  description: 'Present findings to school board and administration for feedback.',
                },
                {
                  step: 3,
                  title: 'Evaluate Financing Options',
                  description: 'Compare purchase, lease, and PPA structures based on school priorities.',
                },
                {
                  step: 4,
                  title: 'Finalize Timeline',
                  description: 'Align installation schedule with school calendar and budget cycles.',
                },
              ].map((item) => (
                <div key={item.step} className="flex gap-4">
                  <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-sm font-bold flex-shrink-0">
                    {item.step}
                  </div>
                  <div>
                    <h5 className="font-medium text-foreground">{item.title}</h5>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-muted/30 rounded-lg p-6">
            <h4 className="font-semibold text-foreground mb-3">Considerations</h4>
            <ul className="space-y-2">
              {[
                'Roof replacement not expected for 15+ years, making timing favorable',
                'Net metering policy currently favorable but should be confirmed at proposal stage',
                'Summer installation would minimize disruption to school operations',
                'Consider including electric vehicle charging infrastructure for future needs',
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-2 text-muted-foreground">
                  <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function CTASection() {
  return (
    <section className="py-16 sm:py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-4"
          >
            Ready for Your Own Assessment?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground mb-8"
          >
            Get a customized feasibility report tailored to your institution&apos;s 
            specific situation, energy needs, and goals.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Button asChild size="lg">
              <Link href="/book">
                Request Your Assessment
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
