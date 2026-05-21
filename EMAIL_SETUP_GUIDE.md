# Email Setup Guide - FormSubmit Integration

## ✅ **COMPLETED: Email Forms Now Work!**

Your website forms now send emails directly to **info@cavetubingbelize.bz** using FormSubmit.

---

## 📧 **What is FormSubmit?**

FormSubmit is a free service that handles form submissions for static websites. When someone fills out your form, FormSubmit receives the data and forwards it to your email address.

**Benefits:**
- ✅ **100% Free** - No cost, no limits
- ✅ **No Backend Required** - Works with static sites
- ✅ **Spam Protection** - Built-in captcha options
- ✅ **Email Notifications** - Instant delivery to your inbox
- ✅ **No Signup Required** - Just use your email

---

## 🔧 **Updated Forms:**

### ✅ **1. Booking Modal** (`/components/BookingModal.tsx`)
- Used when visitors click "Book Now" or "Book Your Tour"
- Sends to: `info@cavetubingbelize.bz`
- Includes: Name, Email, Phone, Tour, Date, Guests, Pickup Location, Special Requests

### ✅ **2. Contact Form** (`/components/Contact.tsx`)
- Located on the Contact Page
- Sends to: `info@cavetubingbelize.bz`
- Includes: Name, Email, Phone, Message

---

## 🚨 **IMPORTANT: First-Time Setup**

### **Step 1: Verify Your Email (REQUIRED)**

The **first time** someone submits a form, FormSubmit will:

1. **NOT send the email to you immediately**
2. **Send a verification email** to info@cavetubingbelize.bz
3. **You MUST click the verification link** in that email

**What to do:**
1. Fill out one of your forms on the website (test submission)
2. Check your inbox at **info@cavetubingbelize.bz**
3. Look for an email from FormSubmit
4. Click the verification link
5. **Done!** All future submissions will arrive instantly

**Subject line will be:** "FormSubmit - Confirm your email address"

### **Step 2: After Verification**

Once verified, all form submissions will arrive in your inbox at **info@cavetubingbelize.bz** within seconds.

---

## 📬 **What Emails Will Look Like:**

### **Booking Form Email:**
```
From: noreply@formsubmit.co
To: info@cavetubingbelize.bz
Subject: New Form Submission from cavetubingbelize.bz

Name: John Doe
Email: john@example.com
Phone: +1 555-123-4567
Tour: Cave Tubing + Zipline Combo
Date: 2025-12-25
Guests: 4
Pickup Location: Radisson Fort George Hotel
Special Requests: We need vegetarian lunch options
```

### **Contact Form Email:**
```
From: noreply@formsubmit.co
To: info@cavetubingbelize.bz
Subject: New Form Submission from cavetubingbelize.bz

Name: Jane Smith
Email: jane@example.com
Phone: +501 614-1234
Message: I'd like to book the ATM Cave tour for next week. Do you have availability?
```

---

## ⚙️ **Technical Details:**

### **How It Works:**
```tsx
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  
  const form = e.target as HTMLFormElement;
  const formData = new FormData(form);
  
  const response = await fetch('https://formsubmit.co/info@cavetubingbelize.bz', {
    method: 'POST',
    body: formData,
    headers: {
      'Accept': 'application/json'
    }
  });
  
  if (response.ok) {
    // Success! Email sent
  }
};
```

### **FormSubmit Endpoint:**
- **URL:** `https://formsubmit.co/info@cavetubingbelize.bz`
- **Method:** POST
- **Format:** FormData or JSON
- **Response:** JSON with success/error status

---

## 🎨 **User Experience:**

### **What Visitors See:**

1. **Filling Form:**
   - Normal form with all fields
   - Required fields marked with *
   - Validation on submit

2. **Submitting:**
   - Button shows "Sending..." or "Submitting..."
   - Form is disabled during submission
   - Takes 1-3 seconds

3. **Success:**
   - Green checkmark animation
   - "Booking Request Sent!" or "Message sent successfully!"
   - Form resets after 3 seconds
   - Modal closes automatically (booking form)

4. **Error (Rare):**
   - Red error message
   - "Failed to send message. Please try again."
   - Form data preserved
   - User can resubmit

---

## 🔒 **Spam Protection:**

FormSubmit includes basic spam protection. You can add more features:

### **Optional: Add Honeypot (Anti-Spam)**
Add this hidden field to forms:
```html
<input type="text" name="_honey" style="display:none">
```
Bots will fill it, humans won't. FormSubmit rejects it.

### **Optional: Add reCAPTCHA**
Add this to forms:
```html
<input type="hidden" name="_captcha" value="true">
```
Users will see a captcha before submission.

### **Optional: Custom Subject Line**
Add this to customize email subject:
```html
<input type="hidden" name="_subject" value="New Booking Request!">
```

---

## 📊 **Testing Your Forms:**

### **Test Booking Form:**
1. Go to your website
2. Click "Book Your Tour" button
3. Fill out the form with test data
4. Click "Submit Booking Request"
5. **First time:** Check email for verification link
6. **After verification:** Check email for booking details

### **Test Contact Form:**
1. Go to Contact page
2. Fill out the contact form
3. Click "Send Message"
4. Check your email inbox

### **What to Check:**
- ✅ Email arrives in inbox (not spam folder)
- ✅ All form fields are included
- ✅ Customer's email is visible (for replies)
- ✅ Subject line is clear
- ✅ You can reply directly to customer

---

## 🚀 **Advanced Features (Optional):**

### **Custom Thank You Page**
Redirect users after submission:
```html
<input type="hidden" name="_next" value="https://cavetubingbelize.bz/thank-you">
```

### **Auto-Reply to Customer**
Send automatic confirmation email to customer:
```html
<input type="hidden" name="_autoresponse" value="Thank you for contacting Cave Tubing Belize! We'll respond within 24 hours.">
```

### **CC Additional Email**
Send copy to another email:
```html
<input type="hidden" name="_cc" value="bookings@cavetubingbelize.bz">
```

### **Custom Email Template**
Use HTML email template:
```html
<input type="hidden" name="_template" value="table">
```
Options: `table`, `box`, `basic`

---

## 🔍 **Troubleshooting:**

### **"I'm not receiving emails"**

**Check:**
1. ✅ Did you verify your email? (Check inbox for verification link)
2. ✅ Check spam/junk folder in GoDaddy email
3. ✅ Check email address is correct: info@cavetubingbelize.bz
4. ✅ Make sure GoDaddy email is set up and working
5. ✅ Test by sending regular email to info@cavetubingbelize.bz

**Solution:**
- Log into GoDaddy email
- Check spam filters
- Add noreply@formsubmit.co to safe senders
- Verify email forwarding is enabled

### **"Forms show error message"**

**Possible Causes:**
1. Internet connection issue
2. Browser blocking the request
3. FormSubmit service temporarily down
4. Invalid email format in form

**Solution:**
- Check browser console for errors
- Try different browser
- Check internet connection
- Wait a few minutes and try again

### **"Emails go to spam"**

**Solution:**
1. Mark FormSubmit emails as "Not Spam"
2. Add noreply@formsubmit.co to contacts
3. Set up email filter to move to inbox
4. Check GoDaddy spam settings

---

## 📱 **Mobile Testing:**

Make sure to test forms on:
- ✅ iPhone Safari
- ✅ Android Chrome
- ✅ iPad
- ✅ Desktop browsers

All forms are responsive and work on all devices.

---

## 🎯 **Best Practices:**

### **Responding to Inquiries:**
1. **Quick Response:** Aim for <24 hours (ideally <4 hours)
2. **Check Email Regularly:** Multiple times per day during business hours
3. **Professional Reply:** Use proper formatting and tone
4. **Include Details:** Tour info, pricing, availability
5. **Call to Action:** Make it easy to book (phone, link, etc.)

### **Email Organization:**
1. Create folders: "Bookings," "General Inquiries," "Completed"
2. Use GoDaddy email labels/categories
3. Set up filters for automatic organization
4. Archive completed bookings
5. Keep unanswered emails in inbox

### **Sample Reply Template:**
```
Hi [Name],

Thank you for your interest in Cave Tubing Belize!

I'd be happy to help you book the [Tour Name] for [Date].

Tour Details:
- Duration: [X hours]
- Price: $[XX] per person
- Includes: [List items]
- Pickup: We can pick you up from [Location]

To confirm your booking:
1. Reply to this email with confirmation
2. Call us at +501 614-7601
3. WhatsApp: [Your WhatsApp number]

We look forward to your adventure!

Best regards,
Cave Tubing Belize Team
info@cavetubingbelize.bz
+501 614-7601
```

---

## 📈 **Monitoring Form Submissions:**

### **Keep Track Of:**
- Number of inquiries per day/week
- Which tours are most requested
- Where customers are coming from
- Conversion rate (inquiries → bookings)
- Response time
- Customer questions (to update FAQ)

### **Use This Data To:**
- Update website content
- Adjust pricing
- Add popular tours
- Improve response templates
- Optimize form fields

---

## ✅ **Checklist:**

- [ ] Test booking form with real data
- [ ] Verify email address (first submission only)
- [ ] Test contact form
- [ ] Check emails arrive in inbox
- [ ] Set up email filters/folders
- [ ] Add FormSubmit to safe senders
- [ ] Create response templates
- [ ] Set up email notifications on phone
- [ ] Test on mobile devices
- [ ] Train staff on responding to inquiries

---

## 🆘 **Support:**

### **FormSubmit Help:**
- Website: https://formsubmit.co
- Documentation: https://formsubmit.co/documentation
- Support: support@formsubmit.co

### **GoDaddy Email Help:**
- Login: https://email.godaddy.com
- Support: GoDaddy customer service
- Phone: 1-480-505-8877

---

## 🎉 **You're All Set!**

Your website now has fully functional contact and booking forms that send emails directly to **info@cavetubingbelize.bz**.

**Remember:** You MUST verify your email the first time by clicking the verification link FormSubmit sends you. After that, all submissions will arrive automatically!

**Test it now:** Fill out a form on your website and check your email!
