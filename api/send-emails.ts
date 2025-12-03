// This file defines a serverless function that will be deployed by Vercel/Netlify.
// You may need to install the SendGrid library in your deployment environment: npm install @sendgrid/mail

// FIX: Replaced CommonJS 'require' with an ES module 'import' to resolve a TypeScript type error.
import * as sgMail from '@sendgrid/mail';

export default async function handler(req: Request) {
  // Vercel/Netlify populates process.env from your project's environment variables
  const sendgridApiKey = process.env.SENDGRID_API_KEY;
  const senderEmail = process.env.SENDGRID_SENDER_EMAIL;

  if (!sendgridApiKey || !senderEmail) {
    console.error('SendGrid API Key or Sender Email is not configured.');
    return new Response(JSON.stringify({ message: 'Server configuration error: Missing SendGrid credentials.' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  sgMail.setApiKey(sendgridApiKey);

  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ message: 'Method Not Allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json', 'Allow': 'POST' },
    });
  }

  try {
    const { recipients, subject, htmlBody } = await req.json();

    if (!recipients || !Array.isArray(recipients) || recipients.length === 0 || !subject || !htmlBody) {
      return new Response(JSON.stringify({ message: 'Missing or invalid required fields: recipients, subject, htmlBody.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // SendGrid's `send` method can take an array of messages for personalization, 
    // but sending them individually is more robust for simple bulk sends.
    const messages = recipients.map(email => ({
      to: email,
      from: {
        name: 'Bulk Email Sender App', // Optional: You can customize the sender name
        email: senderEmail, // This must be a verified sender in your SendGrid account
      },
      subject: subject,
      html: htmlBody,
    }));

    // Using `send` with an array sends all emails.
    await sgMail.send(messages);

    return new Response(JSON.stringify({ message: `Successfully sent ${messages.length} emails.` }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });

  } catch (error: any) {
    console.error('SendGrid error:', error);
    if (error.response) {
      console.error(error.response.body);
    }
    return new Response(JSON.stringify({ message: 'An error occurred while sending emails via SendGrid.' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
