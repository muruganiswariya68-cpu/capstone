// Adds 8 sample resources (2 per category). Safe to run more than once.
// Usage: npm run seed
// Please verify phone numbers and links before real-world use.
require('dotenv').config();
const mongoose = require('mongoose');
const Resource = require('../models/Resource');

const samples = [
  {
    title: 'Protection from Domestic Violence',
    category: "Women's Rights",
    description:
      'The Protection of Women from Domestic Violence Act, 2005 allows women to seek protection orders, residence orders and monetary relief from a magistrate. A complaint can be made through a Protection Officer, the police or a lawyer.',
    websiteLink: 'https://wcd.nic.in',
  },
  {
    title: 'Safe Workplace and the POSH Act',
    category: "Women's Rights",
    description:
      'Under the Sexual Harassment of Women at Workplace Act, 2013, every employer with 10 or more employees must set up an Internal Committee to receive and resolve complaints of sexual harassment.',
    websiteLink: 'https://wcd.nic.in',
  },
  {
    title: 'Beti Bachao Beti Padhao',
    category: 'Government Schemes',
    description:
      'A national campaign of the Government of India to prevent gender-biased sex selection, ensure the survival and protection of the girl child, and promote her education and participation.',
    websiteLink: 'https://www.myscheme.gov.in',
  },
  {
    title: 'Sukanya Samriddhi Yojana',
    category: 'Government Schemes',
    description:
      'A small savings scheme for the girl child that gives a fixed rate of interest set by the government. A parent or guardian can open an account for a girl below the age of 10 years at a post office or bank.',
    websiteLink: 'https://www.myscheme.gov.in',
  },
  {
    title: 'Women Helpline',
    category: 'Helplines',
    description:
      'A 24-hour helpline for women affected by violence. It connects callers to police, hospitals, legal aid and other support services through One Stop Centres.',
    contactNumber: '181',
  },
  {
    title: 'National Emergency Number',
    category: 'Helplines',
    description:
      'A single emergency number for police, fire and ambulance help anywhere in India. Call this number whenever you or someone near you is in immediate danger.',
    contactNumber: '112',
    websiteLink: 'https://112.gov.in',
  },
  {
    title: 'National Commission for Women',
    category: 'Support Organizations',
    description:
      'A statutory body that reviews laws affecting women, takes up complaints of violation of their rights and advises the government on policy. Complaints can be filed online or in writing.',
    websiteLink: 'https://ncw.nic.in',
  },
  {
    title: 'SEWA (Self Employed Women\'s Association)',
    category: 'Support Organizations',
    description:
      'A trade union and member-owned organization of women working in the informal sector. It supports its members with training, savings, credit, health care and legal support.',
    websiteLink: 'https://www.sewa.org',
  },
];

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    for (const item of samples) {
      await Resource.updateOne({ title: item.title }, { $setOnInsert: item }, { upsert: true });
    }
    console.log(`Seed complete. Total resources: ${await Resource.countDocuments()}`);
  } catch (err) {
    console.error('Seed failed:', err.message);
  } finally {
    await mongoose.disconnect();
  }
})();
