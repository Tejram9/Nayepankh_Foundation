import prisma from '../utils/db.js';
import { sendEmail } from '../utils/mail.js';

export const applyInternship = async (req, res) => {
  try {
    const { roleApplied, submissionType, submissionLink, message } = req.body;
    const userId = req.user.id;

    if (!roleApplied || !submissionType || !submissionLink) {
      return res.status(400).json({ message: 'Role, submission type, and link are required.' });
    }

    // Check if user already has an active application
    const existing = await prisma.internshipApplication.findFirst({
      where: {
        userId,
        status: { in: ['pending', 'reviewing', 'selected'] },
      },
    });

    if (existing) {
      return res.status(400).json({
        message: `You already have an active application for '${existing.roleApplied}' with status: ${existing.status}.`,
      });
    }

    const application = await prisma.internshipApplication.create({
      data: {
        userId,
        roleApplied,
        submissionType,
        submissionLink,
        message: message || null,
        status: 'pending',
      },
    });

    return res.status(201).json({
      message: 'Internship application submitted successfully!',
      application,
    });
  } catch (error) {
    console.error('Apply Internship error:', error);
    return res.status(500).json({ message: 'Internal server error.' });
  }
};

export const getInternships = async (req, res) => {
  try {
    const { status } = req.query;
    const where = {};

    if (status && status !== 'All') {
      where.status = status;
    }

    const applications = await prisma.internshipApplication.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      include: {
        user: {
          select: { name: true, email: true, phone: true, city: true },
        },
      },
    });

    return res.status(200).json({ applications });
  } catch (error) {
    console.error('Get All Internships error:', error);
    return res.status(500).json({ message: 'Internal server error.' });
  }
};

export const getMyInternshipStatus = async (req, res) => {
  try {
    const application = await prisma.internshipApplication.findFirst({
      where: { userId: req.user.id },
      orderBy: { createdAt: 'desc' },
    });

    return res.status(200).json({ application });
  } catch (error) {
    console.error('Get My Internship Status error:', error);
    return res.status(500).json({ message: 'Internal server error.' });
  }
};

export const updateInternshipStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body; // pending, reviewing, selected, rejected (or from UI: Under Review, Shortlisted, Selected, Rejected)

    if (!status) {
      return res.status(400).json({ message: 'Status is required.' });
    }

    const application = await prisma.internshipApplication.findUnique({
      where: { id },
      include: {
        user: { select: { name: true, email: true } },
      },
    });

    if (!application) {
      return res.status(404).json({ message: 'Internship application not found.' });
    }

    const updated = await prisma.internshipApplication.update({
      where: { id },
      data: { status },
    });

    // Send status update notification email
    let statusThemeColor = '#64748B'; // gray
    let statusGreeting = 'Application Update';
    let statusMessage = `Your application for the ${application.roleApplied} internship is now: **${status.toUpperCase()}**.`;

    if (status === 'selected' || status === 'shortlisted') {
      statusThemeColor = '#16A34A'; // green
      statusGreeting = 'Congratulations! 🎉';
      statusMessage = `We are pleased to inform you that you have been **${status.toUpperCase()}** for the **${application.roleApplied}** internship role at NayePankh Foundation! Our team will reach out with the onboarding details.`;
    } else if (status === 'rejected') {
      statusThemeColor = '#DC2626'; // red
      statusGreeting = 'Internship Update';
      statusMessage = `Thank you for applying for the **${application.roleApplied}** internship. Unfortunately, we will not be moving forward with your application at this time. We wish you the best in your future endeavors.`;
    } else if (status === 'reviewing' || status === 'under review') {
      statusThemeColor = '#0369A1'; // sky blue
      statusMessage = `Your application for **${application.roleApplied}** is currently under review by our onboarding team. We will keep you updated.`;
    }

    const emailHtml = `
      <div style="font-family: Inter, sans-serif; padding: 20px; color: #1E3A5F;">
        <h2 style="color: ${statusThemeColor};">${statusGreeting}</h2>
        <p>Dear ${application.user.name},</p>
        <p>${statusMessage}</p>
        <p>You can check the detailed status of your application at any time by logging into your volunteer dashboard.</p>
        <hr style="border: 0; border-top: 1px solid #E2E8F0; margin: 20px 0;" />
        <p style="font-size: 14px; font-weight: bold; color: #0369A1;">NayePankh Foundation HR Team</p>
      </div>
    `;

    await sendEmail({
      to: application.user.email,
      subject: `NayePankh Internship Update: ${application.roleApplied}`,
      html: emailHtml,
      text: `Hello ${application.user.name}, your application status for ${application.roleApplied} is now ${status}.`,
    });

    return res.status(200).json({
      message: 'Application status updated successfully. Notification email sent!',
      application: updated,
    });
  } catch (error) {
    console.error('Update Internship Status error:', error);
    return res.status(500).json({ message: 'Internal server error.' });
  }
};
