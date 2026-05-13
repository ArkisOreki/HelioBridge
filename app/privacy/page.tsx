'use client'

import { motion } from 'framer-motion'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="py-16 sm:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-6">
                  Privacy Policy
                </h1>
                <p className="text-muted-foreground mb-8">
                  Last updated: May 2026
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="prose prose-neutral dark:prose-invert max-w-none"
              >
                <div className="space-y-8">
                  <section>
                    <h2 className="text-xl font-semibold text-foreground mb-4">
                      Our Commitment to Your Privacy
                    </h2>
                    <p className="text-muted-foreground leading-relaxed">
                      HelioBridge is a student-led initiative dedicated to helping educational 
                      institutions understand solar energy options. We take your privacy seriously 
                      and are committed to protecting any information you share with us.
                    </p>
                  </section>

                  <section>
                    <h2 className="text-xl font-semibold text-foreground mb-4">
                      Information We Collect
                    </h2>
                    <p className="text-muted-foreground leading-relaxed mb-4">
                      When you request an assessment or contact us, we may collect:
                    </p>
                    <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                      <li>Contact information (name, email, phone number)</li>
                      <li>Institution details (name, type, location)</li>
                      <li>Energy usage information you provide</li>
                      <li>Communications and correspondence with our team</li>
                    </ul>
                  </section>

                  <section>
                    <h2 className="text-xl font-semibold text-foreground mb-4">
                      How We Use Your Information
                    </h2>
                    <p className="text-muted-foreground leading-relaxed mb-4">
                      We use the information you provide solely to:
                    </p>
                    <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                      <li>Conduct feasibility assessments for your institution</li>
                      <li>Communicate with you about your project</li>
                      <li>Deliver reports and project materials</li>
                      <li>Improve our services and processes</li>
                    </ul>
                  </section>

                  <section>
                    <h2 className="text-xl font-semibold text-foreground mb-4">
                      Information We Do Not Collect or Share
                    </h2>
                    <p className="text-muted-foreground leading-relaxed mb-4">
                      We want to be clear about what we don&apos;t do:
                    </p>
                    <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                      <li>We do not sell your information to third parties</li>
                      <li>We do not share your contact details with solar vendors</li>
                      <li>We do not use your data for marketing purposes without consent</li>
                      <li>We do not track you across other websites</li>
                    </ul>
                  </section>

                  <section>
                    <h2 className="text-xl font-semibold text-foreground mb-4">
                      Data Security
                    </h2>
                    <p className="text-muted-foreground leading-relaxed">
                      We implement reasonable security measures to protect your information. 
                      Project documents are shared via secure, unique access links rather than 
                      passwords that could be compromised. We regularly review our security 
                      practices to ensure your data remains protected.
                    </p>
                  </section>

                  <section>
                    <h2 className="text-xl font-semibold text-foreground mb-4">
                      Your Rights
                    </h2>
                    <p className="text-muted-foreground leading-relaxed mb-4">
                      You have the right to:
                    </p>
                    <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                      <li>Request access to the information we hold about you</li>
                      <li>Request correction of inaccurate information</li>
                      <li>Request deletion of your information</li>
                      <li>Withdraw from our services at any time</li>
                    </ul>
                  </section>

                  <section>
                    <h2 className="text-xl font-semibold text-foreground mb-4">
                      Contact Us
                    </h2>
                    <p className="text-muted-foreground leading-relaxed">
                      If you have questions about this privacy policy or how we handle your 
                      information, please contact us at{' '}
                      <a 
                        href="mailto:contact@heliobridgetech.com" 
                        className="text-primary hover:underline"
                      >
                        contact@heliobridgetech.com
                      </a>
                      .
                    </p>
                  </section>

                  <section>
                    <h2 className="text-xl font-semibold text-foreground mb-4">
                      Changes to This Policy
                    </h2>
                    <p className="text-muted-foreground leading-relaxed">
                      We may update this privacy policy from time to time. Any changes will be 
                      posted on this page with an updated revision date. We encourage you to 
                      review this policy periodically.
                    </p>
                  </section>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
