import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Clearing existing database records...');
  await prisma.siteSettings.deleteMany({});
  await prisma.contactMessage.deleteMany({});
  await prisma.galleryPhoto.deleteMany({});
  await prisma.internshipApplication.deleteMany({});
  await prisma.certificate.deleteMany({});
  await prisma.blogPost.deleteMany({});
  await prisma.eventRegistration.deleteMany({});
  await prisma.event.deleteMany({});
  await prisma.donation.deleteMany({});
  await prisma.user.deleteMany({});

  console.log('Seeding administrative and volunteer users...');
  
  // Hashed passwords
  const adminPasswordHash = await bcrypt.hash('Admin@123', 12);
  const volunteerPasswordHash = await bcrypt.hash('Volunteer@123', 12);

  // 1 Admin
  const admin = await prisma.user.create({
    data: {
      name: 'Super Admin',
      email: 'admin@nayepankh.com',
      passwordHash: adminPasswordHash,
      phone: '+91 99999 99999',
      city: 'Kanpur',
      skills: JSON.stringify(['Management', 'Social Media']),
      role: 'admin',
      isVerified: true,
      bio: 'Administrator of NayePankh Foundation.',
    },
  });

  // 5 Volunteers
  const volunteerCities = ['Kanpur', 'Ghaziabad', 'Delhi', 'Mumbai', 'Kanpur'];
  const volunteerSkills = [
    ['Teaching', 'Management'],
    ['Design', 'Social Media'],
    ['Coding', 'Design'],
    ['Photography', 'Social Media'],
    ['Teaching', 'Photography'],
  ];

  const volunteers = [];
  for (let i = 1; i <= 5; i++) {
    const vol = await prisma.user.create({
      data: {
        name: `Volunteer ${i}`,
        email: `volunteer${i}@nayepankh.com`,
        passwordHash: volunteerPasswordHash,
        phone: `+91 98765 4321${i}`,
        city: volunteerCities[i - 1],
        skills: JSON.stringify(volunteerSkills[i - 1]),
        role: 'volunteer',
        isVerified: true,
        bio: `This is a sample bio for Volunteer ${i}. Passionate about social service.`,
      },
    });
    volunteers.push(vol);
  }

  console.log('Seeding blog posts...');
  const blogPosts = [
    {
      title: 'Our Clean and Green Drive in Kanpur',
      slug: 'clean-and-green-drive-kanpur',
      category: 'Events',
      content: 'Today NayePankh Foundation conducted a cleanliness and tree-planting drive in Kanpur. Over 50 volunteers joined hands to plant 200 saplings in the local community parks. Cleanliness and environmental conservation are key pillars of our development approach.',
      thumbnailUrl: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=600&auto=format&fit=crop',
      status: 'published',
      metaDescription: 'Read about NayePankh clean and green initiative in Kanpur.',
      authorId: admin.id,
    },
    {
      title: 'Bridging the Educational Gap for Underprivileged Children',
      slug: 'bridging-educational-gap-children',
      category: 'Success Stories',
      content: 'Education is the most powerful tool to change the world. NayePankh has initiated free weekend classes for children in rural communities. We are currently teaching basic mathematics, sciences, and english communication to over 150 children.',
      thumbnailUrl: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=600&auto=format&fit=crop',
      status: 'published',
      metaDescription: 'NayePankh Foundation free weekend class programs.',
      authorId: admin.id,
    },
    {
      title: 'Announcing our Annual Sanitary Pad Distribution Drive',
      slug: 'annual-sanitary-pad-drive-2026',
      category: 'Announcements',
      content: 'Menstrual health is a fundamental right. On the upcoming World Menstrual Hygiene Day, NayePankh Foundation will launch a mega sanitary pad drive across 10 cities. Our goal is to distribute over 10,000 biodegradable sanitary napkins and spread awareness.',
      thumbnailUrl: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=600&auto=format&fit=crop',
      status: 'published',
      metaDescription: 'Annual sanitary drive announcement by NayePankh.',
      authorId: admin.id,
    },
  ];

  for (const post of blogPosts) {
    await prisma.blogPost.create({ data: post });
  }

  console.log('Seeding events...');
  const events = [
    {
      title: 'Mega Food Drive Ghaziabad',
      description: 'Join us to distribute cooked healthy meals to over 1000 people in Ghaziabad slum areas.',
      date: '24 Jun 2026',
      time: '11:00 AM',
      location: 'Indirapuram Slum Colony',
      city: 'Ghaziabad',
      maxVolunteers: 40,
      imageUrl: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=600&auto=format&fit=crop',
      status: 'upcoming',
    },
    {
      title: 'Teaching Drive Kanpur',
      description: 'Teach basic literacy and drawing to children in primary government school.',
      date: '28 Jun 2026',
      time: '09:00 AM',
      location: 'Kalyanpur Primary School',
      city: 'Kanpur',
      maxVolunteers: 15,
      imageUrl: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?q=80&w=600&auto=format&fit=crop',
      status: 'upcoming',
    },
    {
      title: 'Sanitary Awareness & Kit Distribution',
      description: 'Spreading awareness on hygiene and distributing sanitary kits to women in rural Delhi.',
      date: '10 May 2026',
      time: '02:00 PM',
      location: 'Narela Slum Center',
      city: 'Delhi',
      maxVolunteers: 25,
      imageUrl: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=600&auto=format&fit=crop',
      status: 'completed',
    },
  ];

  const createdEvents = [];
  for (const ev of events) {
    const e = await prisma.event.create({ data: ev });
    createdEvents.push(e);
  }

  // Register some volunteers for events
  console.log('Seeding event registrations...');
  await prisma.eventRegistration.create({
    data: {
      eventId: createdEvents[2].id, // Completed Delhi drive
      userId: volunteers[0].id,
      hours: 4.5,
      status: 'attended',
    },
  });
  await prisma.eventRegistration.create({
    data: {
      eventId: createdEvents[2].id,
      userId: volunteers[1].id,
      hours: 5.0,
      status: 'attended',
    },
  });
  await prisma.eventRegistration.create({
    data: {
      eventId: createdEvents[0].id, // Upcoming Ghaziabad
      userId: volunteers[2].id,
      hours: 0,
      status: 'pending',
    },
  });

  console.log('Seeding donations...');
  const donations = [
    {
      userId: volunteers[0].id,
      donorName: volunteers[0].name,
      donorEmail: volunteers[0].email,
      donorPhone: volunteers[0].phone,
      panNumber: 'ABCDE1234F',
      amount: 1500.0,
      transactionId: 'TXN100028374',
      status: 'success',
      message: 'Happy to contribute to the sanitary drive!',
    },
    {
      userId: null,
      donorName: 'Rahul Sharma',
      donorEmail: 'rahul.sharma@example.com',
      donorPhone: '+91 98888 88888',
      panNumber: 'FGHIJ5678K',
      amount: 500.0,
      transactionId: 'TXN100028375',
      status: 'success',
      message: 'Keep up the good work feeding children.',
    },
    {
      userId: volunteers[2].id,
      donorName: volunteers[2].name,
      donorEmail: volunteers[2].email,
      donorPhone: volunteers[2].phone,
      panNumber: null,
      amount: 100.0,
      transactionId: 'TXN100028376',
      status: 'failed',
      message: 'Small contribution from my pocket money.',
    },
  ];

  for (const don of donations) {
    await prisma.donation.create({ data: don });
  }

  console.log('Seeding gallery photos...');
  const galleryPhotos = [
    {
      url: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=600&auto=format&fit=crop',
      category: 'Food Drive',
      caption: 'Food distribution in local slums',
      uploadedBy: admin.id,
    },
    {
      url: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=600&auto=format&fit=crop',
      category: 'Education',
      caption: 'Weekend classes for children',
      uploadedBy: admin.id,
    },
    {
      url: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=600&auto=format&fit=crop',
      category: 'Events',
      caption: 'Sanitary kit distribution drive',
      uploadedBy: admin.id,
    },
    {
      url: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=600&auto=format&fit=crop',
      category: 'Team',
      caption: 'Kanpur chapter clean drive team',
      uploadedBy: admin.id,
    },
    {
      url: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?q=80&w=600&auto=format&fit=crop',
      category: 'Food Drive',
      caption: 'Distribution of warm meals',
      uploadedBy: admin.id,
    },
  ];

  for (const photo of galleryPhotos) {
    await prisma.galleryPhoto.create({ data: photo });
  }

  console.log('Seeding site settings...');
  const settings = [
    { key: 'site_name', value: 'NayePankh Foundation' },
    { key: 'contact_email', value: 'info@nayepankh.org' },
    { key: 'contact_phone', value: '+91 80000 80000' },
    { key: 'stat_lives_impacted', value: '2L+' },
    { key: 'stat_cities_covered', value: '10+' },
    { key: 'stat_volunteers', value: '5000+' },
    { key: 'stat_years_service', value: '3+' },
  ];

  for (const set of settings) {
    await prisma.siteSettings.create({ data: set });
  }

  console.log('Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error('Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
