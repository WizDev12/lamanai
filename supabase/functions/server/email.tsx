import { SMTPClient } from "https://deno.land/x/denomailer@1.6.0/mod.ts";

interface EmailData {
  type: 'booking' | 'contact';
  name: string;
  email: string;
  phone: string;
  message?: string;
  tour?: string;
  date?: string;
  guests?: string;
  pickupLocation?: string;
  specialRequests?: string;
}

export async function sendEmail(data: EmailData) {
  try {
    // Get SMTP configuration from environment variables
    const smtpHost = Deno.env.get("SMTP_HOST") || "smtpout.secureserver.net";
    const smtpPort = Number(Deno.env.get("SMTP_PORT")) || 465;
    const smtpUser = Deno.env.get("SMTP_USER") || "info@cavetubingbelize.bz";
    const smtpPassword = Deno.env.get("SMTP_PASSWORD") || "";
    
    console.log("📧 Email Configuration Check:");
    console.log("  SMTP_HOST:", smtpHost);
    console.log("  SMTP_PORT:", smtpPort);
    console.log("  SMTP_USER:", smtpUser);
    console.log("  SMTP_PASSWORD:", smtpPassword ? `***${smtpPassword.length} chars***` : "***NOT SET***");
    
    // Validate SMTP configuration
    if (!smtpPassword) {
      const errorMsg = "SMTP_PASSWORD environment variable is not set. Please configure it in Supabase Edge Functions settings.";
      console.error("❌", errorMsg);
      throw new Error(errorMsg);
    }
    
    if (!smtpUser || !smtpUser.includes("@")) {
      const errorMsg = `SMTP_USER is invalid: ${smtpUser}. Expected format: info@cavetubingbelize.bz`;
      console.error("❌", errorMsg);
      throw new Error(errorMsg);
    }
    
    // Validate that SMTP_HOST looks like a hostname (not a password)
    if (smtpHost.includes("@") || smtpHost.includes("!")) {
      const errorMsg = `SMTP_HOST is incorrectly configured: ${smtpHost}. It should be 'smtpout.secureserver.net', not a password.`;
      console.error("❌", errorMsg);
      console.error("Please update the SMTP_HOST environment variable in Supabase settings");
      throw new Error(errorMsg);
    }
    
    console.log("✅ SMTP configuration validated");
    console.log("📤 Attempting to connect to GoDaddy SMTP server...");

    // GoDaddy SMTP Configuration
    const client = new SMTPClient({
      connection: {
        hostname: smtpHost,
        port: smtpPort,
        tls: true,
        auth: {
          username: smtpUser,
          password: smtpPassword,
        },
      },
    });
    
    console.log("✅ SMTP client created successfully");

    // Build email content based on form type
    let subject = "";
    let htmlContent = "";
    let textContent = "";

    if (data.type === 'booking') {
      subject = `New Booking Request - ${data.tour}`;
      
      htmlContent = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<style>
@media only screen and (max-width: 600px) {
.email-container { width: 100% !important; }
.content-wrapper { padding: 20px !important; }
.info-table { display: block !important; width: 100% !important; }
.info-table tr { display: block !important; margin-bottom: 10px !important; }
.info-table td { display: block !important; width: 100% !important; padding: 8px 10px !important; }
.info-table td:first-child { font-weight: bold; background: #f0f0f0 !important; border-bottom: none !important; }
}
</style>
</head>
<body style="margin: 0; padding: 20px; background-color: #f0f0f0; font-family: Arial, sans-serif;">
<div class="email-container" style="max-width: 600px; margin: 0 auto; background: white;">
<div style="background: linear-gradient(135deg, #1a4d4d 0%, #1ab8a8 100%); padding: 30px 20px; text-align: center;">
<h1 style="color: white; margin: 0; font-size: 24px;">New Booking Request</h1>
</div>
<div class="content-wrapper" style="padding: 30px;">
<h2 style="color: #1a4d4d; margin-top: 0; font-size: 20px;">Customer Information</h2>
<table class="info-table" style="width: 100%; border-collapse: collapse; margin-bottom: 30px;">
<tr>
<td style="padding: 12px; background: #f8f9fa; border-bottom: 1px solid #ddd; width: 35%;">Name:</td>
<td style="padding: 12px; background: white; border-bottom: 1px solid #ddd;">${data.name}</td>
</tr>
<tr>
<td style="padding: 12px; background: #f8f9fa; border-bottom: 1px solid #ddd; width: 35%;">Email:</td>
<td style="padding: 12px; background: white; border-bottom: 1px solid #ddd;"><a href="mailto:${data.email}" style="color: #1ab8a8; text-decoration: none;">${data.email}</a></td>
</tr>
<tr>
<td style="padding: 12px; background: #f8f9fa; border-bottom: 1px solid #ddd; width: 35%;">Phone:</td>
<td style="padding: 12px; background: white; border-bottom: 1px solid #ddd;"><a href="tel:${data.phone}" style="color: #1ab8a8; text-decoration: none;">${data.phone}</a></td>
</tr>
</table>
<h2 style="color: #1a4d4d; margin-top: 30px; font-size: 20px;">Booking Details</h2>
<table class="info-table" style="width: 100%; border-collapse: collapse; margin-bottom: 30px;">
<tr>
<td style="padding: 12px; background: #f8f9fa; border-bottom: 1px solid #ddd; width: 35%;">Tour:</td>
<td style="padding: 12px; background: white; border-bottom: 1px solid #ddd;">${data.tour || 'Not specified'}</td>
</tr>
<tr>
<td style="padding: 12px; background: #f8f9fa; border-bottom: 1px solid #ddd; width: 35%;">Date:</td>
<td style="padding: 12px; background: white; border-bottom: 1px solid #ddd;">${data.date || 'Not specified'}</td>
</tr>
<tr>
<td style="padding: 12px; background: #f8f9fa; border-bottom: 1px solid #ddd; width: 35%;">Guests:</td>
<td style="padding: 12px; background: white; border-bottom: 1px solid #ddd;">${data.guests || 'Not specified'}</td>
</tr>
${data.pickupLocation ? `<tr>
<td style="padding: 12px; background: #f8f9fa; border-bottom: 1px solid #ddd; width: 35%;">Pickup Location:</td>
<td style="padding: 12px; background: white; border-bottom: 1px solid #ddd;">${data.pickupLocation}</td>
</tr>` : ''}
${data.specialRequests ? `<tr>
<td style="padding: 12px; background: #f8f9fa; border-bottom: 1px solid #ddd; width: 35%;">Special Requests:</td>
<td style="padding: 12px; background: white; border-bottom: 1px solid #ddd;">${data.specialRequests}</td>
</tr>` : ''}
</table>
<div style="margin-top: 30px; padding: 20px; background: #fff3cd; border-left: 4px solid #ffc107; border-radius: 5px;">
<p style="margin: 0; color: #856404; line-height: 1.6;">
<strong style="display: block; margin-bottom: 10px;">Quick Actions:</strong>
• Reply to this email to contact ${data.name}<br>
• Call them at <a href="tel:${data.phone}" style="color: #1ab8a8; text-decoration: none;">${data.phone}</a><br>
• Confirm availability and send booking confirmation
</p>
</div>
</div>
<div style="text-align: center; padding: 20px; background: #f8f9fa; color: #666; font-size: 12px; line-height: 1.5;">
<p style="margin: 0 0 5px 0;"><strong>Cave Tubing Belize</strong></p>
<p style="margin: 0;">San Ignacio, Cayo District, Belize</p>
<p style="margin: 10px 0 0 0; color: #999;">This email was sent from your website booking form</p>
</div>
</div>
</body>
</html>`;

      textContent = `NEW BOOKING REQUEST

Customer Information:
- Name: ${data.name}
- Email: ${data.email}
- Phone: ${data.phone}

Booking Details:
- Tour: ${data.tour || 'Not specified'}
- Date: ${data.date || 'Not specified'}
- Guests: ${data.guests || 'Not specified'}
${data.pickupLocation ? `- Pickup Location: ${data.pickupLocation}` : ''}
${data.specialRequests ? `- Special Requests: ${data.specialRequests}` : ''}

---
Reply to this email to contact ${data.name}`;

    } else {
      // Contact form
      subject = `New Contact Message from ${data.name}`;
      
      htmlContent = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<style>
@media only screen and (max-width: 600px) {
.email-container { width: 100% !important; }
.content-wrapper { padding: 20px !important; }
.info-table { display: block !important; width: 100% !important; }
.info-table tr { display: block !important; margin-bottom: 10px !important; }
.info-table td { display: block !important; width: 100% !important; padding: 8px 10px !important; }
.info-table td:first-child { font-weight: bold; background: #f0f0f0 !important; border-bottom: none !important; }
}
</style>
</head>
<body style="margin: 0; padding: 20px; background-color: #f0f0f0; font-family: Arial, sans-serif;">
<div class="email-container" style="max-width: 600px; margin: 0 auto; background: white;">
<div style="background: linear-gradient(135deg, #1a4d4d 0%, #1ab8a8 100%); padding: 30px 20px; text-align: center;">
<h1 style="color: white; margin: 0; font-size: 24px;">New Contact Message</h1>
</div>
<div class="content-wrapper" style="padding: 30px;">
<h2 style="color: #1a4d4d; margin-top: 0; font-size: 20px;">Customer Information</h2>
<table class="info-table" style="width: 100%; border-collapse: collapse; margin-bottom: 30px;">
<tr>
<td style="padding: 12px; background: #f8f9fa; border-bottom: 1px solid #ddd; width: 35%;">Name:</td>
<td style="padding: 12px; background: white; border-bottom: 1px solid #ddd;">${data.name}</td>
</tr>
<tr>
<td style="padding: 12px; background: #f8f9fa; border-bottom: 1px solid #ddd; width: 35%;">Email:</td>
<td style="padding: 12px; background: white; border-bottom: 1px solid #ddd;"><a href="mailto:${data.email}" style="color: #1ab8a8; text-decoration: none;">${data.email}</a></td>
</tr>
<tr>
<td style="padding: 12px; background: #f8f9fa; border-bottom: 1px solid #ddd; width: 35%;">Phone:</td>
<td style="padding: 12px; background: white; border-bottom: 1px solid #ddd;"><a href="tel:${data.phone}" style="color: #1ab8a8; text-decoration: none;">${data.phone}</a></td>
</tr>
</table>
<h2 style="color: #1a4d4d; margin-top: 30px; font-size: 20px;">Message</h2>
<div style="background: white; padding: 20px; border: 1px solid #ddd; border-left: 4px solid #1ab8a8; border-radius: 5px; margin-bottom: 30px;">
<p style="margin: 0; white-space: pre-wrap; line-height: 1.6; color: #333;">${data.message || 'No message provided'}</p>
</div>
<div style="padding: 20px; background: #d1ecf1; border-left: 4px solid #0c5460; border-radius: 5px;">
<p style="margin: 0; color: #0c5460; line-height: 1.6;">
<strong style="display: block; margin-bottom: 10px;">Quick Actions:</strong>
• Reply to this email to contact ${data.name}<br>
• Call them at <a href="tel:${data.phone}" style="color: #1ab8a8; text-decoration: none;">${data.phone}</a>
</p>
</div>
</div>
<div style="text-align: center; padding: 20px; background: #f8f9fa; color: #666; font-size: 12px; line-height: 1.5;">
<p style="margin: 0 0 5px 0;"><strong>Cave Tubing Belize</strong></p>
<p style="margin: 10px 0 0 0; color: #999;">This email was sent from your website contact form</p>
</div>
</div>
</body>
</html>`;

      textContent = `NEW CONTACT MESSAGE

From: ${data.name}
Email: ${data.email}
Phone: ${data.phone}

Message:
${data.message || 'No message provided'}

---
Reply to this email to contact ${data.name}`;
    }

    // Send email
    console.log("📧 Preparing to send email...");
    console.log("  Subject:", subject);
    console.log("  From:", Deno.env.get("SMTP_FROM") || "info@cavetubingbelize.bz");
    console.log("  To: info@cavetubingbelize.bz");
    console.log("  Reply-To:", data.email);
    
    // Fix line endings - emails must use CRLF (\r\n) not just LF (\n)
    // This is required by RFC 822 section 2.3
    const fixLineEndings = (text: string) => text.replace(/\r?\n/g, '\r\n');
    
    await client.send({
      from: Deno.env.get("SMTP_FROM") || "info@cavetubingbelize.bz",
      to: "info@cavetubingbelize.bz",
      replyTo: data.email, // Customer's email for easy reply
      subject: subject,
      content: fixLineEndings(textContent),
      html: fixLineEndings(htmlContent),
    });
    
    console.log("✅ Email sent successfully!");

    await client.close();
    
    console.log("✅ SMTP connection closed");

    return { success: true };
    
  } catch (error) {
    console.error("❌ Email sending error:", error);
    console.error("Error details:", {
      name: error.name,
      message: error.message,
      stack: error.stack,
    });
    throw error;
  }
}