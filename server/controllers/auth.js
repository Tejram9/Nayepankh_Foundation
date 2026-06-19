import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import prisma from '../utils/db.js';
import { sendEmail } from '../utils/mail.js';

const JWT_SECRET = process.env.JWT_SECRET || 'nayepankh_super_secret_jwt_key_2026';
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173';

export const register = async (req, res) => {
  try {
    const { name, email, phone, city, password, skills } = req.body;

    if (!name || !email || !phone || !city || !password) {
      return res.status(400).json({ message: 'All required fields must be provided.' });
    }

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: 'Email is already registered.' });
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 12);
    
    // Generate email verification token
    const verificationToken = crypto.randomBytes(32).toString('hex');

    // Create user (serialize skills to JSON array string)
    const skillsJson = JSON.stringify(skills || []);
    const user = await prisma.user.create({
      data: {
        name,
        email,
        phone,
        city,
        passwordHash,
        skills: skillsJson,
        role: 'volunteer',
        isVerified: false,
        isActive: true,
        verificationToken,
      },
    });

    // Send verification email
    const verifyLink = `${CLIENT_URL}/verify-email/${verificationToken}`;
    const emailHtml = `
      <div style="font-family: Inter, sans-serif; padding: 20px; color: #1E3A5F;">
        <h2 style="color: #0369A1;">Welcome to NayePankh Foundation, ${name}!</h2>
        <p>Thank you for registering as a volunteer. To activate your account and start your journey, please verify your email address.</p>
        <p style="margin: 25px 0;">
          <a href="${verifyLink}" style="background-color: #EA580C; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold; display: inline-block;">Verify Email Address</a>
        </p>
        <p>If the button above does not work, copy and paste this link into your browser:</p>
        <p style="word-break: break-all; color: #0369A1;">${verifyLink}</p>
        <hr style="border: 0; border-top: 1px solid #E2E8F0; margin: 20px 0;" />
        <p style="font-size: 12px; color: #64748B;">This is an automated email, please do not reply. If you did not register for NayePankh, please ignore this email.</p>
      </div>
    `;

    await sendEmail({
      to: email,
      subject: 'Verify your NayePankh Account',
      html: emailHtml,
      text: `Hello ${name}, verify your NayePankh account by visiting: ${verifyLink}`,
    });

    return res.status(201).json({
      message: 'Registration successful! Please check your email to verify your account.',
      userId: user.id,
    });
  } catch (error) {
    console.error('Registration error:', error);
    return res.status(500).json({ message: 'Internal server error.' });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return res.status(400).json({ message: 'Invalid email or password.' });
    }

    if (!user.isActive) {
      return res.status(403).json({ message: 'Your account has been deactivated. Please contact support.' });
    }

    // Verify password
    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid email or password.' });
    }

    // Check if verified
    if (!user.isVerified) {
      return res.status(403).json({ message: 'Please verify your email before logging in.' });
    }

    // Generate JWT
    const token = jwt.sign({ userId: user.id, role: user.role }, JWT_SECRET, {
      expiresIn: '7d',
    });

    // Set cookie
    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      sameSite: 'lax',
    });

    const parsedSkills = JSON.parse(user.skills || '[]');
    return res.status(200).json({
      message: 'Login successful!',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        city: user.city,
        role: user.role,
        skills: parsedSkills,
        profilePhoto: user.profilePhoto,
        bio: user.bio,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({ message: 'Internal server error.' });
  }
};

export const logout = async (req, res) => {
  try {
    res.clearCookie('token', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
    });
    return res.status(200).json({ message: 'Logged out successfully.' });
  } catch (error) {
    console.error('Logout error:', error);
    return res.status(500).json({ message: 'Internal server error.' });
  }
};

export const verifyEmail = async (req, res) => {
  try {
    const { token } = req.params;

    const user = await prisma.user.findFirst({
      where: { verificationToken: token },
    });

    if (!user) {
      return res.status(400).json({ message: 'Invalid or expired verification link.' });
    }

    await prisma.user.update({
      where: { id: user.id },
      data: {
        isVerified: true,
        verificationToken: null,
      },
    });

    return res.status(200).json({ message: 'Email verified successfully! You can now log in.' });
  } catch (error) {
    console.error('Verify Email error:', error);
    return res.status(500).json({ message: 'Internal server error.' });
  }
};

export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: 'Email address is required.' });
    }

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      // Return success anyway for security reasons (don't leak registered emails)
      return res.status(200).json({ message: 'If the email exists, a password reset link has been sent.' });
    }

    // Create reset token
    const resetToken = crypto.randomBytes(32).toString('hex');
    const resetTokenExpiry = new Date(Date.now() + 60 * 60 * 1000); // 1 hour

    await prisma.user.update({
      where: { id: user.id },
      data: {
        resetToken,
        resetTokenExpiry,
      },
    });

    const resetLink = `${CLIENT_URL}/reset-password/${resetToken}`;
    const emailHtml = `
      <div style="font-family: Inter, sans-serif; padding: 20px; color: #1E3A5F;">
        <h2 style="color: #0369A1;">Reset your Password</h2>
        <p>You requested to reset your password. Click the link below to set a new password. This link expires in 1 hour.</p>
        <p style="margin: 25px 0;">
          <a href="${resetLink}" style="background-color: #EA580C; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold; display: inline-block;">Reset Password</a>
        </p>
        <p>If the button above does not work, copy and paste this link into your browser:</p>
        <p style="word-break: break-all; color: #0369A1;">${resetLink}</p>
        <hr style="border: 0; border-top: 1px solid #E2E8F0; margin: 20px 0;" />
        <p style="font-size: 12px; color: #64748B;">If you did not request this, you can safely ignore this email.</p>
      </div>
    `;

    await sendEmail({
      to: email,
      subject: 'Reset your NayePankh Password',
      html: emailHtml,
      text: `Reset your password by visiting: ${resetLink}`,
    });

    return res.status(200).json({ message: 'Reset link sent to your email.' });
  } catch (error) {
    console.error('Forgot Password error:', error);
    return res.status(500).json({ message: 'Internal server error.' });
  }
};

export const resetPassword = async (req, res) => {
  try {
    const { token } = req.params;
    const { newPassword } = req.body;

    if (!newPassword || newPassword.length < 8) {
      return res.status(400).json({ message: 'Password must be at least 8 characters long.' });
    }

    const user = await prisma.user.findFirst({
      where: {
        resetToken: token,
        resetTokenExpiry: {
          gt: new Date(),
        },
      },
    });

    if (!user) {
      return res.status(400).json({ message: 'Invalid or expired reset token.' });
    }

    const passwordHash = await bcrypt.hash(newPassword, 12);

    await prisma.user.update({
      where: { id: user.id },
      data: {
        passwordHash,
        resetToken: null,
        resetTokenExpiry: null,
      },
    });

    return res.status(200).json({ message: 'Password reset successful! You can now log in.' });
  } catch (error) {
    console.error('Reset Password error:', error);
    return res.status(500).json({ message: 'Internal server error.' });
  }
};

export const me = async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        city: true,
        skills: true,
        role: true,
        profilePhoto: true,
        bio: true,
      },
    });

    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    const parsedSkills = JSON.parse(user.skills || '[]');
    return res.status(200).json({
      user: {
        ...user,
        skills: parsedSkills,
      },
    });
  } catch (error) {
    console.error('Get Me error:', error);
    return res.status(500).json({ message: 'Internal server error.' });
  }
};
