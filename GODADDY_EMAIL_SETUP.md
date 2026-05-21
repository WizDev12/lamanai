# GoDaddy Email Integration Setup Guide

## What We've Built

Your website now sends form submissions (booking requests and contact messages) directly through your **GoDaddy email account** (info@cavetubingbelize.bz). This means:

✅ **Emails come FROM your business email** (not a third-party service)  
✅ **You can REPLY directly to customers** - their email is in the reply-to field  
✅ **Professional, branded emails** with your business details  
✅ **No email verification needed** (unlike FormSubmit)  

---

## Setup Instructions

You need to configure 3 environment variables with your GoDaddy email settings:

### 1. SMTP_HOST
**Value:** `smtpout.secureserver.net`  
This is GoDaddy's email server address (already set as default).

### 2. SMTP_USER
**Value:** `info@cavetubingbelize.bz`  
This is your full GoDaddy email address.

### 3. SMTP_PASSWORD
**Value:** Your GoDaddy email password  
This is the password you use to login to your GoDaddy email.

---

## How to Enter These Values

You should see popup modals asking you to enter:
1. SMTP_HOST → Enter: `smtpout.secureserver.net`
2. SMTP_USER → Enter: `info@cavetubingbelize.bz`
3. SMTP_PASSWORD → Enter: Your email password

**Important:** Keep your password secure. It's encrypted and stored safely in Supabase.

---

## GoDaddy SMTP Settings (For Reference)

If you need to verify your settings or create an app-specific password:

1. **Login to GoDaddy Email:** https://email.godaddy.com
2. **SMTP Server:** smtpout.secureserver.net
3. **SMTP Port:** 465 (SSL/TLS)
4. **Username:** info@cavetubingbelize.bz
5. **Password:** Your email password

### Optional: Create an App-Specific Password

For better security, GoDaddy allows you to create app-specific passwords:

1. Log into your GoDaddy account
2. Go to **My Products** → **Email**
3. Click **Manage** next to your email account
4. Look for **Settings** or **Security**
5. Find **App Passwords** and create a new one
6. Use this password instead of your main email password

---

## How It Works

### Booking Form Flow:
1. Customer fills out booking form on your website
2. Form data is sent to your Supabase backend server
3. Server sends a professional HTML email to info@cavetubingbelize.bz
4. Email includes all booking details + customer contact info
5. Customer's email is set as "Reply-To"
6. **You click "Reply" in your inbox and respond directly to the customer!**

### Contact Form Flow:
1. Customer sends message through contact form
2. Same process as above
3. Their message arrives in your GoDaddy inbox
4. You reply directly from your email client

---

## Email Templates

Both forms send beautiful, professional HTML emails with:

- **Color-coded headers** matching your brand colors
- **Organized tables** with all customer information
- **Quick action buttons** (call, email links)
- **Mobile-responsive design**

### Booking Email Includes:
- Customer name, email, phone
- Tour selected
- Preferred date
- Number of guests
- Pickup location
- Special requests

### Contact Email Includes:
- Customer name, email, phone
- Their message

---

## Testing

1. Fill out the booking form or contact form on your website
2. Check your GoDaddy inbox (info@cavetubingbelize.bz)
3. You should receive a professional email
4. Click "Reply" to respond directly to the customer

---

## Troubleshooting

### "Failed to send" error:
- Check that SMTP_PASSWORD is correct
- Verify your GoDaddy email is active
- Make sure you're using the correct email address

### Emails not arriving:
- Check your spam/junk folder
- Verify the email password is correct
- Try creating an app-specific password (see above)

### Authentication errors:
- Some GoDaddy accounts require 2-factor authentication
- Create an app-specific password instead of using your main password

---

## Support

If you have issues:
1. Verify your GoDaddy email works by sending a test email from their webmail
2. Double-check the SMTP settings match exactly
3. Try using an app-specific password
4. Contact GoDaddy support if email isn't working at all

---

## Benefits vs FormSubmit

| Feature | GoDaddy Integration | FormSubmit |
|---------|-------------------|------------|
| Reply to customers | ✅ Yes | ❌ No |
| Professional sender | ✅ Your business email | ❌ formsubmit.co |
| Email verification | ✅ Not needed | ❌ Required for each email |
| Branded emails | ✅ Full HTML branding | ❌ Plain text |
| Control | ✅ Full control | ❌ Third-party service |

---

Your website is now ready to receive and respond to customer inquiries professionally! 🎉
