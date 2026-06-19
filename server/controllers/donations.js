import prisma from '../utils/db.js';
import { sendEmail } from '../utils/mail.js';

export const createDonation = async (req, res) => {
  try {
    const { donorName, donorEmail, donorPhone, panNumber, amount, message } = req.body;
    let userId = null;

    if (!donorName || !donorEmail || !donorPhone || !amount) {
      return res.status(400).json({ message: 'All required donor fields must be filled.' });
    }

    // Attempt to link to current logged-in user if available
    if (req.user) {
      userId = req.user.id;
    }

    const transactionId = 'TXN' + Math.floor(1000000000 + Math.random() * 9000000000);

    const donation = await prisma.donation.create({
      data: {
        userId,
        donorName,
        donorEmail,
        donorPhone,
        panNumber: panNumber || null,
        amount: parseFloat(amount),
        transactionId,
        status: 'success', // Simulated successful checkout
        message: message || null,
      },
    });

    // Send confirmation email
    const emailHtml = `
      <div style="font-family: Inter, sans-serif; padding: 20px; color: #1E3A5F;">
        <h2 style="color: #16A34A;">Thank You for Your Donation! ❤️</h2>
        <p>Dear ${donorName},</p>
        <p>We have successfully received your generous contribution of <strong>₹${parseFloat(amount).toLocaleString('en-IN')}</strong> to NayePankh Foundation.</p>
        <div style="background-color: #F0F9FF; border: 1px solid #BAE6FD; padding: 15px; border-radius: 6px; margin: 20px 0;">
          <p style="margin: 4px 0;"><strong>Transaction ID:</strong> ${transactionId}</p>
          <p style="margin: 4px 0;"><strong>Amount:</strong> ₹${parseFloat(amount).toLocaleString('en-IN')}</p>
          <p style="margin: 4px 0;"><strong>Date:</strong> ${new Date(donation.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}</p>
          ${panNumber ? `<p style="margin: 4px 0;"><strong>PAN Number (for 80G):</strong> ${panNumber}</p>` : ''}
        </div>
        <p>Your support helps us fund our education, food, clothing, and sanitary distribution drives. A government tax exemption receipt (80G certificate) will be issued and sent to you shortly if PAN was provided.</p>
        <p>Together, we are making a real difference!</p>
        <hr style="border: 0; border-top: 1px solid #E2E8F0; margin: 20px 0;" />
        <p style="font-size: 14px; font-weight: bold; color: #0369A1;">NayePankh Foundation</p>
      </div>
    `;

    await sendEmail({
      to: donorEmail,
      subject: `Donation Confirmation - ₹${amount} Received`,
      html: emailHtml,
      text: `Thank you ${donorName}! We received your donation of ₹${amount}. Transaction ID: ${transactionId}`,
    });

    return res.status(201).json({
      message: 'Donation recorded successfully. Confirmation email sent!',
      donation,
    });
  } catch (error) {
    console.error('Create Donation error:', error);
    return res.status(500).json({ message: 'Internal server error.' });
  }
};

export const getDonations = async (req, res) => {
  try {
    const { status, search, startDate, endDate, page = 1, limit = 10 } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);
    const take = parseInt(limit);

    const where = {};

    if (status) {
      where.status = status;
    }

    if (search) {
      where.OR = [
        { donorName: { contains: search } },
        { donorEmail: { contains: search } },
        { transactionId: { contains: search } },
      ];
    }

    if (startDate || endDate) {
      where.createdAt = {};
      if (startDate) {
        where.createdAt.gte = new Date(startDate);
      }
      if (endDate) {
        where.createdAt.lte = new Date(endDate);
      }
    }

    const donations = await prisma.donation.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip,
      take,
    });

    const totalItems = await prisma.donation.count({ where });

    return res.status(200).json({
      donations,
      pagination: {
        totalItems,
        currentPage: parseInt(page),
        totalPages: Math.ceil(totalItems / limit),
      },
    });
  } catch (error) {
    console.error('Get All Donations error:', error);
    return res.status(500).json({ message: 'Internal server error.' });
  }
};

export const getMyDonations = async (req, res) => {
  try {
    const donations = await prisma.donation.findMany({
      where: { userId: req.user.id },
      orderBy: { createdAt: 'desc' },
    });

    return res.status(200).json({ donations });
  } catch (error) {
    console.error('Get My Donations error:', error);
    return res.status(500).json({ message: 'Internal server error.' });
  }
};
