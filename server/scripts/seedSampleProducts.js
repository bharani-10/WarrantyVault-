const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

const serverEnvPath = path.join(__dirname, '..', '.env');
const rootEnvPath = path.join(__dirname, '..', '..', '.env');
dotenv.config({ path: fs.existsSync(rootEnvPath) ? rootEnvPath : serverEnvPath });

const User = require('../models/User');
const Product = require('../models/Product');
const { calculateWarrantyExpiry } = require('../services/warrantyService');

const accountEmail = 'bharanir1010@gmail.com';
const products = [
  {
    productName: 'Inspiron 15 Laptop', brand: 'Dell', category: 'Electronics',
    purchaseDate: '2026-02-01', warrantyDuration: 24, purchasePrice: 65990,
    serialNumber: 'WV-TEST-2026-001',
    description: '15-inch productivity laptop with an Intel Core processor, 16 GB memory, and 512 GB SSD.',
  },
  {
    productName: 'Galaxy S25', brand: 'Samsung', category: 'Mobile Phones',
    purchaseDate: '2025-12-20', warrantyDuration: 12, purchasePrice: 74999,
    serialNumber: 'WV-TEST-2026-002',
    description: 'Samsung Galaxy S25 smartphone with 256 GB storage and an AMOLED display.',
  },
  {
    productName: 'Double Door Refrigerator', brand: 'LG', category: 'Home Appliances',
    purchaseDate: '2025-10-01', warrantyDuration: 12, purchasePrice: 38990,
    serialNumber: 'WV-TEST-2026-003',
    description: 'Frost-free double-door refrigerator with an energy-efficient cooling system and adjustable shelves.',
  },
  {
    productName: 'Office Study Table', brand: 'IKEA', category: 'Furniture',
    purchaseDate: '2026-06-15', warrantyDuration: 6, purchasePrice: 14990,
    serialNumber: 'WV-TEST-2026-004',
    description: 'Compact office desk with a laminated top and cable-management space.',
  },
  {
    productName: 'Wireless Headphones', brand: 'Sony', category: 'Accessories',
    purchaseDate: '2026-11-01', warrantyDuration: 1, purchasePrice: 8990,
    serialNumber: 'WV-TEST-2026-005',
    description: 'Over-ear wireless headphones with active noise cancellation and Bluetooth audio.',
  },
  {
    productName: 'Smart LED Television', brand: 'Samsung', category: 'Electronics',
    purchaseDate: '2026-12-01', warrantyDuration: 12, purchasePrice: 55990,
    serialNumber: 'WV-TEST-2026-006',
    description: '55-inch 4K smart LED television with streaming apps and multiple HDMI inputs.',
  },
  {
    productName: 'Washing Machine', brand: 'Whirlpool', category: 'Home Appliances',
    purchaseDate: '2026-03-15', warrantyDuration: 24, purchasePrice: 32990,
    serialNumber: 'WV-TEST-2026-007',
    description: 'Front-load automatic washing machine with multiple wash programs and an inverter motor.',
  },
  {
    productName: 'Mechanical Keyboard', brand: 'Logitech', category: 'Accessories',
    purchaseDate: '2026-08-10', warrantyDuration: 12, purchasePrice: 7995,
    serialNumber: 'WV-TEST-2026-008',
    description: 'Full-size mechanical keyboard with tactile switches, backlighting, and a detachable wrist rest.',
  },
  {
    productName: 'iPad Air', brand: 'Apple', category: 'Electronics',
    purchaseDate: '2026-05-01', warrantyDuration: 12, purchasePrice: 59900,
    serialNumber: 'WV-TEST-2026-009',
    description: 'Apple iPad Air tablet with 128 GB storage and Wi-Fi connectivity.',
  },
  {
    productName: 'Office Chair', brand: 'Featherlite', category: 'Furniture',
    purchaseDate: '2026-04-01', warrantyDuration: 18, purchasePrice: 24990,
    serialNumber: 'WV-TEST-2026-010',
    description: 'Ergonomic office chair with adjustable height, lumbar support, and breathable mesh back.',
  },
];

async function seed() {
  if (!process.env.MONGO_URI) throw new Error('MONGO_URI is not configured');

  await mongoose.connect(process.env.MONGO_URI);
  const user = await User.findOne({ email: accountEmail }).select('_id');
  if (!user) throw new Error(`Existing test account was not found: ${accountEmail}`);

  const inserted = [];
  const skipped = [];

  for (const sample of products) {
    const existing = await Product.findOne({ serialNumber: sample.serialNumber }).select('userId');
    if (existing) {
      if (String(existing.userId) !== String(user._id)) {
        throw new Error(`Seed serial number is already assigned to another user: ${sample.serialNumber}`);
      }
      skipped.push(sample.productName);
      continue;
    }

    const purchaseDate = new Date(`${sample.purchaseDate}T00:00:00.000Z`);
    const warrantyExpiryDate = calculateWarrantyExpiry(purchaseDate, sample.warrantyDuration);
    await Product.create({
      ...sample,
      userId: user._id,
      purchaseDate,
      warrantyExpiryDate,
      productImagePath: '',
      invoicePath: '',
    });
    inserted.push(sample.productName);
  }

  console.log(JSON.stringify({ insertedCount: inserted.length, skippedCount: skipped.length, inserted, skipped }, null, 2));
}

seed()
  .catch((error) => {
    console.error(`Sample seed failed: ${error.message}`);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });
