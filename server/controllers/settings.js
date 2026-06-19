import prisma from '../utils/db.js';

export const getSettings = async (req, res) => {
  try {
    const settings = await prisma.siteSettings.findMany();
    // Convert array of {key, value} to a single object { [key]: value }
    const settingsObj = settings.reduce((acc, curr) => {
      acc[curr.key] = curr.value;
      return acc;
    }, {});

    return res.status(200).json({ settings: settingsObj });
  } catch (error) {
    console.error('Get Settings error:', error);
    return res.status(500).json({ message: 'Internal server error.' });
  }
};

export const updateSettings = async (req, res) => {
  try {
    const { settings } = req.body; // Expects an object { key: value, ... }

    if (!settings || typeof settings !== 'object') {
      return res.status(400).json({ message: 'Settings object is required.' });
    }

    const updatePromises = Object.entries(settings).map(([key, value]) => {
      return prisma.siteSettings.upsert({
        where: { key },
        update: { value: String(value) },
        create: { key, value: String(value) },
      });
    });

    await Promise.all(updatePromises);

    return res.status(200).json({ message: 'Site settings updated successfully!' });
  } catch (error) {
    console.error('Update Settings error:', error);
    return res.status(500).json({ message: 'Internal server error.' });
  }
};
