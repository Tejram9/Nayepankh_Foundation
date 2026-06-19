import prisma from '../utils/db.js';
import { sendEmail } from '../utils/mail.js';

export const createContactMessage = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ message: 'All contact fields are required.' });
    }

    const contact = await prisma.contactMessage.create({
      data: {
        name,
        email,
        subject,
        message,
        isRead: false,
      },
    });

    // Notify Admin via email (fetch admin email or use default)
    const adminEmail = process.env.ADMIN_NOTIFY_EMAIL || 'admin@nayepankh.com';
    const emailHtml = `
      <div style="font-family: Inter, sans-serif; padding: 20px; color: #1E3A5F;">
        <h2 style="color: #EA580C;">New Contact Inquiry Received</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <p><strong>Message:</strong></p>
        <div style="background-color: #F8FAFC; border: 1px solid #E2E8F0; padding: 15px; border-radius: 6px; margin: 15px 0; white-space: pre-wrap;">
          ${message}
        </div>
        <p style="font-size: 12px; color: #64748B;">Please log into the Admin Dashboard to reply or mark this message as read.</p>
      </div>
    `;

    await sendEmail({
      to: adminEmail,
      subject: `New Inquiry: ${subject}`,
      html: emailHtml,
      text: `New contact inquiry from ${name} (${email}): ${message}`,
    });

    return res.status(201).json({
      message: 'Your message has been sent successfully. We will get back to you soon!',
      contact,
    });
  } catch (error) {
    console.error('Create Contact Message error:', error);
    return res.status(500).json({ message: 'Internal server error.' });
  }
};

export const getContactMessages = async (req, res) => {
  try {
    const messages = await prisma.contactMessage.findMany({
      orderBy: { createdAt: 'desc' },
    });

    return res.status(200).json({ messages });
  } catch (error) {
    console.error('Get Contact Messages error:', error);
    return res.status(500).json({ message: 'Internal server error.' });
  }
};

export const markMessageAsRead = async (req, res) => {
  try {
    const { id } = req.params;
    const { isRead } = req.body;

    const message = await prisma.contactMessage.findUnique({ where: { id } });
    if (!message) {
      return res.status(404).json({ message: 'Message not found.' });
    }

    const updated = await prisma.contactMessage.update({
      where: { id },
      data: { isRead },
    });

    return res.status(200).json({
      message: 'Message status updated successfully.',
      contact: updated,
    });
  } catch (error) {
    console.error('Mark Message Read error:', error);
    return res.status(500).json({ message: 'Internal server error.' });
  }
};
