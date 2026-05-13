'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  Heart,
  Lightbulb,
  School,
  Shield,
  Target,
  Users,
} from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'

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

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <MissionSection />
        <ValuesSection />
        <TeamSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}

function HeroSection() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      {/* Background with solar imagery */}
      <div className="absolute inset-0">
        <Image
          src="/images/solar-school-bg.jpg"
          alt=""
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/90 to-background" />
      </div>
      
      {/* Animated accents */}
      <motion.div
        animate={{ opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl"
      />
      
      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-6"
          >
            About HelioBridge
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg sm:text-xl text-muted-foreground leading-relaxed"
          >
            We&apos;re a student-led initiative helping schools and institutions navigate 
            the complex world of solar energy with clarity, transparency, and care.
          </motion.p>
        </div>
      </div>
    </section>
  )
}

function MissionSection() {
  return (
    <section className="relative py-20 sm:py-28 overflow-hidden">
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
              Our Mission
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              HelioBridge exists to bridge the gap between schools considering solar energy 
              and the complex, often confusing marketplace they encounter. We believe every 
              institution deserves access to clear, unbiased information before making 
              significant energy investment decisions.
            </p>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Unlike solar installers or equipment vendors, we have no products to sell. 
              Our only interest is in helping institutions understand their options, evaluate 
              proposals objectively, and move forward with confidence — whether that means 
              adopting solar or deciding it&apos;s not the right fit.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We translate complex technical and financial information into straightforward 
              guidance that any stakeholder can understand and act upon.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="p-8 bg-primary text-primary-foreground">
              <div className="flex items-center gap-3 mb-6">
                <Target className="h-8 w-8" />
                <h3 className="text-xl font-semibold">Our Goal</h3>
              </div>
              <p className="text-lg leading-relaxed opacity-90">
                &quot;To help institutions understand solar clearly before making important 
                investment decisions — providing the clarity, structure, and unbiased 
                guidance that enables confident choices.&quot;
              </p>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function ValuesSection() {
  const values = [
    {
      icon: Shield,
      title: 'Independence',
      description: 'We have no vendor affiliations, commission structures, or equipment to sell. Our only commitment is to your institution\'s best interests.',
    },
    {
      icon: Lightbulb,
      title: 'Clarity',
      description: 'We transform complex technical and financial data into clear, actionable insights that any stakeholder can understand.',
    },
    {
      icon: Heart,
      title: 'Care',
      description: 'We approach every project with genuine concern for the institution\'s needs, timelines, and decision-making processes.',
    },
    {
      icon: BookOpen,
      title: 'Education',
      description: 'We believe informed decisions are better decisions. We educate and empower rather than pressure or persuade.',
    },
    {
      icon: Users,
      title: 'Accessibility',
      description: 'Quality solar guidance shouldn\'t require enterprise budgets. We work to make expert analysis accessible to all institutions.',
    },
    {
      icon: School,
      title: 'Focus',
      description: 'We specialize in educational institutions, understanding their unique needs, budget cycles, and stakeholder dynamics.',
    },
  ]

  return (
    <section className="relative py-20 sm:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-muted/20" />
      
      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-4"
          >
            Our Values
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground"
          >
            The principles that guide everything we do.
          </motion.p>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {values.map((value) => (
            <motion.div key={value.title} variants={fadeInUp}>
              <Card className="h-full hover:shadow-md transition-all hover:border-primary/20 bg-card/80 backdrop-blur-sm">
                <CardContent className="pt-6">
                  <div className="h-12 w-12 rounded-lg bg-accent flex items-center justify-center mb-4">
                    <value.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2 text-lg">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {value.description}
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

function TeamSection() {
  return (
    <section className="relative py-20 sm:py-28 overflow-hidden">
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
            Our Team
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground"
          >
            A dedicated group of students combining academic rigor with practical impact.
          </motion.p>
        </div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 gap-6 mb-8"
          >
            <Card className="p-6 bg-card/80 backdrop-blur-sm">
              <div className="flex items-start gap-4">
                <div className="h-14 w-14 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
                  <GraduationCap className="h-7 w-7 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground text-lg mb-2">Student-Led Initiative</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Our team consists of undergraduate and graduate students with backgrounds 
                    in engineering, finance, sustainability, and energy policy.
                  </p>
                </div>
              </div>
            </Card>
            
            <Card className="p-6 bg-card/80 backdrop-blur-sm">
              <div className="flex items-start gap-4">
                <div className="h-14 w-14 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
                  <Users className="h-7 w-7 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground text-lg mb-2">Mentored & Supported</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Our work is supported by faculty advisors and industry mentors who 
                    provide guidance, quality oversight, and professional review.
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Card className="inline-block p-8 max-w-2xl bg-card/80 backdrop-blur-sm border-primary/20">
              <p className="text-muted-foreground leading-relaxed mb-4">
                As an early-stage initiative, we&apos;re building our track record one thoughtful 
                assessment at a time. We believe in earning trust through transparency, 
                quality work, and genuine care for the institutions we serve.
              </p>
              <p className="text-sm text-muted-foreground/80">
                Want to learn more about our team or methodology? We&apos;re happy to discuss 
                our approach during an initial consultation.
              </p>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function CTASection() {
  return (
    <section className="relative py-20 sm:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-muted/30 via-background to-primary/5" />
      
      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-4"
          >
            Ready to Learn More?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground mb-8"
          >
            See how we can help your institution understand solar energy options.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button asChild size="lg" className="shadow-lg">
              <Link href="/book">
                Request Assessment
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/sample-report">View Sample Report</Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
