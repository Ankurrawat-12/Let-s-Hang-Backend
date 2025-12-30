import nodemailer from 'nodemailer';

const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';

// Generate QR code URL using external service
function generateQRCodeUrl(data) {
  const encodedData = encodeURIComponent(data);
  return `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodedData}&bgcolor=ffffff&color=000000&format=png`;
}

// Create email transporter
function createTransporter() {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

// Generate ticket HTML
function generateTicketHTML(ticketData) {
  const { 
    eventName, 
    eventDate, 
    eventTime, 
    eventLocation, 
    attendeeName, 
    ticketId, 
    qrCodeUrl, 
    eventUrl, 
    ticketCount,
    hostName,
    hostPhone,
    totalPaid,
  } = ticketData;
  
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Your Ticket - ${eventName}</title>
</head>
<body style="margin: 0; padding: 0; background-color: #0a0a1a; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;">
  
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background: linear-gradient(180deg, #0a0a1a 0%, #1a1a3a 100%);">
    <tr>
      <td align="center" style="padding: 40px 20px;">
        
        <!-- Logo -->
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width: 420px;">
          <tr>
            <td align="center" style="padding-bottom: 25px;">
              <span style="font-size: 24px; font-weight: 800; font-style: italic; background: linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">let's hang</span>
            </td>
          </tr>
        </table>
        
        <!-- Ticket Container -->
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width: 420px; background: linear-gradient(145deg, #8b5cf6 0%, #7c3aed 50%, #6d28d9 100%); border-radius: 24px; overflow: hidden; box-shadow: 0 25px 80px rgba(139, 92, 246, 0.4);">
          
          <!-- Ticket Header -->
          <tr>
            <td style="padding: 30px 30px 20px; text-align: center;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td align="center">
                    <span style="display: inline-block; background: rgba(255,255,255,0.2); color: #ffffff; padding: 8px 20px; border-radius: 50px; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 2px;">
                      🎫 Event Ticket
                    </span>
                    ${ticketCount > 1 ? `
                    <span style="display: inline-block; background: #fbbf24; color: #1a1a2e; padding: 8px 16px; border-radius: 50px; font-size: 12px; font-weight: 700; margin-left: 8px;">
                      × ${ticketCount}
                    </span>
                    ` : ''}
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          
          <!-- Ticket Body -->
          <tr>
            <td style="padding: 0 20px 25px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background: #ffffff; border-radius: 20px; overflow: hidden; box-shadow: 0 10px 40px rgba(0,0,0,0.2);">
                
                <!-- Event Name -->
                <tr>
                  <td style="padding: 28px 25px 20px;">
                    <h1 style="margin: 0; color: #1a1a2e; font-size: 22px; font-weight: 700; line-height: 1.3;">${eventName}</h1>
                  </td>
                </tr>
                
                <!-- Dashed Divider -->
                <tr>
                  <td style="padding: 0 25px;">
                    <div style="border-top: 2px dashed #e5e7eb; position: relative;">
                      <div style="position: absolute; left: -35px; top: -12px; width: 24px; height: 24px; background: #8b5cf6; border-radius: 50%;"></div>
                      <div style="position: absolute; right: -35px; top: -12px; width: 24px; height: 24px; background: #8b5cf6; border-radius: 50%;"></div>
                    </div>
                  </td>
                </tr>
                
                <!-- Event Details -->
                <tr>
                  <td style="padding: 25px;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                      <tr>
                        <td style="padding: 10px 0; vertical-align: top;">
                          <table role="presentation" cellpadding="0" cellspacing="0">
                            <tr>
                              <td style="width: 40px; vertical-align: top;">
                                <div style="width: 36px; height: 36px; background: linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%); border-radius: 10px; text-align: center; line-height: 36px; font-size: 16px;">📅</div>
                              </td>
                              <td style="padding-left: 12px; vertical-align: top;">
                                <span style="color: #9ca3af; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; font-weight: 600;">Date</span><br>
                                <span style="color: #1a1a2e; font-size: 15px; font-weight: 600;">${eventDate}</span>
                              </td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding: 10px 0; vertical-align: top;">
                          <table role="presentation" cellpadding="0" cellspacing="0">
                            <tr>
                              <td style="width: 40px; vertical-align: top;">
                                <div style="width: 36px; height: 36px; background: linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%); border-radius: 10px; text-align: center; line-height: 36px; font-size: 16px;">🕐</div>
                              </td>
                              <td style="padding-left: 12px; vertical-align: top;">
                                <span style="color: #9ca3af; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; font-weight: 600;">Time</span><br>
                                <span style="color: #1a1a2e; font-size: 15px; font-weight: 600;">${eventTime}</span>
                              </td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding: 10px 0; vertical-align: top;">
                          <table role="presentation" cellpadding="0" cellspacing="0">
                            <tr>
                              <td style="width: 40px; vertical-align: top;">
                                <div style="width: 36px; height: 36px; background: linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%); border-radius: 10px; text-align: center; line-height: 36px; font-size: 16px;">📍</div>
                              </td>
                              <td style="padding-left: 12px; vertical-align: top;">
                                <span style="color: #9ca3af; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; font-weight: 600;">Venue</span><br>
                                <span style="color: #1a1a2e; font-size: 15px; font-weight: 600;">${eventLocation}</span>
                              </td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding: 10px 0; vertical-align: top;">
                          <table role="presentation" cellpadding="0" cellspacing="0">
                            <tr>
                              <td style="width: 40px; vertical-align: top;">
                                <div style="width: 36px; height: 36px; background: linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%); border-radius: 10px; text-align: center; line-height: 36px; font-size: 16px;">👤</div>
                              </td>
                              <td style="padding-left: 12px; vertical-align: top;">
                                <span style="color: #9ca3af; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; font-weight: 600;">Attendee</span><br>
                                <span style="color: #1a1a2e; font-size: 15px; font-weight: 600;">${attendeeName}</span>
                                ${ticketCount > 1 ? `<span style="color: #8b5cf6; font-size: 13px;"> + ${ticketCount - 1} guest${ticketCount > 2 ? 's' : ''}</span>` : ''}
                              </td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                      ${totalPaid > 0 ? `
                      <tr>
                        <td style="padding: 10px 0; vertical-align: top;">
                          <table role="presentation" cellpadding="0" cellspacing="0">
                            <tr>
                              <td style="width: 40px; vertical-align: top;">
                                <div style="width: 36px; height: 36px; background: linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%); border-radius: 10px; text-align: center; line-height: 36px; font-size: 16px;">✅</div>
                              </td>
                              <td style="padding-left: 12px; vertical-align: top;">
                                <span style="color: #9ca3af; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; font-weight: 600;">Amount Paid</span><br>
                                <span style="color: #16a34a; font-size: 15px; font-weight: 700;">₹${(totalPaid / 100).toFixed(2)}</span>
                              </td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                      ` : ''}
                    </table>
                  </td>
                </tr>
                
                <!-- QR Code Section -->
                <tr>
                  <td style="padding: 0 25px 25px;">
                    <div style="background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%); border-radius: 16px; padding: 20px; text-align: center; border: 1px solid #e2e8f0;">
                      <p style="margin: 0 0 15px; color: #64748b; font-size: 12px; font-weight: 500;">Scan for event details</p>
                      <img src="${qrCodeUrl}" alt="QR Code" width="150" height="150" style="display: block; margin: 0 auto; border-radius: 12px; border: 4px solid #ffffff; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
                      <p style="margin: 15px 0 0; color: #8b5cf6; font-size: 11px; font-family: 'SF Mono', 'Courier New', monospace; font-weight: 600;">${ticketId}</p>
                    </div>
                  </td>
                </tr>
                
              </table>
            </td>
          </tr>
          
          <!-- Host Contact Section -->
          ${hostPhone ? `
          <tr>
            <td style="padding: 0 20px 20px;">
              <div style="background: rgba(255,255,255,0.1); border-radius: 12px; padding: 16px 20px; border: 1px solid rgba(255,255,255,0.15);">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                  <tr>
                    <td>
                      <span style="color: rgba(255,255,255,0.7); font-size: 11px; text-transform: uppercase; letter-spacing: 1px;">📞 Host Contact</span><br>
                      <span style="color: #ffffff; font-size: 14px; font-weight: 600;">${hostName}</span>
                      <span style="color: rgba(255,255,255,0.8); font-size: 14px;"> • </span>
                      <a href="tel:${hostPhone}" style="color: #fbbf24; font-size: 14px; font-weight: 600; text-decoration: none;">${hostPhone}</a>
                    </td>
                  </tr>
                </table>
              </div>
            </td>
          </tr>
          ` : ''}
          
          <!-- View Event Button -->
          <tr>
            <td style="padding: 0 20px 30px;" align="center">
              <a href="${eventUrl}" style="display: inline-block; background: #ffffff; color: #8b5cf6; text-decoration: none; padding: 14px 32px; border-radius: 50px; font-weight: 700; font-size: 14px; box-shadow: 0 4px 15px rgba(0,0,0,0.2);">
                View Event Details →
              </a>
            </td>
          </tr>
          
          <!-- Footer Note -->
          <tr>
            <td style="padding: 0 30px 30px; text-align: center;">
              <p style="margin: 0; color: rgba(255,255,255,0.6); font-size: 12px;">
                📱 Present this ticket at the venue for entry
              </p>
            </td>
          </tr>
          
        </table>
        
        <!-- Footer -->
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width: 420px;">
          <tr>
            <td align="center" style="padding: 30px 20px;">
              <p style="margin: 0 0 8px; color: rgba(255,255,255,0.4); font-size: 11px;">
                Questions? Reply to this email or contact the host
              </p>
              <p style="margin: 0; color: rgba(255,255,255,0.3); font-size: 11px;">
                © ${new Date().getFullYear()} Let's Hang. All rights reserved.
              </p>
            </td>
          </tr>
        </table>
        
      </td>
    </tr>
  </table>
</body>
</html>
  `;
}

// Send ticket email
export async function sendTicketEmail(ticketData) {
  const {
    eventId,
    eventName,
    eventDate,
    eventTime,
    eventLocation,
    attendeeName,
    attendeeEmail,
    paymentId,
    amount,
    ticketCount = 1,
    hostName,
    hostPhone,
  } = ticketData;

  // Generate ticket ID
  const ticketId = `TKT-${eventId.slice(0, 8).toUpperCase()}-${Date.now().toString(36).toUpperCase()}`;
  
  // Generate event URL
  const eventUrl = `${FRONTEND_URL}/event/${eventId}`;
  
  // Generate QR code URL
  const qrCodeUrl = generateQRCodeUrl(eventUrl);

  // Generate ticket HTML
  const ticketHTML = generateTicketHTML({
    eventName,
    eventDate,
    eventTime,
    eventLocation,
    attendeeName,
    ticketId,
    qrCodeUrl,
    eventUrl,
    ticketCount,
    hostName,
    hostPhone,
    totalPaid: amount || 0,
  });

  // Send email
  try {
    const transporter = createTransporter();
    
    await transporter.sendMail({
      from: `"Let's Hang" <${process.env.SMTP_USER}>`,
      to: attendeeEmail,
      subject: ticketCount > 1 
        ? `🎫 Your ${ticketCount} Tickets for ${eventName}`
        : `🎫 Your Ticket for ${eventName}`,
      html: ticketHTML,
    });
    
    console.log(`📧 Ticket sent to ${attendeeEmail} for ${eventName} (${ticketCount} tickets)`);
    return { success: true, ticketId };
  } catch (error) {
    console.error('❌ Failed to send ticket:', error);
    return { success: false, error: error.message };
  }
}

// Format date for ticket
export function formatEventDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

// Format time for ticket
export function formatEventTime(dateString) {
  const date = new Date(dateString);
  return date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
}
