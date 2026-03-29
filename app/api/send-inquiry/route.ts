import { NextRequest, NextResponse } from 'next/server'

interface InquiryForm {
  name: string
  email: string
  phone: string
  company: string
  service: string
  message: string
}

export async function POST(request: NextRequest) {
  try {
    const body: InquiryForm = await request.json()

    // Validate form data
    if (!body.name || !body.email || !body.phone || !body.company || !body.service || !body.message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Email content for Sangam Enterprise
    const emailContent = `
New Inquiry from Sangam Enterprise Website

Client Details:
Name: ${body.name}
Email: ${body.email}
Phone: ${body.phone}
Company: ${body.company}

Service Interested In: ${body.service}

Message:
${body.message}

---
This inquiry was submitted through the Sangam Enterprise website contact form.
    `.trim()

    // Email to Sangam Enterprise
    const toEmail = process.env.CONTACT_EMAIL || 'info@sangamenterprise.in'

    // If using Resend (recommended)
    if (process.env.RESEND_API_KEY) {
      try {
        const response = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          },
          body: JSON.stringify({
            from: 'noreply@sangamenterprise.in',
            to: toEmail,
            replyTo: body.email,
            subject: `New Inquiry: ${body.service} from ${body.company}`,
            text: emailContent,
            html: `
              <h2>New Inquiry Received</h2>
              <p><strong>Client:</strong> ${body.name} (${body.company})</p>
              <p><strong>Email:</strong> ${body.email}</p>
              <p><strong>Phone:</strong> ${body.phone}</p>
              <p><strong>Service:</strong> ${body.service}</p>
              <hr>
              <p><strong>Message:</strong></p>
              <p>${body.message.replace(/\n/g, '<br>')}</p>
            `,
          }),
        })

        if (!response.ok) {
          console.error('Resend API error:', await response.json())
          return NextResponse.json(
            { error: 'Failed to send email via Resend' },
            { status: 500 }
          )
        }

        return NextResponse.json(
          { success: true, message: 'Inquiry sent successfully' },
          { status: 200 }
        )
      } catch (resendError) {
        console.error('Resend error:', resendError)
      }
    }

    // Fallback: If no email service configured, just return success
    // (In production, you'd want to log this or use an alternative method)
    console.log('Inquiry received (email service not configured):', body)

    return NextResponse.json(
      { success: true, message: 'Inquiry received. We will contact you shortly.' },
      { status: 200 }
    )
  } catch (error) {
    console.error('API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
