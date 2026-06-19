import express from 'express';
import { authenticate, requireRole } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';

// Controllers
import * as authController from '../controllers/auth.js';
import * as userController from '../controllers/users.js';
import * as donationController from '../controllers/donations.js';
import * as eventController from '../controllers/events.js';
import * as blogController from '../controllers/blog.js';
import * as certificateController from '../controllers/certificates.js';
import * as internshipController from '../controllers/internships.js';
import * as galleryController from '../controllers/gallery.js';
import * as contactController from '../controllers/contact.js';
import * as settingsController from '../controllers/settings.js';

const router = express.Router();

// ==========================================
// Auth Routes
// ==========================================
router.post('/auth/register', authController.register);
router.post('/auth/login', authController.login);
router.post('/auth/logout', authController.logout);
router.get('/auth/verify-email/:token', authController.verifyEmail);
router.post('/auth/forgot-password', authController.forgotPassword);
router.post('/auth/reset-password/:token', authController.resetPassword);
router.get('/auth/me', authenticate, authController.me);

// ==========================================
// Users Routes
// ==========================================
router.get('/users', authenticate, requireRole(['admin']), userController.getUsers);
router.get('/users/:id', authenticate, userController.getUser);
router.put('/users/:id', authenticate, userController.updateProfile);
router.post('/users/:id/upload-photo', authenticate, upload.single('profilePhoto'), userController.uploadPhoto);
router.put('/users/:id/status', authenticate, requireRole(['admin']), userController.toggleUserStatus);
router.delete('/users/:id', authenticate, requireRole(['admin']), userController.deleteUser);

// ==========================================
// Donations Routes
// ==========================================
router.post('/donations', (req, res, next) => {
  // Optional auth: try to authenticate, but allow guest access if not logged in
  authenticate(req, res, () => {
    next();
  });
}, donationController.createDonation);
router.get('/donations', authenticate, requireRole(['admin']), donationController.getDonations);
router.get('/donations/my', authenticate, requireRole(['volunteer']), donationController.getMyDonations);

// ==========================================
// Events Routes
// ==========================================
router.get('/events', eventController.getEvents);
router.post('/events', authenticate, requireRole(['admin']), eventController.createEvent);
router.put('/events/:id', authenticate, requireRole(['admin']), eventController.updateEvent);
router.delete('/events/:id', authenticate, requireRole(['admin']), eventController.deleteEvent);
router.post('/events/:id/register', authenticate, eventController.registerForEvent);

// ==========================================
// Blog Routes
// ==========================================
router.get('/blog', (req, res, next) => {
  // Optional auth: let admins view drafts, volunteers/guests only see published
  authenticate(req, res, () => {
    next();
  });
}, blogController.getBlogPosts);
router.get('/blog/:slug', blogController.getBlogPostBySlug);
router.post('/blog', authenticate, requireRole(['admin']), blogController.createBlogPost);
router.put('/blog/:id', authenticate, requireRole(['admin']), blogController.updateBlogPost);
router.delete('/blog/:id', authenticate, requireRole(['admin']), blogController.deleteBlogPost);

// ==========================================
// Certificates Routes
// ==========================================
router.get('/certificates/my', authenticate, certificateController.getMyCertificates);
router.post('/certificates', authenticate, requireRole(['admin']), certificateController.issueCertificate);
router.get('/certificates', authenticate, requireRole(['admin']), certificateController.getAllCertificates);

// ==========================================
// Internships Routes
// ==========================================
router.post('/internships/apply', authenticate, internshipController.applyInternship);
router.get('/internships', authenticate, requireRole(['admin']), internshipController.getInternships);
router.get('/internships/my', authenticate, internshipController.getMyInternshipStatus);
router.put('/internships/:id/status', authenticate, requireRole(['admin']), internshipController.updateInternshipStatus);

// ==========================================
// Gallery Routes
// ==========================================
router.get('/gallery', galleryController.getGalleryPhotos);
router.post('/gallery', authenticate, requireRole(['admin']), upload.single('photo'), galleryController.addGalleryPhoto);
router.delete('/gallery/:id', authenticate, requireRole(['admin']), galleryController.deleteGalleryPhoto);

// ==========================================
// Contact Routes
// ==========================================
router.post('/contact', contactController.createContactMessage);
router.get('/contact', authenticate, requireRole(['admin']), contactController.getContactMessages);
router.put('/contact/:id/read', authenticate, requireRole(['admin']), contactController.markMessageAsRead);

// ==========================================
// Site Settings Routes
// ==========================================
router.get('/settings', settingsController.getSettings);
router.put('/settings', authenticate, requireRole(['admin']), settingsController.updateSettings);

export default router;
