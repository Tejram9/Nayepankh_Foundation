import jwt from 'jsonwebtoken';
import prisma from '../utils/db.js';

const JWT_SECRET = process.env.JWT_SECRET || 'nayepankh_super_secret_jwt_key_2026';

export const authenticate = async (req, res, next) => {
  try {
    let token = req.cookies.token;
    
    // Fallback to Authorization header if cookie is missing
    if (!token && req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
      token = req.headers.authorization.split(' ')[1];
    }
    
    if (!token) {
      return res.status(401).json({ message: 'Authentication required. Please log in.' });
    }
    
    const decoded = jwt.verify(token, JWT_SECRET);
    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        isVerified: true,
        isActive: true,
      }
    });
    
    if (!user) {
      return res.status(401).json({ message: 'User not found.' });
    }
    
    if (!user.isActive) {
      return res.status(403).json({ message: 'Your account has been deactivated.' });
    }
    
    req.user = user;
    next();
  } catch (error) {
    console.error('Auth Middleware Error:', error);
    return res.status(401).json({ message: 'Invalid or expired token. Please log in again.' });
  }
};

export const requireRole = (roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: 'Authentication required.' });
    }
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Unauthorized. Insufficient permissions.' });
    }
    next();
  };
};
