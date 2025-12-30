// app/api/contact/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, phone, contactTime, message } = body

    // Validate required fields
    if (!name || !email || !phone || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Send email using Resend
    const { data, error } = await resend.emails.send({
      from: 'Oxygen Gym Contact <notifications@notifications.oxygengymmatara.com>',
      to: [process.env.CONTACT_EMAIL || 'gihanthadeshabi.a@gmail.com'],
      replyTo: email,
      subject: `New Contact Form Submission from ${name}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Contact Form Submission</title>
          </head>
          <body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f3f4f6;">
            <table role="presentation" style="width: 100%; border-collapse: collapse;">
              <tr>
                <td align="center" style="padding: 40px 0;">
                  <table role="presentation" style="width: 600px; max-width: 100%; border-collapse: collapse; background-color: #ffffff; border-radius: 8px; box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);">
                    
                    <!-- Header -->
                    <tr>
                      <td style="padding: 40px 40px 30px; background: linear-gradient(135deg, #FF6A2A 0%, #ff8f5e 100%); border-radius: 8px 8px 0 0;">
                        <h1 style="margin: 0; color: #ffffff; font-size: 28px; font-weight: 700; text-align: center;">
                          New Contact Inquiry
                        </h1>
                        <p style="margin: 8px 0 0; color: #ffffff; font-size: 14px; text-align: center; opacity: 0.9;">
                          Oxygen Gym Matara
                        </p>
                      </td>
                    </tr>

                    <!-- Content -->
                    <tr>
                      <td style="padding: 40px;">
                        
                        <!-- Contact Details -->
                        <table role="presentation" style="width: 100%; border-collapse: collapse; margin-bottom: 30px;">
                          <tr>
                            <td style="padding: 0 0 20px;">
                              <h2 style="margin: 0 0 20px; color: #111827; font-size: 18px; font-weight: 600; border-bottom: 2px solid #FF6A2A; padding-bottom: 10px;">
                                Contact Information
                              </h2>
                            </td>
                          </tr>
                          
                          <tr>
                            <td style="padding: 12px 0;">
                              <table role="presentation" style="width: 100%;">
                                <tr>
                                  <td style="width: 140px; padding: 8px 0; color: #6b7280; font-size: 14px; font-weight: 600;">
                                    Name:
                                  </td>
                                  <td style="padding: 8px 0; color: #111827; font-size: 14px;">
                                    ${name}
                                  </td>
                                </tr>
                                <tr>
                                  <td style="width: 140px; padding: 8px 0; color: #6b7280; font-size: 14px; font-weight: 600;">
                                    Email:
                                  </td>
                                  <td style="padding: 8px 0;">
                                    <a href="mailto:${email}" style="color: #FF6A2A; font-size: 14px; text-decoration: none;">
                                      ${email}
                                    </a>
                                  </td>
                                </tr>
                                <tr>
                                  <td style="width: 140px; padding: 8px 0; color: #6b7280; font-size: 14px; font-weight: 600;">
                                    Phone:
                                  </td>
                                  <td style="padding: 8px 0;">
                                    <a href="tel:${phone}" style="color: #FF6A2A; font-size: 14px; text-decoration: none;">
                                      ${phone}
                                    </a>
                                  </td>
                                </tr>
                                <tr>
                                  <td style="width: 140px; padding: 8px 0; color: #6b7280; font-size: 14px; font-weight: 600;">
                                    Preferred Contact Time:
                                  </td>
                                  <td style="padding: 8px 0; color: #111827; font-size: 14px;">
                                    ${contactTime}
                                  </td>
                                </tr>
                              </table>
                            </td>
                          </tr>
                        </table>

                        <!-- Message -->
                        <table role="presentation" style="width: 100%; border-collapse: collapse;">
                          <tr>
                            <td style="padding: 0 0 20px;">
                              <h2 style="margin: 0 0 15px; color: #111827; font-size: 18px; font-weight: 600; border-bottom: 2px solid #FF6A2A; padding-bottom: 10px;">
                                Message
                              </h2>
                            </td>
                          </tr>
                          <tr>
                            <td style="padding: 20px; background-color: #f9fafb; border-radius: 6px; border-left: 4px solid #FF6A2A;">
                              <p style="margin: 0; color: #374151; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">
${message}
                              </p>
                            </td>
                          </tr>
                        </table>

                      </td>
                    </tr>

                    <!-- Footer -->
                    <tr>
                      <td style="padding: 30px 40px; background-color: #f9fafb; border-radius: 0 0 8px 8px; text-align: center; border-top: 1px solid #e5e7eb;">
                        <p style="margin: 0 0 8px; color: #6b7280; font-size: 12px;">
                          This email was sent from the Oxygen Gym Matara contact form
                        </p>
                        <p style="margin: 0; color: #9ca3af; font-size: 12px;">
                          Received on ${new Date().toLocaleString('en-US', { 
                            dateStyle: 'full', 
                            timeStyle: 'short',
                            timeZone: 'Asia/Colombo' 
                          })}
                        </p>
                      </td>
                    </tr>

                  </table>
                </td>
              </tr>
            </table>
          </body>
        </html>
      `,
    })

    if (error) {
      console.error('Resend error:', error)
      return NextResponse.json(
        { error: 'Failed to send email', details: error },
        { status: 500 }
      )
    }

    return NextResponse.json(
      { 
        success: true, 
        message: 'Email sent successfully',
        data 
      },
      { status: 200 }
    )

  } catch (error) {
    console.error('Server error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}