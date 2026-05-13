'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, HelpCircle, MessageCircle } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'

const faqCategories = [
  {
    category: 'About HelioBridge',
    faqs: [
      {
        question: 'Why trust a student-led initiative?',
        answer: 'Our team combines academic training in engineering, finance, and sustainability with mentorship from industry professionals and faculty advisors. We bring fresh perspectives, rigorous methodology, and no vendor biases. All our work undergoes quality review to ensure accuracy and professionalism. Our only goal is helping institutions make informed decisions — we have nothing to sell.',
      },
      {
        question: 'Do you install solar panels?',
        answer: 'No, HelioBridge is purely an advisory and analysis service. We help you understand your options and evaluate proposals, but we do not sell, install, or maintain solar equipment. This independence is actually our strength — it allows us to provide truly unbiased guidance focused solely on your institution\'s best interests.',
      },
      {
        question: 'Are your recommendations unbiased?',
        answer: 'Absolutely. We have no financial relationships with solar vendors, installers, or equipment manufacturers. We do not receive commissions, referral fees, or any form of compensation from third parties. Our only source of funding comes from our assessment services, ensuring our recommendations are always in your best interest.',
      },
      {
        question: 'How do you make money?',
        answer: 'HelioBridge operates as a student initiative with support from our university. We charge modest fees for our assessment and report services to cover operational costs and enable sustainability. Our fees are transparent and agreed upon upfront — there are no hidden costs, commissions, or upsells. Many of our initial consultations are provided at no charge.',
      },
    ],
  },
  {
    category: 'Our Services',
    faqs: [
      {
        question: 'What does a feasibility assessment include?',
        answer: 'Our feasibility assessment includes a comprehensive analysis of your facility, including site evaluation, shading analysis, roof condition review, energy consumption patterns, local regulations and incentives, and preliminary system sizing. We compile everything into a clear, easy-to-understand report with actionable recommendations.',
      },
      {
        question: 'How accurate are your reports?',
        answer: 'Our reports are based on industry-standard methodologies, real data from your utility bills and site conditions, and current market information. While all solar projections involve some uncertainty, we use conservative assumptions and clearly document our methodology. Our faculty advisors review all reports for accuracy before delivery.',
      },
      {
        question: 'How long does an assessment take?',
        answer: 'A typical assessment takes 2-4 weeks from initial consultation to final report delivery. The timeline depends on factors like site complexity, data availability, and your institution\'s responsiveness. We work to accommodate your schedule and can expedite when needed.',
      },
      {
        question: 'Can you help us evaluate vendor proposals?',
        answer: 'Yes, vendor comparison is one of our core services. We can review proposals you\'ve received, help you understand the key differences between them, identify questions to ask vendors, and provide objective analysis of pricing, equipment quality, warranties, and terms. This helps ensure you\'re comparing apples to apples.',
      },
    ],
  },
  {
    category: 'Working With Us',
    faqs: [
      {
        question: 'What happens after the assessment?',
        answer: 'After delivering your report, we remain available to answer questions, clarify findings, and provide ongoing guidance as you make decisions. If you choose to move forward with solar, we can help you navigate the vendor selection process, understand contracts, and prepare for installation — though we never push you toward any particular outcome.',
      },
      {
        question: 'What types of institutions do you work with?',
        answer: 'We primarily work with K-12 schools, colleges, universities, and other educational institutions. However, we also assist nonprofits, community organizations, and small municipalities with similar needs. Our expertise is in institutional solar — facilities with significant energy use and complex decision-making processes.',
      },
      {
        question: 'Do you work with institutions outside your local area?',
        answer: 'Yes, we can work with institutions across the country. While on-site visits provide the most comprehensive assessment, we can conduct thorough remote evaluations using satellite imagery, utility data, and video calls. We clearly communicate what can be accomplished remotely versus what benefits from in-person evaluation.',
      },
      {
        question: 'How do I get started?',
        answer: 'Simply request an assessment through our website or email us directly. We\'ll schedule an initial consultation (usually 30-45 minutes) to learn about your institution, understand your goals, and discuss whether our services are a good fit. This initial conversation is always free and without obligation.',
      },
    ],
  },
]

export default function FAQPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <FAQSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}

function HeroSection() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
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
            <HelpCircle className="h-4 w-4" />
            Frequently Asked Questions
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-6"
          >
            Questions & Answers
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg sm:text-xl text-muted-foreground leading-relaxed"
          >
            Find answers to common questions about HelioBridge, our services, 
            and how we help institutions navigate solar adoption.
          </motion.p>
        </div>
      </div>
    </section>
  )
}

function FAQSection() {
  return (
    <section className="py-16 sm:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {faqCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: categoryIndex * 0.1 }}
              className="mb-12 last:mb-0"
            >
              <h2 className="text-2xl font-bold text-foreground mb-6">
                {category.category}
              </h2>
              <Accordion type="single" collapsible className="w-full">
                {category.faqs.map((faq, faqIndex) => (
                  <AccordionItem key={faqIndex} value={`${categoryIndex}-${faqIndex}`}>
                    <AccordionTrigger className="text-left hover:no-underline text-base">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground leading-relaxed text-base">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ContactSection() {
  return (
    <section className="py-16 sm:py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <Card className="p-8 text-center">
            <CardContent className="p-0">
              <div className="h-14 w-14 rounded-full bg-accent flex items-center justify-center mx-auto mb-6">
                <MessageCircle className="h-7 w-7 text-primary" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-4">
                Still Have Questions?
              </h2>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                We&apos;re happy to answer any questions you have about our services, 
                solar energy, or your institution&apos;s specific situation. Reach out 
                and we&apos;ll get back to you promptly.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg">
                  <Link href="/book">
                    Request Consultation
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a href="mailto:contact@heliobridgetech.com">
                    Email Us
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
