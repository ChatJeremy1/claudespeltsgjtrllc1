import { NextRequest, NextResponse } from 'next/server'
import { getEnv } from '@/lib/env'
import { sendRequestEmail, type ServiceRequest } from '@/lib/mail'
import twilio from 'twilio'

export async function POST(req: NextRequest) {
  try {
    const form = await req.formData()
    const payload = Object.fromEntries(form.entries()) as Record<string, string>

    const requestData: ServiceRequest = {
      name: payload.name || '',
      phone: payload.phone || '',
      email: payload.email,
      vehicle: payload.vehicle,
      location: payload.location,
      issue: payload.issue,
    }

    // Validate required fields
    if (!requestData.name || !requestData.phone) {
      return NextResponse.json(
        { error: 'Name and phone are required' },
        { status: 400 }
      )
    }

    // Send email notification
    await sendRequestEmail(requestData)

    // Send SMS notification
    const env = getEnv()
    if (env.TWILIO_ACCOUNT_SID && env.TWILIO_AUTH_TOKEN && env.TWILIO_FROM_NUMBER && env.TWILIO_TO_NUMBER) {
      try {
        const client = twilio(env.TWILIO_ACCOUNT_SID, env.TWILIO_AUTH_TOKEN)
        await client.messages.create({
          from: env.TWILIO_FROM_NUMBER,
          to: env.TWILIO_TO_NUMBER,
          body: `GJTR Request: ${requestData.name} ${requestData.phone} — ${requestData.location || 'Location not provided'} — ${requestData.issue || 'No details'}`
        })
        console.log('SMS sent successfully')
      } catch (smsError) {
        console.error('Failed to send SMS:', smsError)
        // Don't fail the request if SMS fails
      }
    } else {
      console.log('Twilio not configured, skipping SMS')
    }

    // Return success with optional redirect URL
    // In the future, this would include the DocuSign URL
    return NextResponse.json({
      success: true,
      message: 'Request submitted successfully',
      redirectUrl: '/api/docusign' // Placeholder for DocuSign integration
    })

  } catch (error) {
    console.error('Request submission error:', error)
    return NextResponse.json(
      { error: 'Failed to submit request. Please try again or call us directly.' },
      { status: 500 }
    )
  }
}
