import mongoose from 'mongoose';
import dotenv from 'dotenv';
import connectDB from '../config/db.js';
import User from '../models/User.js';
import AptitudeModule from '../models/AptitudeModule.js';
import CommunicationModule from '../models/CommunicationModule.js';
import TechnicalModule from '../models/TechnicalModule.js';

dotenv.config();

const aptitudeModules = [
  'Vedic Math / Simplification',
  'Ratio and Proportion',
  'Percentage',
  'Ages / Average',
  'Time and Work',
  'Time Speed Distance',
  'Trains and Boats',
  'Directions',
  'Coding & Decoding',
  'Syllogism',
  'Blood Relations',
  'Seating Arrangement',
  'Profit and Loss',
  'Simple Interest',
  'Compound Interest',
  'Probability'
];

const communicationModules = [
  'Communication Foundations',
  'English Fundamentals',
  'Soft Skills Development',
  'Public Speaking',
  'Business Communication',
  'Interview Preparation',
  'Pronunciation & Accent Enhancement',
  'Technical Presentation',
  'Corporate Behaviour',
  'Digital Etiquette',
  'Global Communication'
];

const technicalModules = [
  'HTML',
  'CSS',
  'JavaScript',
  'Bootstrap',
  'React',
  'Node.js',
  'Express.js',
  'MongoDB',
  'Git',
  'REST API',
  'Mini Project',
  'Major Project',
  'Mock Interview',
  'Technical Interview'
];

const seedData = async () => {
  try {
    await connectDB();

    // 1. Clear existing module lists
    await AptitudeModule.deleteMany();
    await CommunicationModule.deleteMany();
    await TechnicalModule.deleteMany();

    console.log('Cleared existing modules.');

    // 2. Insert Aptitude Modules
    const aptDocs = aptitudeModules.map((name, index) => ({ name, order: index + 1 }));
    await AptitudeModule.insertMany(aptDocs);
    console.log(`Seeded ${aptDocs.length} Aptitude modules.`);

    // 3. Insert Communication Modules
    const commDocs = communicationModules.map((name, index) => ({ name, order: index + 1 }));
    await CommunicationModule.insertMany(commDocs);
    console.log(`Seeded ${commDocs.length} Communication modules.`);

    // 4. Insert Technical Modules
    const techDocs = technicalModules.map((name, index) => ({ name, order: index + 1 }));
    await TechnicalModule.insertMany(techDocs);
    console.log(`Seeded ${techDocs.length} Technical modules.`);

    // 5. Create default Admin if not exists
    const adminEmail = 'admin@lcp.com';
    const adminExists = await User.findOne({ email: adminEmail });
    if (!adminExists) {
      const adminUser = new User({
        name: 'Super Admin',
        email: adminEmail,
        mobile: '9999999999',
        password: 'password123',
        role: 'Admin',
        status: 'Active'
      });
      await adminUser.save();
      console.log('Seeded default Admin user (admin@lcp.com / password123).');
    } else {
      console.log('Admin user already exists.');
    }

    console.log('Seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error(`Error during seeding: ${error.message}`);
    process.exit(1);
  }
};

seedData();
