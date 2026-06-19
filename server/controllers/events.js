import prisma from '../utils/db.js';

export const getEvents = async (req, res) => {
  try {
    const { city, status } = req.query;
    const where = {};

    if (city) {
      where.city = city;
    }

    if (status) {
      where.status = status;
    }

    const events = await prisma.event.findMany({
      where,
      orderBy: { date: 'asc' }, // Order chronologically
      include: {
        _count: {
          select: { registrations: true },
        },
      },
    });

    return res.status(200).json({ events });
  } catch (error) {
    console.error('Get Events error:', error);
    return res.status(500).json({ message: 'Internal server error.' });
  }
};

export const createEvent = async (req, res) => {
  try {
    const { title, description, date, time, location, city, maxVolunteers, imageUrl } = req.body;

    if (!title || !description || !date || !time || !location || !city || !maxVolunteers) {
      return res.status(400).json({ message: 'All required fields must be provided.' });
    }

    const event = await prisma.event.create({
      data: {
        title,
        description,
        date,
        time,
        location,
        city,
        maxVolunteers: parseInt(maxVolunteers),
        imageUrl: imageUrl || null,
        status: 'upcoming',
      },
    });

    return res.status(201).json({
      message: 'Event created successfully!',
      event,
    });
  } catch (error) {
    console.error('Create Event error:', error);
    return res.status(500).json({ message: 'Internal server error.' });
  }
};

export const updateEvent = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, date, time, location, city, maxVolunteers, imageUrl, status } = req.body;

    const event = await prisma.event.findUnique({ where: { id } });
    if (!event) {
      return res.status(404).json({ message: 'Event not found.' });
    }

    const updated = await prisma.event.update({
      where: { id },
      data: {
        title,
        description,
        date,
        time,
        location,
        city,
        maxVolunteers: maxVolunteers ? parseInt(maxVolunteers) : undefined,
        imageUrl,
        status,
      },
    });

    return res.status(200).json({
      message: 'Event updated successfully!',
      event: updated,
    });
  } catch (error) {
    console.error('Update Event error:', error);
    return res.status(500).json({ message: 'Internal server error.' });
  }
};

export const deleteEvent = async (req, res) => {
  try {
    const { id } = req.params;

    const event = await prisma.event.findUnique({ where: { id } });
    if (!event) {
      return res.status(404).json({ message: 'Event not found.' });
    }

    await prisma.event.delete({ where: { id } });
    return res.status(200).json({ message: 'Event deleted successfully.' });
  } catch (error) {
    console.error('Delete Event error:', error);
    return res.status(500).json({ message: 'Internal server error.' });
  }
};

export const registerForEvent = async (req, res) => {
  try {
    const { id } = req.params; // eventId
    const userId = req.user.id;

    // Check if event exists
    const event = await prisma.event.findUnique({
      where: { id },
      include: {
        registrations: true,
      },
    });

    if (!event) {
      return res.status(404).json({ message: 'Event not found.' });
    }

    if (event.status !== 'upcoming') {
      return res.status(400).json({ message: 'Cannot register for a completed or cancelled event.' });
    }

    // Check if already registered
    const isAlreadyRegistered = event.registrations.some((r) => r.userId === userId);
    if (isAlreadyRegistered) {
      return res.status(400).json({ message: 'You are already registered for this event.' });
    }

    // Check capacity
    if (event.registrations.length >= event.maxVolunteers) {
      return res.status(400).json({ message: 'Event is already full.' });
    }

    const registration = await prisma.eventRegistration.create({
      data: {
        eventId: id,
        userId,
        hours: 0,
        status: 'pending',
      },
    });

    return res.status(201).json({
      message: 'Successfully registered for this event!',
      registration,
    });
  } catch (error) {
    console.error('Register for Event error:', error);
    return res.status(500).json({ message: 'Internal server error.' });
  }
};
