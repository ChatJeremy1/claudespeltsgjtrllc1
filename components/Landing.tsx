'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone } from 'lucide-react'

const BRAND = {
  name: 'Grand Junction Truck Repair',
  phone: process.env.NEXT_PUBLIC_PRIMARY_PHONE || '9705892320',
  email: process.env.NEXT_PUBLIC_PRIMARY_EMAIL || 'jeremiahspelts@gjtrllc.com',
  yellow: '#FCD014',
  black: '#0B0B0B'
}

export default function Landing() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitError(null)

    try {
      const formData = new FormData(e.currentTarget)
      const response = await fetch('/api/request', {
        method: 'POST',
        body: formData,
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to submit request')
      }

      // Redirect to DocuSign or success page
      if (data.redirectUrl) {
        window.location.href = data.redirectUrl
      } else {
        alert('Request submitted successfully! We will contact you shortly.')
        e.currentTarget.reset()
      }
    } catch (error) {
      console.error('Submission error:', error)
      setSubmitError(error instanceof Error ? error.message : 'Failed to submit request. Please try calling us directly.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 w-full bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <div className="font-semibold">{BRAND.name}</div>
          <a 
            href={`tel:${BRAND.phone}`} 
            className="inline-flex items-center gap-2 rounded-lg px-4 py-2 transition-opacity hover:opacity-90" 
            style={{backgroundColor: BRAND.yellow, color: BRAND.black}}
          >
            <Phone className="h-4 w-4" /> Call Now
          </a>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-20 md:grid-cols-2">
          <div className="space-y-6">
            <span 
              className="inline-block rounded-full px-3 py-1 text-sm font-medium" 
              style={{backgroundColor: '#FCD01433', color: BRAND.black}}
            >
              24/7 SERVICE
            </span>
            <motion.h1 
              initial={{opacity:0,y:8}} 
              whileInView={{opacity:1,y:0}} 
              viewport={{once:true}} 
              transition={{duration:0.5}} 
              className="text-4xl font-bold md:text-5xl"
            >
              24/7 Commercial Truck & Trailer Roadside Repair — Grand Junction, CO
            </motion.h1>
            <p className="text-lg text-neutral-600">
              Fast, professional roadside service from a certified diesel mechanic. Tires, air/brakes, jump starts, 
              fuel delivery, diagnostics, mobile welding & more—wherever you're stuck.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a 
                href={`tel:${BRAND.phone}`} 
                className="inline-flex items-center justify-center rounded-lg px-5 py-3 text-base font-medium transition-opacity hover:opacity-90" 
                style={{backgroundColor: BRAND.yellow, color: BRAND.black}}
              >
                <Phone className="mr-2 h-4 w-4"/> Call {BRAND.phone}
              </a>
              <a 
                href="#request" 
                className="inline-flex items-center justify-center rounded-lg border border-neutral-300 px-5 py-3 text-base font-medium transition-colors hover:bg-neutral-50"
              >
                Request Roadside Service
              </a>
            </div>
          </div>
          <div className="aspect-video w-full rounded-2xl border bg-neutral-100 flex items-center justify-center text-neutral-400">
            <span className="text-sm">Hero Image Placeholder</span>
          </div>
        </section>

        {/* Request Form Section */}
        <section id="request" className="bg-neutral-50 py-16">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 md:grid-cols-2">
            <div>
              <h2 className="text-2xl font-bold md:text-3xl">Request Roadside Service</h2>
              <p className="mt-2 text-neutral-600">
                Submit this form to dispatch. You'll review disclosures & sign via DocuSign immediately after.
              </p>
              
              <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <input 
                    className="rounded-md border border-neutral-300 p-3 focus:border-neutral-400 focus:outline-none" 
                    name="name" 
                    placeholder="Full name" 
                    required 
                    disabled={isSubmitting}
                  />
                  <input 
                    className="rounded-md border border-neutral-300 p-3 focus:border-neutral-400 focus:outline-none" 
                    name="phone" 
                    type="tel"
                    placeholder="Phone" 
                    required 
                    disabled={isSubmitting}
                  />
                </div>
                <input 
                  className="w-full rounded-md border border-neutral-300 p-3 focus:border-neutral-400 focus:outline-none" 
                  name="email" 
                  type="email"
                  placeholder="Email" 
                  disabled={isSubmitting}
                />
                <input 
                  className="w-full rounded-md border border-neutral-300 p-3 focus:border-neutral-400 focus:outline-none" 
                  name="vehicle" 
                  placeholder="Truck / Trailer info" 
                  disabled={isSubmitting}
                />
                <input 
                  className="w-full rounded-md border border-neutral-300 p-3 focus:border-neutral-400 focus:outline-none" 
                  name="location" 
                  placeholder="Location (GPS/address)" 
                  disabled={isSubmitting}
                />
                <textarea 
                  className="w-full rounded-md border border-neutral-300 p-3 focus:border-neutral-400 focus:outline-none" 
                  name="issue" 
                  rows={5} 
                  placeholder="Describe the issue" 
                  disabled={isSubmitting}
                />
                
                {submitError && (
                  <div className="rounded-md bg-red-50 border border-red-200 p-3 text-sm text-red-700">
                    {submitError}
                  </div>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <span className="text-sm text-neutral-600">
                    By submitting, you agree to our terms and disclosures.
                  </span>
                  <button 
                    className="rounded-md px-5 py-3 font-medium transition-opacity hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed" 
                    style={{backgroundColor: BRAND.yellow, color: BRAND.black}} 
                    type="submit"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit & Continue'}
                  </button>
                </div>
              </form>
              
              <p className="mt-3 text-sm text-neutral-600">
                Prefer phone? <a className="underline hover:text-neutral-900" href={`tel:${BRAND.phone}`}>Call now</a>.
              </p>
            </div>
            
            {/* Dispatch Info */}
            <div className="rounded-lg border border-neutral-200 bg-white p-6 text-sm space-y-2">
              <div className="font-semibold text-base mb-3">Dispatch Details</div>
              <div>
                <span className="text-neutral-600">Phone:</span>{' '}
                <a className="underline hover:text-neutral-900" href={`tel:${BRAND.phone}`}>
                  {BRAND.phone}
                </a>
              </div>
              <div>
                <span className="text-neutral-600">Email:</span>{' '}
                <a className="underline hover:text-neutral-900" href={`mailto:${BRAND.email}`}>
                  {BRAND.email}
                </a>
              </div>
              <div>
                <span className="text-neutral-600">Service Area:</span> Grand Junction, Mesa County & neighboring counties (~75 miles)
              </div>
              <div>
                <span className="text-neutral-600">Hours:</span> 24/7
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Mobile sticky call bar */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t bg-white p-3 shadow md:hidden">
        <a 
          href={`tel:${BRAND.phone}`} 
          className="block w-full rounded-lg px-5 py-3 text-center font-medium transition-opacity hover:opacity-90" 
          style={{backgroundColor: BRAND.yellow, color: BRAND.black}}
        >
          Call Now
        </a>
      </div>
    </div>
  )
}
