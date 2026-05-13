'use client'

import * as React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  FileText,
  Handshake,
  HelpCircle,
  Lightbulb,
  Scale,
  School,
  Search,
  Shield,
  Sparkles,
  Sun,
  Users,
  Zap,
  BookOpen,
} from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { cn } from '@/lib/utils'

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <WhySolarFeelsComplicated />
        <ServicesSection />
        <WhyChooseUs />
        <ProcessTimeline />
        <FAQPreview />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  )
}

function HeroSection() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32 lg:py-40">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <Image
          src="/images/solar-school-bg.jpg"
          alt=""
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/85 to-background" />
      </div>
      
      {/* Animated light reflections */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            opacity: [0.3, 0.5, 0.3],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-10 right-[10%] w-96 h-96 bg-primary/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            opacity: [0.2, 0.4, 0.2],
            scale: [1.1, 1, 1.1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute bottom-20 left-[5%] w-80 h-80 bg-chart-2/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            opacity: [0.15, 0.3, 0.15],
            y: [0, -20, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
          className="absolute top-1/3 left-1/3 w-64 h-64 bg-chart-4/10 rounded-full blur-3xl"
        />
      </div>
      
      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          {/* Glassmorphism badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-background/60 backdrop-blur-md border border-border/50 text-foreground text-sm font-medium mb-8 shadow-lg">
              <Sun className="h-4 w-4 text-primary" />
              Student-Led Solar Guidance
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground text-balance"
          >
            Helping schools adopt solar energy with{' '}
            <span className="text-primary">clarity and confidence</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty"
          >
            A student-led initiative providing feasibility analysis, vendor comparison, and 
            structured guidance for institutions exploring solar adoption.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button asChild size="lg" className="text-base shadow-lg">
              <Link href="/book">
                Request Assessment
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-base bg-background/60 backdrop-blur-sm border-border/50">
              <Link href="/sample-report">
                View Sample Report
                <FileText className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </motion.div>

          {/* Trust messaging instead of fake stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-16"
          >
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-background/50 backdrop-blur-sm border border-border/30">
              <Shield className="h-5 w-5 text-primary" />
              <span className="text-sm text-muted-foreground">
                Independent analysis with no vendor affiliations or commissions
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function AboutSection() {
  return (
    <section className="relative py-20 sm:py-28 overflow-hidden">
      {/* Subtle background texture */}
      <div className="absolute inset-0 bg-muted/30" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
      
      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-6">
              About HelioBridge
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              HelioBridge is a student-led initiative that helps schools and institutions 
              understand solar adoption. We don&apos;t install panels or sell equipment — we 
              provide the clarity institutions need before making important energy decisions.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Our team combines academic research with practical analysis to deliver 
              unbiased feasibility assessments, simplified reports, and structured guidance 
              throughout the solar exploration process.
            </p>
            <Button asChild variant="outline">
              <Link href="/about">
                Learn More About Us
                <ChevronRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {[
              { icon: School, label: 'School-Focused', desc: 'Designed for educational institutions' },
              { icon: BookOpen, label: 'Research-Backed', desc: 'Data-driven analysis and insights' },
              { icon: Users, label: 'Student-Led', desc: 'Fresh perspectives, academic rigor' },
              { icon: Shield, label: 'Unbiased', desc: 'No vendor affiliations or commissions' },
            ].map((item) => (
              <Card key={item.label} className="text-center p-6 hover:shadow-md transition-shadow bg-card/80 backdrop-blur-sm">
                <item.icon className="h-10 w-10 mx-auto text-primary mb-3" />
                <h3 className="font-semibold text-foreground mb-1">{item.label}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </Card>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function WhySolarFeelsComplicated() {
  const challenges = [
    {
      icon: Search,
      title: 'Too Many Vendors',
      description: 'Dozens of solar companies with competing claims, making it hard to know who to trust.',
    },
    {
      icon: Scale,
      title: 'Confusing Proposals',
      description: 'Technical jargon and varying methodologies make proposals difficult to compare.',
    },
    {
      icon: HelpCircle,
      title: 'Unclear ROI',
      description: 'Conflicting estimates and assumptions make it hard to understand true savings potential.',
    },
    {
      icon: Lightbulb,
      title: 'Lack of Internal Expertise',
      description: 'Most institutions lack dedicated staff to evaluate solar options objectively.',
    },
  ]

  return (
    <section className="relative py-20 sm:py-28 overflow-hidden">
      {/* Subtle environmental background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-muted/20" />
      
      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-4"
          >
            Why Solar Feels Complicated
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground"
          >
            For schools and institutions, exploring solar energy often raises more questions than answers.
          </motion.p>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {challenges.map((challenge) => (
            <motion.div key={challenge.title} variants={fadeInUp}>
              <Card className="h-full hover:shadow-md transition-all hover:border-primary/20 bg-card/80 backdrop-blur-sm">
                <CardContent className="pt-6">
                  <div className="h-12 w-12 rounded-lg bg-accent flex items-center justify-center mb-4">
                    <challenge.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{challenge.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {challenge.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function ServicesSection() {
  const [expandedService, setExpandedService] = React.useState<string | null>(null)

  const services = [
    {
      id: 'feasibility',
      icon: ClipboardCheck,
      title: 'Feasibility Assessment',
      description: 'Comprehensive analysis of your site, energy usage, and solar potential.',
      details: [
        'Site evaluation and shading analysis',
        'Energy consumption pattern review',
        'Roof condition assessment',
        'Local regulations and incentives',
        'Preliminary system sizing',
      ],
    },
    {
      id: 'reports',
      icon: BarChart3,
      title: 'Report & ROI Insights',
      description: 'Clear, simplified reports that translate complex data into actionable insights.',
      details: [
        'Projected energy savings',
        'Financial analysis and payback period',
        'Environmental impact metrics',
        'Risk assessment and considerations',
        'Executive summary for stakeholders',
      ],
    },
    {
      id: 'vendor',
      icon: Scale,
      title: 'Vendor Comparison',
      description: 'Unbiased evaluation of vendor proposals to help you make informed decisions.',
      details: [
        'Side-by-side proposal comparison',
        'Warranty and guarantee analysis',
        'Equipment quality assessment',
        'Pricing transparency review',
        'Vendor reputation research',
      ],
    },
    {
      id: 'guidance',
      icon: Handshake,
      title: 'Guidance & Coordination',
      description: 'Ongoing support throughout your solar exploration journey.',
      details: [
        'Question answering and clarification',
        'Meeting preparation and support',
        'Decision framework development',
        'Stakeholder communication assistance',
        'Implementation roadmap guidance',
      ],
    },
  ]

  return (
    <section className="relative py-20 sm:py-28 overflow-hidden">
      {/* Layered background */}
      <div className="absolute inset-0 bg-muted/30" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
      
      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-4"
          >
            Our Services
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground"
          >
            We provide the clarity and structure needed to navigate solar adoption confidently.
          </motion.p>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 gap-6"
        >
          {services.map((service) => (
            <motion.div key={service.id} variants={fadeInUp}>
              <Card
                className={cn(
                  'h-full cursor-pointer transition-all bg-card/80 backdrop-blur-sm',
                  expandedService === service.id
                    ? 'ring-2 ring-primary shadow-lg'
                    : 'hover:shadow-md hover:border-primary/20'
                )}
                onClick={() => setExpandedService(expandedService === service.id ? null : service.id)}
              >
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <service.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-2">{service.title}</CardTitle>
                      <CardDescription className="text-base">{service.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                {expandedService === service.id && (
                  <CardContent className="pt-0">
                    <ul className="space-y-2 ml-16">
                      {service.details.map((detail) => (
                        <li key={detail} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                )}
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function WhyChooseUs() {
  const reasons = [
    {
      icon: Shield,
      title: 'Unbiased Analysis',
      description: 'We have no vendor affiliations or commission structures. Our only goal is helping you understand your options clearly.',
    },
    {
      icon: School,
      title: 'Education-Focused',
      description: 'We understand the unique needs, budget cycles, and decision-making processes of educational institutions.',
    },
    {
      icon: Sparkles,
      title: 'Fresh Perspective',
      description: 'Our student team brings academic rigor and innovative thinking to a traditionally opaque industry.',
    },
    {
      icon: Zap,
      title: 'Simplified Approach',
      description: 'We translate complex technical and financial information into clear, actionable insights for any stakeholder.',
    },
  ]

  return (
    <section className="relative py-20 sm:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-muted/20 via-background to-primary/5" />
      
      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-4"
          >
            Why Choose HelioBridge
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground"
          >
            Real students thoughtfully helping institutions navigate confusing solar decisions.
          </motion.p>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {reasons.map((reason) => (
            <motion.div key={reason.title} variants={fadeInUp}>
              <Card className="h-full text-center hover:shadow-md transition-all hover:border-primary/20 bg-card/80 backdrop-blur-sm">
                <CardContent className="pt-6">
                  <div className="h-14 w-14 rounded-full bg-accent flex items-center justify-center mx-auto mb-4">
                    <reason.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{reason.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {reason.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function ProcessTimeline() {
  const steps = [
    {
      step: 1,
      title: 'Initial Consultation',
      description: 'We learn about your institution, goals, and current energy situation.',
    },
    {
      step: 2,
      title: 'Site Assessment',
      description: 'Our team evaluates your facility and analyzes energy usage patterns.',
    },
    {
      step: 3,
      title: 'Analysis & Report',
      description: 'We compile findings into a clear, comprehensive feasibility report.',
    },
    {
      step: 4,
      title: 'Vendor Review',
      description: 'If desired, we help evaluate and compare vendor proposals objectively.',
    },
    {
      step: 5,
      title: 'Ongoing Support',
      description: 'We remain available to answer questions and provide guidance as needed.',
    },
  ]

  return (
    <section className="relative py-20 sm:py-28 overflow-hidden">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-muted/30" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
      
      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-4"
          >
            Our Process
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground"
          >
            A structured approach to help you understand solar with confidence.
          </motion.p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-border transform sm:-translate-x-1/2" />

            {steps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={cn(
                  'relative flex items-center gap-6 mb-8 last:mb-0',
                  index % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'
                )}
              >
                {/* Timeline dot */}
                <div className="absolute left-4 sm:left-1/2 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-sm font-bold transform -translate-x-1/2 z-10">
                  {step.step}
                </div>

                {/* Content card */}
                <div className={cn('ml-16 sm:ml-0 sm:w-[calc(50%-2rem)]', index % 2 === 0 ? 'sm:pr-8' : 'sm:pl-8')}>
                  <Card className="hover:shadow-md transition-shadow bg-card/80 backdrop-blur-sm">
                    <CardContent className="pt-6">
                      <h3 className="font-semibold text-foreground mb-2">{step.title}</h3>
                      <p className="text-sm text-muted-foreground">{step.description}</p>
                    </CardContent>
                  </Card>
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden sm:block sm:w-[calc(50%-2rem)]" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function FAQPreview() {
  const faqs = [
    {
      question: 'Why trust a student-led initiative?',
      answer: 'Our team combines academic training in engineering, finance, and sustainability with mentorship from industry professionals. We bring fresh perspectives, rigorous methodology, and no vendor biases — our only goal is helping institutions make informed decisions.',
    },
    {
      question: 'Do you install solar panels?',
      answer: 'No. HelioBridge is purely an advisory and analysis service. We help you understand your options and evaluate proposals, but we do not sell, install, or maintain solar equipment. This independence allows us to provide truly unbiased guidance.',
    },
    {
      question: 'Are your recommendations unbiased?',
      answer: 'Absolutely. We have no financial relationships with solar vendors or installers. We do not receive commissions or referral fees. Our only commitment is to provide accurate, objective analysis that serves your institution\'s best interests.',
    },
  ]

  return (
    <section className="relative py-20 sm:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-muted/20 to-background" />
      
      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-4"
            >
              Frequently Asked Questions
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-muted-foreground"
            >
              Quick answers to common questions about HelioBridge.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>

          <div className="text-center mt-8">
            <Button asChild variant="outline">
              <Link href="/faq">
                View All FAQs
                <ChevronRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

function ContactCTA() {
  return (
    <section className="relative py-20 sm:py-28 overflow-hidden">
      {/* Premium gradient background */}
      <div className="absolute inset-0 bg-primary" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-black/10 via-transparent to-transparent" />
      
      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-bold tracking-tight text-primary-foreground mb-4"
          >
            Ready to Explore Solar?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-primary-foreground/90 mb-8"
          >
            Let us help you understand your options. Request a free initial consultation 
            to discuss your institution&apos;s energy goals.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button asChild size="lg" variant="secondary" className="text-base shadow-lg">
              <Link href="/book">
                Request Assessment
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="text-base border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
            >
              <Link href="/sample-report">View Sample Report</Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
