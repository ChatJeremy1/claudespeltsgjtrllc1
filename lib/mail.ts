import { Resend } from 'resend'
import { getEnv } from './env'

export interface ServiceRequest {
  name: string
  phone: string
  email?: string
  vehicle?: string
  location?: string
  issue?: string
}

export async function sendRequestEmail(data: ServiceRequest): Promise<void> {
  const env = getEnv()
  
  if (!env.RESEND_API_KEY || !env.RESEND_FROM_EMAIL || !env.RESEND_TO_EMAIL) {
    console.log('Resend not configured, skipping email')
    return
  }

  try {
    const resend = new Resend(env.RESEND_API_KEY)
    
    await resend.emails.send({
      from: env.RESEND_FROM_EMAIL,
      to: env.RESEND_TO_EMAIL,
      subject: `GJTR roadside request from ${data.name || 'Unknown'}`,
      html: `
        <h2>New Roadside Service Request</h2>
        <p><strong>Name:</strong> ${data.name || 'N/A'}</p>
        <p><strong>Phone:</strong> ${data.phone || 'N/A'}</p>
        <p><strong>Email:</strong> ${data.email || 'N/A'}</p>
        <p><strong>Vehicle:</strong> ${data.vehicle || 'N/A'}</p>
        <p><strong>Location:</strong> ${data.location || 'N/A'}</p>
        <p><strong>Issue:</strong> ${data.issue || 'N/A'}</p>
      `,
      text: JSON.stringify(data, null, 2)
    })
    
    console.log('Email sent successfully')
  } catch (error) {
    console.error('Failed to send email:', error)
    // Don't throw - we don't want email failures to break the request
  }
}
