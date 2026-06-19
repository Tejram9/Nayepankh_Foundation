import prisma from '../utils/db.js';

export const getGalleryPhotos = async (req, res) => {
  try {
    const { category } = req.query;
    const where = {};

    if (category && category !== 'All') {
      where.category = category;
    }

    const photos = await prisma.galleryPhoto.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });

    return res.status(200).json({ photos });
  } catch (error) {
    console.error('Get Gallery Photos error:', error);
    return res.status(500).json({ message: 'Internal server error.' });
  }
};

export const addGalleryPhoto = async (req, res) => {
  try {
    const { url, category, caption } = req.body;
    const adminId = req.user.id;

    let photoUrl = url;

    // Support file uploads if a file was provided via multer
    if (req.file) {
      photoUrl = `/uploads/${req.file.filename}`;
    }

    if (!photoUrl || !category) {
      return res.status(400).json({ message: 'Photo image or URL and category are required.' });
    }

    const photo = await prisma.galleryPhoto.create({
      data: {
        url: photoUrl,
        category,
        caption: caption || null,
        uploadedBy: adminId,
      },
    });

    return res.status(201).json({
      message: 'Photo uploaded to gallery successfully!',
      photo,
    });
  } catch (error) {
    console.error('Add Gallery Photo error:', error);
    return res.status(500).json({ message: 'Internal server error.' });
  }
};

export const deleteGalleryPhoto = async (req, res) => {
  try {
    const { id } = req.params;

    const photo = await prisma.galleryPhoto.findUnique({ where: { id } });
    if (!photo) {
      return res.status(404).json({ message: 'Gallery photo not found.' });
    }

    await prisma.galleryPhoto.delete({ where: { id } });
    return res.status(200).json({ message: 'Photo deleted from gallery successfully.' });
  } catch (error) {
    console.error('Delete Gallery Photo error:', error);
    return res.status(500).json({ message: 'Internal server error.' });
  }
};
