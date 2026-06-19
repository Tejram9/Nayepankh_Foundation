import prisma from '../utils/db.js';
import { sendEmail } from '../utils/mail.js';

export const getMyCertificates = async (req, res) => {
  try {
    const certificates = await prisma.certificate.findMany({
      where: { userId: req.user.id },
      orderBy: { createdAt: 'desc' },
      include: {
        admin: {
          select: { name: true },
        },
      },
    });

    return res.status(200).json({ certificates });
  } catch (error) {
    console.error('Get My Certificates error:', error);
    return res.status(500).json({ message: 'Internal server error.' });
  }
};

export const issueCertificate = async (req, res) => {
  try {
    const { userId, type, startDate, endDate } = req.body;
    const adminId = req.user.id; // Issued by Admin

    if (!userId || !type || !startDate || !endDate) {
      return res.status(400).json({ message: 'All certificate fields are required.' });
    }

    // Check if user exists
    const volunteer = await prisma.user.findUnique({ where: { id: userId } });
    if (!volunteer) {
      return res.status(404).json({ message: 'Volunteer user not found.' });
    }

    const certificateId = 'CERT' + Math.floor(100000 + Math.random() * 900000);
    // Dynamic verification url
    const certificateUrl = `/verify-certificate/${certificateId}`;

    const certificate = await prisma.certificate.create({
      data: {
        id: certificateId,
        userId,
        type,
        issuedBy: adminId,
        startDate,
        endDate,
        certificateUrl,
      },
    });

    // Send email with congratulations
    const emailHtml = `
      <div style="font-family: Inter, sans-serif; padding: 20px; color: #1E3A5F;">
        <h2 style="color: #0369A1;">Congratulations, ${volunteer.name}! 🎓</h2>
        <p>NayePankh Foundation is proud to issue you a certificate of recognition for your services.</p>
        <div style="background-color: #F0F9FF; border-left: 4px solid #0369A1; padding: 15px; margin: 20px 0; border-radius: 0 6px 6px 0;">
          <p style="margin: 4px 0;"><strong>Certificate Type:</strong> ${type === 'internship' ? 'Internship Completion' : 'Volunteer Service'}</p>
          <p style="margin: 4px 0;"><strong>Duration:</strong> ${startDate} to ${endDate}</p>
          <p style="margin: 4px 0;"><strong>Certificate ID:</strong> ${certificateId}</p>
        </div>
        <p>Your dedication and effort have helped shape a brighter future for the underprivileged. You can view, download, or print your certificate directly from your dashboard.</p>
        <hr style="border: 0; border-top: 1px solid #E2E8F0; margin: 20px 0;" />
        <p style="font-size: 14px; font-weight: bold; color: #0369A1;">NayePankh Foundation Team</p>
      </div>
    `;

    await sendEmail({
      to: volunteer.email,
      subject: `NayePankh Foundation Certificate Issued - ${type === 'internship' ? 'Internship' : 'Volunteer'}`,
      html: emailHtml,
      text: `Congratulations ${volunteer.name}! Your ${type} certificate has been issued. ID: ${certificateId}`,
    });

    return res.status(201).json({
      message: 'Certificate issued successfully and notification email sent!',
      certificate,
    });
  } catch (error) {
    console.error('Issue Certificate error:', error);
    return res.status(500).json({ message: 'Internal server error.' });
  }
};

export const getAllCertificates = async (req, res) => {
  try {
    const certificates = await prisma.certificate.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        user: {
          select: { name: true, email: true },
        },
        admin: {
          select: { name: true },
        },
      },
    });

    return res.status(200).json({ certificates });
  } catch (error) {
    console.error('Get All Certificates error:', error);
    return res.status(500).json({ message: 'Internal server error.' });
  }
};
