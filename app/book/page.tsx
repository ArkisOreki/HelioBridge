'use client'

import * as React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import {
  ArrowLeft,
  ArrowRight,
  Building,
  Calendar,
  CheckCircle2,
  Clock,
  Mail,
  MessageSquare,
  Phone,
  User,
  Zap,
} from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'

type FormStep = 'info' | 'details' | 'schedule' | 'confirm'

interface FormData {
  fullName: string
  email: string
  phone: string
  institutionName: string
  institutionType: string
  monthlyUsage: string
  consultationType: string
  preferredDate: string
  preferredTime: string
  message: string
}

export default function BookPage() {
  const [currentStep, setCurrentStep] = React.useState<FormStep>('info')
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [isSubmitted, setIsSubmitted] = React.useState(false)
  const [formData, setFormData] = React.useState<FormData>({
    fullName: '',
    email: '',
    phone: '',
    institutionName: '',
    institutionType: '',
    monthlyUsage: '',
    consultationType: 'initial',
    preferredDate: '',
    preferredTime: '',
    message: '',
  })

  const updateFormData = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const steps: FormStep[] = ['info', 'details', 'schedule', 'confirm']
  const currentStepIndex = steps.indexOf(currentStep)

  const goToNextStep = () => {
    const nextIndex = currentStepIndex + 1
    if (nextIndex < steps.length) {
      setCurrentStep(steps[nextIndex])
    }
  }

  const goToPrevStep = () => {
    const prevIndex = currentStepIndex - 1
    if (prevIndex >= 0) {
      setCurrentStep(steps[prevIndex])
    }
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <SuccessMessage />
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="py-12 sm:py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mx-auto">
              {/* Header */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-8"
              >
                <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-4">
                  Request an Assessment
                </h1>
                <p className="text-muted-foreground">
                  Tell us about your institution and we&apos;ll schedule a free consultation 
                  to discuss your solar exploration goals.
                </p>
              </motion.div>

              {/* Progress Steps */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="mb-8"
              >
                <div className="flex items-center justify-between">
                  {[
                    { key: 'info', label: 'Contact Info' },
                    { key: 'details', label: 'Institution' },
                    { key: 'schedule', label: 'Schedule' },
                    { key: 'confirm', label: 'Confirm' },
                  ].map((step, index) => (
                    <React.Fragment key={step.key}>
                      <div className="flex flex-col items-center">
                        <div
                          className={`h-10 w-10 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                            index < currentStepIndex
                              ? 'bg-primary text-primary-foreground'
                              : index === currentStepIndex
                              ? 'bg-primary text-primary-foreground'
                              : 'bg-muted text-muted-foreground'
                          }`}
                        >
                          {index < currentStepIndex ? (
                            <CheckCircle2 className="h-5 w-5" />
                          ) : (
                            index + 1
                          )}
                        </div>
                        <span className="text-xs mt-2 text-muted-foreground hidden sm:block">
                          {step.label}
                        </span>
                      </div>
                      {index < 3 && (
                        <div
                          className={`flex-1 h-0.5 mx-2 transition-colors ${
                            index < currentStepIndex ? 'bg-primary' : 'bg-muted'
                          }`}
                        />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </motion.div>

              {/* Form Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Card>
                  <AnimatePresence mode="wait">
                    {currentStep === 'info' && (
                      <ContactInfoStep
                        key="info"
                        formData={formData}
                        updateFormData={updateFormData}
                        onNext={goToNextStep}
                      />
                    )}
                    {currentStep === 'details' && (
                      <InstitutionDetailsStep
                        key="details"
                        formData={formData}
                        updateFormData={updateFormData}
                        onNext={goToNextStep}
                        onBack={goToPrevStep}
                      />
                    )}
                    {currentStep === 'schedule' && (
                      <ScheduleStep
                        key="schedule"
                        formData={formData}
                        updateFormData={updateFormData}
                        onNext={goToNextStep}
                        onBack={goToPrevStep}
                      />
                    )}
                    {currentStep === 'confirm' && (
                      <ConfirmStep
                        key="confirm"
                        formData={formData}
                        onSubmit={handleSubmit}
                        onBack={goToPrevStep}
                        isSubmitting={isSubmitting}
                      />
                    )}
                  </AnimatePresence>
                </Card>
              </motion.div>

              {/* Response Time Note */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="mt-6 flex items-center justify-center gap-2 text-sm text-muted-foreground"
              >
                <Clock className="h-4 w-4" />
                <span>We typically respond within 1-2 business days</span>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

interface StepProps {
  formData: FormData
  updateFormData: (field: keyof FormData, value: string) => void
  onNext: () => void
  onBack?: () => void
}

function ContactInfoStep({ formData, updateFormData, onNext }: StepProps) {
  const isValid = formData.fullName && formData.email && formData.phone

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.2 }}
    >
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <User className="h-5 w-5 text-primary" />
          Contact Information
        </CardTitle>
        <CardDescription>
          How can we reach you to discuss your assessment?
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="fullName">Full Name *</Label>
          <Input
            id="fullName"
            placeholder="John Smith"
            value={formData.fullName}
            onChange={(e) => updateFormData('fullName', e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email Address *</Label>
          <Input
            id="email"
            type="email"
            placeholder="john@school.edu"
            value={formData.email}
            onChange={(e) => updateFormData('email', e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Phone Number *</Label>
          <Input
            id="phone"
            type="tel"
            placeholder="(555) 123-4567"
            value={formData.phone}
            onChange={(e) => updateFormData('phone', e.target.value)}
          />
        </div>

        <div className="pt-4">
          <Button onClick={onNext} disabled={!isValid} className="w-full">
            Continue
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </motion.div>
  )
}

function InstitutionDetailsStep({ formData, updateFormData, onNext, onBack }: StepProps) {
  const isValid = formData.institutionName && formData.institutionType

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.2 }}
    >
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Building className="h-5 w-5 text-primary" />
          Institution Details
        </CardTitle>
        <CardDescription>
          Tell us about your school or organization.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="institutionName">Institution Name *</Label>
          <Input
            id="institutionName"
            placeholder="Lincoln Elementary School"
            value={formData.institutionName}
            onChange={(e) => updateFormData('institutionName', e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="institutionType">Institution Type *</Label>
          <Select
            value={formData.institutionType}
            onValueChange={(value) => updateFormData('institutionType', value)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select institution type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="k12-public">K-12 Public School</SelectItem>
              <SelectItem value="k12-private">K-12 Private School</SelectItem>
              <SelectItem value="college">College/University</SelectItem>
              <SelectItem value="district">School District</SelectItem>
              <SelectItem value="nonprofit">Nonprofit Organization</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="monthlyUsage">Approximate Monthly Electricity Usage</Label>
          <Select
            value={formData.monthlyUsage}
            onValueChange={(value) => updateFormData('monthlyUsage', value)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select usage range (optional)" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="under-5000">Under 5,000 kWh</SelectItem>
              <SelectItem value="5000-15000">5,000 - 15,000 kWh</SelectItem>
              <SelectItem value="15000-30000">15,000 - 30,000 kWh</SelectItem>
              <SelectItem value="30000-50000">30,000 - 50,000 kWh</SelectItem>
              <SelectItem value="over-50000">Over 50,000 kWh</SelectItem>
              <SelectItem value="unknown">Not sure</SelectItem>
            </SelectContent>
          </Select>
          <p className="text-xs text-muted-foreground">
            You can find this on your utility bill. It&apos;s okay if you&apos;re not sure.
          </p>
        </div>

        <div className="flex gap-3 pt-4">
          <Button variant="outline" onClick={onBack} className="flex-1">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
          <Button onClick={onNext} disabled={!isValid} className="flex-1">
            Continue
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </motion.div>
  )
}

function ScheduleStep({ formData, updateFormData, onNext, onBack }: StepProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.2 }}
    >
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="h-5 w-5 text-primary" />
          Schedule Consultation
        </CardTitle>
        <CardDescription>
          Select your preferred consultation type and timing.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-3">
          <Label>Consultation Type</Label>
          <RadioGroup
            value={formData.consultationType}
            onValueChange={(value) => updateFormData('consultationType', value)}
            className="space-y-3"
          >
            <div className="flex items-start space-x-3 p-4 border rounded-lg hover:bg-muted/50 transition-colors cursor-pointer">
              <RadioGroupItem value="initial" id="initial" className="mt-1" />
              <div className="flex-1">
                <Label htmlFor="initial" className="font-medium cursor-pointer">
                  Initial Consultation (Free)
                </Label>
                <p className="text-sm text-muted-foreground">
                  30-minute introductory call to discuss your goals and determine if we&apos;re a good fit.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3 p-4 border rounded-lg hover:bg-muted/50 transition-colors cursor-pointer">
              <RadioGroupItem value="detailed" id="detailed" className="mt-1" />
              <div className="flex-1">
                <Label htmlFor="detailed" className="font-medium cursor-pointer">
                  Detailed Discussion
                </Label>
                <p className="text-sm text-muted-foreground">
                  45-minute call to dive deeper into your specific situation and requirements.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3 p-4 border rounded-lg hover:bg-muted/50 transition-colors cursor-pointer">
              <RadioGroupItem value="site" id="site" className="mt-1" />
              <div className="flex-1">
                <Label htmlFor="site" className="font-medium cursor-pointer">
                  Site Visit Request
                </Label>
                <p className="text-sm text-muted-foreground">
                  Schedule a preliminary discussion about an on-site assessment.
                </p>
              </div>
            </div>
          </RadioGroup>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="preferredDate">Preferred Date (optional)</Label>
            <Input
              id="preferredDate"
              type="date"
              value={formData.preferredDate}
              onChange={(e) => updateFormData('preferredDate', e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="preferredTime">Preferred Time (optional)</Label>
            <Select
              value={formData.preferredTime}
              onValueChange={(value) => updateFormData('preferredTime', value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select time" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="morning">Morning (9am - 12pm)</SelectItem>
                <SelectItem value="afternoon">Afternoon (12pm - 3pm)</SelectItem>
                <SelectItem value="late-afternoon">Late Afternoon (3pm - 5pm)</SelectItem>
                <SelectItem value="flexible">Flexible</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="message">Additional Information (optional)</Label>
          <Textarea
            id="message"
            placeholder="Tell us about your goals, questions, or any specific concerns..."
            value={formData.message}
            onChange={(e) => updateFormData('message', e.target.value)}
            rows={4}
          />
        </div>

        <div className="flex gap-3 pt-2">
          <Button variant="outline" onClick={onBack} className="flex-1">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
          <Button onClick={onNext} className="flex-1">
            Review
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </motion.div>
  )
}

interface ConfirmStepProps {
  formData: FormData
  onSubmit: () => void
  onBack: () => void
  isSubmitting: boolean
}

function ConfirmStep({ formData, onSubmit, onBack, isSubmitting }: ConfirmStepProps) {
  const consultationLabels: Record<string, string> = {
    initial: 'Initial Consultation (Free)',
    detailed: 'Detailed Discussion',
    site: 'Site Visit Request',
  }

  const institutionTypeLabels: Record<string, string> = {
    'k12-public': 'K-12 Public School',
    'k12-private': 'K-12 Private School',
    'college': 'College/University',
    'district': 'School District',
    'nonprofit': 'Nonprofit Organization',
    'other': 'Other',
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.2 }}
    >
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CheckCircle2 className="h-5 w-5 text-primary" />
          Confirm Your Request
        </CardTitle>
        <CardDescription>
          Please review your information before submitting.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="p-4 bg-muted/50 rounded-lg space-y-3">
            <h4 className="font-medium flex items-center gap-2">
              <User className="h-4 w-4 text-muted-foreground" />
              Contact Information
            </h4>
            <div className="grid sm:grid-cols-2 gap-2 text-sm">
              <div>
                <span className="text-muted-foreground">Name:</span>{' '}
                <span className="font-medium">{formData.fullName}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Email:</span>{' '}
                <span className="font-medium">{formData.email}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Phone:</span>{' '}
                <span className="font-medium">{formData.phone}</span>
              </div>
            </div>
          </div>

          <div className="p-4 bg-muted/50 rounded-lg space-y-3">
            <h4 className="font-medium flex items-center gap-2">
              <Building className="h-4 w-4 text-muted-foreground" />
              Institution
            </h4>
            <div className="grid sm:grid-cols-2 gap-2 text-sm">
              <div>
                <span className="text-muted-foreground">Name:</span>{' '}
                <span className="font-medium">{formData.institutionName}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Type:</span>{' '}
                <span className="font-medium">
                  {institutionTypeLabels[formData.institutionType] || formData.institutionType}
                </span>
              </div>
              {formData.monthlyUsage && (
                <div>
                  <span className="text-muted-foreground">Monthly Usage:</span>{' '}
                  <span className="font-medium">{formData.monthlyUsage}</span>
                </div>
              )}
            </div>
          </div>

          <div className="p-4 bg-muted/50 rounded-lg space-y-3">
            <h4 className="font-medium flex items-center gap-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              Consultation
            </h4>
            <div className="text-sm">
              <div>
                <span className="text-muted-foreground">Type:</span>{' '}
                <span className="font-medium">{consultationLabels[formData.consultationType]}</span>
              </div>
              {formData.preferredDate && (
                <div>
                  <span className="text-muted-foreground">Preferred Date:</span>{' '}
                  <span className="font-medium">{formData.preferredDate}</span>
                </div>
              )}
              {formData.preferredTime && (
                <div>
                  <span className="text-muted-foreground">Preferred Time:</span>{' '}
                  <span className="font-medium">{formData.preferredTime}</span>
                </div>
              )}
            </div>
          </div>

          {formData.message && (
            <div className="p-4 bg-muted/50 rounded-lg space-y-3">
              <h4 className="font-medium flex items-center gap-2">
                <MessageSquare className="h-4 w-4 text-muted-foreground" />
                Additional Notes
              </h4>
              <p className="text-sm text-muted-foreground">{formData.message}</p>
            </div>
          )}
        </div>

        <div className="flex gap-3 pt-2">
          <Button variant="outline" onClick={onBack} disabled={isSubmitting} className="flex-1">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
          <Button onClick={onSubmit} disabled={isSubmitting} className="flex-1">
            {isSubmitting ? (
              'Submitting...'
            ) : (
              <>
                Submit Request
                <ArrowRight className="ml-2 h-4 w-4" />
              </>
            )}
          </Button>
        </div>
      </CardContent>
    </motion.div>
  )
}

function SuccessMessage() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="max-w-md mx-auto text-center"
        >
          <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="h-10 w-10 text-primary" />
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-4">
            Request Submitted
          </h1>
          <p className="text-muted-foreground mb-8">
            Thank you for your interest in HelioBridge. We&apos;ve received your consultation 
            request and will be in touch within 1-2 business days to confirm your appointment.
          </p>
          <div className="space-y-4">
            <Card className="text-left">
              <CardContent className="pt-6">
                <h3 className="font-medium mb-3">What happens next?</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <Mail className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                    <span>You&apos;ll receive a confirmation email shortly</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Phone className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                    <span>Our team will reach out to finalize scheduling</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Zap className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                    <span>We&apos;ll prepare for your consultation based on your info</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
            <Button asChild variant="outline" className="w-full">
              <Link href="/">Return to Homepage</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
