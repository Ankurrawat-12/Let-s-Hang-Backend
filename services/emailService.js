import nodemailer from 'nodemailer';

const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';

// Create transporter
const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
};

// Common email wrapper
function emailWrapper(content, preheader = '') {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <title>Let's Hang</title>
  <!--[if mso]>
  <style type="text/css">
    table { border-collapse: collapse; }
    .fallback-font { font-family: Arial, sans-serif; }
  </style>
  <![endif]-->
</head>
<body style="margin: 0; padding: 0; background-color: #0a0a1a; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;">
  <!-- Preheader -->
  <div style="display: none; max-height: 0; overflow: hidden; mso-hide: all;">
    ${preheader}
    &nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;
  </div>
  
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background: linear-gradient(180deg, #0a0a1a 0%, #1a1a3a 100%); min-height: 100vh;">
    <tr>
      <td align="center" style="padding: 40px 20px;">
        
        <!-- Logo -->
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width: 500px;">
          <tr>
            <td align="center" style="padding-bottom: 30px;">
              <div style="display: inline-block; background: linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; font-size: 28px; font-weight: 800; font-style: italic; letter-spacing: -0.5px;">
                let's hang
              </div>
            </td>
          </tr>
        </table>
        
        <!-- Main Content -->
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width: 500px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 24px; overflow: hidden; backdrop-filter: blur(10px);">
          ${content}
        </table>
        
        <!-- Footer -->
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width: 500px;">
          <tr>
            <td align="center" style="padding: 30px 20px;">
              <p style="margin: 0 0 10px; color: rgba(255,255,255,0.4); font-size: 12px;">
                © ${new Date().getFullYear()} Let's Hang. All rights reserved.
              </p>
              <p style="margin: 0; color: rgba(255,255,255,0.3); font-size: 11px;">
                You're receiving this because you have an account with Let's Hang.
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

// Email templates
const templates = {
  // Welcome email after verification
  welcome: (name) => ({
    subject: "🎉 Welcome to Let's Hang!",
    html: emailWrapper(`
      <tr>
        <td style="padding: 50px 40px 30px; text-align: center;">
          <div style="width: 80px; height: 80px; margin: 0 auto 25px; background: linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%); border-radius: 50%; display: flex; align-items: center; justify-content: center;">
            <span style="font-size: 40px;">🎊</span>
          </div>
          <h1 style="margin: 0 0 10px; color: #ffffff; font-size: 28px; font-weight: 700;">
            Welcome, ${name}!
          </h1>
          <p style="margin: 0; color: rgba(255,255,255,0.6); font-size: 16px; line-height: 1.6;">
            You're now part of the Let's Hang community
          </p>
        </td>
      </tr>
      <tr>
        <td style="padding: 0 40px 40px;">
          <div style="background: rgba(139, 92, 246, 0.1); border: 1px solid rgba(139, 92, 246, 0.2); border-radius: 16px; padding: 25px;">
            <p style="margin: 0 0 20px; color: rgba(255,255,255,0.7); font-size: 14px; line-height: 1.6; text-align: center;">
              Get ready to discover amazing events, meet new people, and create unforgettable memories.
            </p>
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
              <tr>
                <td width="33%" align="center" style="padding: 10px;">
                  <div style="font-size: 28px; margin-bottom: 8px;">🎪</div>
                  <p style="margin: 0; color: #ffffff; font-size: 12px; font-weight: 600;">Host Events</p>
                </td>
                <td width="33%" align="center" style="padding: 10px;">
                  <div style="font-size: 28px; margin-bottom: 8px;">🔍</div>
                  <p style="margin: 0; color: #ffffff; font-size: 12px; font-weight: 600;">Discover</p>
                </td>
                <td width="33%" align="center" style="padding: 10px;">
                  <div style="font-size: 28px; margin-bottom: 8px;">💰</div>
                  <p style="margin: 0; color: #ffffff; font-size: 12px; font-weight: 600;">Earn Money</p>
                </td>
              </tr>
            </table>
          </div>
        </td>
      </tr>
      <tr>
        <td style="padding: 0 40px 50px;" align="center">
          <a href="${FRONTEND_URL}/search" style="display: inline-block; background: linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%); color: #ffffff; text-decoration: none; padding: 16px 40px; border-radius: 50px; font-weight: 600; font-size: 15px; box-shadow: 0 10px 30px rgba(139, 92, 246, 0.3);">
            Start Exploring →
          </a>
        </td>
      </tr>
    `, `Welcome to Let's Hang! Start discovering amazing events.`),
    text: `Welcome to Let's Hang, ${name}!\n\nYou're now part of our community. Start exploring events at ${FRONTEND_URL}/search`,
  }),

  // OTP verification email
  otp: (name, otp) => ({
    subject: "🔐 Your Verification Code",
    html: emailWrapper(`
      <tr>
        <td style="padding: 50px 40px 30px; text-align: center;">
          <div style="width: 70px; height: 70px; margin: 0 auto 25px; background: linear-gradient(135deg, #f59e0b 0%, #ef4444 100%); border-radius: 50%; display: flex; align-items: center; justify-content: center;">
            <span style="font-size: 35px;">🔐</span>
          </div>
          <h1 style="margin: 0 0 10px; color: #ffffff; font-size: 24px; font-weight: 700;">
            Verify Your Email
          </h1>
          <p style="margin: 0; color: rgba(255,255,255,0.6); font-size: 15px;">
            Hi ${name}, use this code to verify your account
          </p>
        </td>
      </tr>
      <tr>
        <td style="padding: 0 40px 30px;" align="center">
          <div style="background: linear-gradient(135deg, rgba(139, 92, 246, 0.2) 0%, rgba(236, 72, 153, 0.2) 100%); border: 2px solid rgba(139, 92, 246, 0.4); border-radius: 16px; padding: 25px 40px; display: inline-block;">
            <span style="font-size: 36px; font-weight: 700; color: #ffffff; letter-spacing: 10px; font-family: 'SF Mono', 'Courier New', monospace;">
              ${otp}
            </span>
          </div>
        </td>
      </tr>
      <tr>
        <td style="padding: 0 40px 20px;" align="center">
          <div style="display: inline-flex; align-items: center; gap: 8px; background: rgba(245, 158, 11, 0.1); border: 1px solid rgba(245, 158, 11, 0.3); border-radius: 8px; padding: 10px 16px;">
            <span style="font-size: 14px;">⏱️</span>
            <span style="color: #f59e0b; font-size: 13px; font-weight: 500;">Expires in 10 minutes</span>
          </div>
        </td>
      </tr>
      <tr>
        <td style="padding: 20px 40px 50px;">
          <div style="background: rgba(255,255,255,0.03); border-radius: 12px; padding: 16px; border-left: 3px solid #f59e0b;">
            <p style="margin: 0; color: rgba(255,255,255,0.5); font-size: 12px; line-height: 1.5;">
              🛡️ <strong style="color: rgba(255,255,255,0.7);">Security Tip:</strong> Never share this code with anyone. We'll never ask for it via phone or chat.
            </p>
          </div>
        </td>
      </tr>
    `, `Your verification code is ${otp}. Valid for 10 minutes.`),
    text: `Hi ${name},\n\nYour verification code is: ${otp}\n\nThis code expires in 10 minutes.\n\nIf you didn't request this, ignore this email.`,
  }),

  // Cancellation email
  cancellation: (data) => ({
    subject: `❌ Ticket Cancelled - ${data.eventName}`,
    html: emailWrapper(`
      <tr>
        <td style="padding: 50px 40px 30px; text-align: center;">
          <div style="width: 70px; height: 70px; margin: 0 auto 25px; background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%); border-radius: 50%; display: flex; align-items: center; justify-content: center;">
            <span style="font-size: 35px;">❌</span>
          </div>
          <h1 style="margin: 0 0 10px; color: #ffffff; font-size: 24px; font-weight: 700;">
            Booking Cancelled
          </h1>
          <p style="margin: 0; color: rgba(255,255,255,0.6); font-size: 15px;">
            Your ticket for this event has been cancelled
          </p>
        </td>
      </tr>
      <tr>
        <td style="padding: 0 40px 30px;">
          <div style="background: rgba(255,255,255,0.05); border-radius: 16px; overflow: hidden;">
            <div style="background: linear-gradient(135deg, rgba(239, 68, 68, 0.2) 0%, rgba(220, 38, 38, 0.2) 100%); padding: 20px; border-bottom: 1px solid rgba(255,255,255,0.1);">
              <h2 style="margin: 0; color: #ffffff; font-size: 18px; font-weight: 600;">${data.eventName}</h2>
            </div>
            <div style="padding: 20px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="padding: 8px 0;">
                    <span style="color: rgba(255,255,255,0.5); font-size: 12px;">📅 DATE</span><br>
                    <span style="color: #ffffff; font-size: 14px; font-weight: 500;">${data.eventDate}</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 8px 0;">
                    <span style="color: rgba(255,255,255,0.5); font-size: 12px;">📍 LOCATION</span><br>
                    <span style="color: #ffffff; font-size: 14px; font-weight: 500;">${data.eventLocation}</span>
                  </td>
                </tr>
                ${data.ticketCount > 1 ? `
                <tr>
                  <td style="padding: 8px 0;">
                    <span style="color: rgba(255,255,255,0.5); font-size: 12px;">🎟️ TICKETS CANCELLED</span><br>
                    <span style="color: #ffffff; font-size: 14px; font-weight: 500;">${data.ticketCount} tickets</span>
                  </td>
                </tr>
                ` : ''}
              </table>
            </div>
          </div>
        </td>
      </tr>
      ${data.refundAmount > 0 ? `
      <tr>
        <td style="padding: 0 40px 30px;">
          <div style="background: linear-gradient(135deg, rgba(34, 197, 94, 0.1) 0%, rgba(22, 163, 74, 0.1) 100%); border: 1px solid rgba(34, 197, 94, 0.3); border-radius: 16px; padding: 20px;">
            <h3 style="margin: 0 0 15px; color: #22c55e; font-size: 14px; font-weight: 600; text-transform: uppercase; letter-spacing: 1px;">💰 Refund Details</h3>
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
              <tr>
                <td style="padding: 6px 0; color: rgba(255,255,255,0.6); font-size: 13px;">Original Amount</td>
                <td style="padding: 6px 0; color: #ffffff; font-size: 13px; text-align: right;">₹${(data.originalAmount / 100).toFixed(2)}</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; color: rgba(255,255,255,0.6); font-size: 13px;">Cancellation Fee (${data.cancellationFeePercent}%)</td>
                <td style="padding: 6px 0; color: #ef4444; font-size: 13px; text-align: right;">-₹${(data.cancellationFee / 100).toFixed(2)}</td>
              </tr>
              <tr>
                <td colspan="2" style="padding: 10px 0 0;">
                  <div style="border-top: 1px solid rgba(255,255,255,0.1); padding-top: 10px;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                      <tr>
                        <td style="color: #22c55e; font-size: 15px; font-weight: 600;">Refund Amount</td>
                        <td style="color: #22c55e; font-size: 18px; font-weight: 700; text-align: right;">₹${(data.refundAmount / 100).toFixed(2)}</td>
                      </tr>
                    </table>
                  </div>
                </td>
              </tr>
            </table>
            <p style="margin: 15px 0 0; color: rgba(255,255,255,0.5); font-size: 12px;">
              Refund will be processed within 5-7 business days.
            </p>
          </div>
        </td>
      </tr>
      ` : ''}
      <tr>
        <td style="padding: 0 40px 50px;" align="center">
          <a href="${FRONTEND_URL}/search" style="display: inline-block; background: linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%); color: #ffffff; text-decoration: none; padding: 14px 32px; border-radius: 50px; font-weight: 600; font-size: 14px;">
            Find Other Events →
          </a>
        </td>
      </tr>
    `, `Your booking for ${data.eventName} has been cancelled.`),
    text: `Booking Cancelled\n\nYour ticket for ${data.eventName} has been cancelled.\n${data.refundAmount > 0 ? `\nRefund: ₹${(data.refundAmount / 100).toFixed(2)} (after ₹${(data.cancellationFee / 100).toFixed(2)} cancellation fee)` : ''}\n\nFind other events at ${FRONTEND_URL}/search`,
  }),
};

// Send email using template
export async function sendTemplateEmail(to, template, data) {
  try {
    const transporter = createTransporter();
    await transporter.verify();
    
    let emailContent;
    switch (template) {
      case 'welcome':
        emailContent = templates.welcome(data.name);
        break;
      case 'otp':
        emailContent = templates.otp(data.name, data.otp);
        break;
      case 'cancellation':
        emailContent = templates.cancellation(data);
        break;
      default:
        throw new Error(`Unknown email template: ${template}`);
    }
    
    const info = await transporter.sendMail({
      from: `"Let's Hang" <${process.env.SMTP_USER}>`,
      to,
      subject: emailContent.subject,
      text: emailContent.text,
      html: emailContent.html,
    });
    
    console.log(`📧 Email sent to ${to}: ${info.messageId}`);
    return { success: true, messageId: info.messageId };
    
  } catch (error) {
    console.error('❌ Failed to send email:', error.message);
    return { success: false, error: error.message };
  }
}

// Send custom email
export async function sendEmail(options) {
  const { to, subject, html, text } = options;
  
  try {
    const transporter = createTransporter();
    await transporter.verify();
    
    const info = await transporter.sendMail({
      from: `"Let's Hang" <${process.env.SMTP_USER}>`,
      to,
      subject,
      text: text || '',
      html,
    });
    
    console.log(`📧 Email sent to ${to}: ${info.messageId}`);
    return { success: true, messageId: info.messageId };
    
  } catch (error) {
    console.error('❌ Failed to send email:', error.message);
    throw error;
  }
}
