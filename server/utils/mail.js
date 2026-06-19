import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.ethereal.email',
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: process.env.SMTP_SECURE === 'true',
  auth: {
    user: process.env.SMTP_USER || '',
    pass: process.env.SMTP_PASS || '',
  },
});

export const sendEmail = async ({ to, subject, html, text }) => {
  const mailOptions = {
    from: `"NayePankh Foundation" <${process.env.SMTP_FROM || 'no-reply@nayepankh.org'}>`,
    to,
    subject,
    text: text || html.replace(/<[^>]*>/g, ''),
    html,
  };

  // If no SMTP details, fallback to console log
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.log('\n========================= EMAIL SENT (MOCK) =========================');
    console.log(`TO:      ${to}`);
    console.log(`SUBJECT: ${subject}`);
    console.log(`BODY:    ${text || html.replace(/<[^>]*>/g, '').trim()}`);
    console.log('=====================================================================\n');
    return { mock: true, messageId: 'mock-id-' + Date.now() };
  }

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log(`Email sent successfully: ${info.messageId}`);
    return info;
  } catch (error) {
    console.error('Error sending real email via Nodemailer:', error);
    console.log(`[SMTP FALLBACK] Logged email to ${to} in console output instead.`);
    return { mock: true, error: error.message };
  }
};
