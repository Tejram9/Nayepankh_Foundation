import bcrypt from 'bcryptjs';
import prisma from '../utils/db.js';

export const getUsers = async (req, res) => {
  try {
    const { search, city, skills, status, page = 1, limit = 10 } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);
    const take = parseInt(limit);

    // Build Prisma query filters
    const where = {
      role: 'volunteer',
    };

    if (search) {
      where.OR = [
        { name: { contains: search } },
        { email: { contains: search } },
      ];
    }

    if (city) {
      where.city = city;
    }

    if (status) {
      where.isActive = status === 'active';
    }

    const allVolunteers = await prisma.user.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });

    // Handle skills filtering in memory because skills are stored as stringified JSON in SQLite
    let filteredVolunteers = allVolunteers;
    if (skills) {
      const skillsToFilter = Array.isArray(skills) ? skills : [skills];
      filteredVolunteers = allVolunteers.filter((user) => {
        try {
          const userSkills = JSON.parse(user.skills || '[]');
          return skillsToFilter.every((s) => userSkills.includes(s));
        } catch {
          return false;
        }
      });
    }

    // Paginate in memory after filtering
    const totalItems = filteredVolunteers.length;
    const paginatedVolunteers = filteredVolunteers.slice(skip, skip + take).map((user) => {
      const parsedSkills = JSON.parse(user.skills || '[]');
      return {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        city: user.city,
        role: user.role,
        skills: parsedSkills,
        isActive: user.isActive,
        isVerified: user.isVerified,
        createdAt: user.createdAt,
        bio: user.bio,
        profilePhoto: user.profilePhoto,
      };
    });

    return res.status(200).json({
      volunteers: paginatedVolunteers,
      pagination: {
        totalItems,
        currentPage: parseInt(page),
        totalPages: Math.ceil(totalItems / limit),
      },
    });
  } catch (error) {
    console.error('Get Users error:', error);
    return res.status(500).json({ message: 'Internal server error.' });
  }
};

export const getUser = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await prisma.user.findUnique({
      where: { id },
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
        isActive: true,
        isVerified: true,
        createdAt: true,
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
    console.error('Get User error:', error);
    return res.status(500).json({ message: 'Internal server error.' });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, phone, city, skills, bio, oldPassword, newPassword } = req.body;

    // Route guard: user can only edit their own profile unless they are an admin
    if (req.user.role !== 'admin' && req.user.id !== id) {
      return res.status(403).json({ message: 'Unauthorized profile update.' });
    }

    const user = await prisma.user.findUnique({ where: { id } });
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    const updateData = {};
    if (name) updateData.name = name;
    if (phone) updateData.phone = phone;
    if (city) updateData.city = city;
    if (skills) updateData.skills = JSON.stringify(skills);
    if (bio !== undefined) updateData.bio = bio;

    // Password change
    if (oldPassword && newPassword) {
      if (newPassword.length < 8) {
        return res.status(400).json({ message: 'New password must be at least 8 characters long.' });
      }

      const isMatch = await bcrypt.compare(oldPassword, user.passwordHash);
      if (!isMatch) {
        return res.status(400).json({ message: 'Incorrect current password.' });
      }

      updateData.passwordHash = await bcrypt.hash(newPassword, 12);
    }

    const updatedUser = await prisma.user.update({
      where: { id },
      data: updateData,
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

    const parsedSkills = JSON.parse(updatedUser.skills || '[]');
    return res.status(200).json({
      message: 'Profile updated successfully!',
      user: {
        ...updatedUser,
        skills: parsedSkills,
      },
    });
  } catch (error) {
    console.error('Update Profile error:', error);
    return res.status(500).json({ message: 'Internal server error.' });
  }
};

export const uploadPhoto = async (req, res) => {
  try {
    const { id } = req.params;

    if (req.user.role !== 'admin' && req.user.id !== id) {
      return res.status(403).json({ message: 'Unauthorized photo upload.' });
    }

    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded.' });
    }

    const profilePhotoUrl = `/uploads/${req.file.filename}`;

    await prisma.user.update({
      where: { id },
      data: {
        profilePhoto: profilePhotoUrl,
      },
    });

    return res.status(200).json({
      message: 'Profile photo uploaded successfully!',
      profilePhoto: profilePhotoUrl,
    });
  } catch (error) {
    console.error('Upload Photo error:', error);
    return res.status(500).json({ message: 'Internal server error.' });
  }
};

export const toggleUserStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { isActive } = req.body;

    const user = await prisma.user.findUnique({ where: { id } });
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    await prisma.user.update({
      where: { id },
      data: {
        isActive: isActive,
      },
    });

    const statusText = isActive ? 'activated' : 'deactivated';
    return res.status(200).json({ message: `User account successfully ${statusText}.` });
  } catch (error) {
    console.error('Toggle User Status error:', error);
    return res.status(500).json({ message: 'Internal server error.' });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await prisma.user.findUnique({ where: { id } });
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    await prisma.user.delete({ where: { id } });
    return res.status(200).json({ message: 'User deleted successfully.' });
  } catch (error) {
    console.error('Delete User error:', error);
    return res.status(500).json({ message: 'Internal server error.' });
  }
};
