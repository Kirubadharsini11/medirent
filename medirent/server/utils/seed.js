/**
 * Seeds admin + demo hospital + supplier + categories + a few equipment.
 * Run: `npm run seed`
 */
require('dotenv').config();
const connectDB = require('../config/db');
const User = require('../models/User');
const Category = require('../models/Category');
const Equipment = require('../models/Equipment');

async function main() {
  await connectDB();
  await Promise.all([User.deleteMany({}), Category.deleteMany({}), Equipment.deleteMany({})]);

  const [admin, hospital, supplier] = await Promise.all([
    User.create({ name: 'Platform Admin', email: 'admin@medirent.io', password: 'Admin@123', role: 'admin', status: 'active' }),
    User.create({ name: 'City Care Hospital', email: 'hospital@medirent.io', password: 'Hospital@1', role: 'hospital', organizationName: 'City Care Hospital', city: 'Mumbai' }),
    User.create({ name: 'MedSupply Co', email: 'supplier@medirent.io', password: 'Supplier@1', role: 'supplier', organizationName: 'MedSupply Co', city: 'Mumbai' }),
  ]);

  const cats = await Category.insertMany([
    { name: 'Hospital Beds', description: 'Adjustable & ICU beds' },
    { name: 'Respiratory', description: 'Ventilators & oxygen concentrators' },
    { name: 'Monitoring', description: 'Patient monitors, ECG' },
    { name: 'Mobility', description: 'Wheelchairs, walkers' },
    { name: 'Infusion', description: 'Infusion & syringe pumps' },
  ]);

  await Equipment.insertMany([
    { name: 'ICU Hospital Bed (Electric)', category: cats[0]._id, pricePerDay: 450, quantity: 5, available: 5, condition: 'excellent', location: 'Mumbai', owner: supplier._id, ownerType: 'supplier', description: '5-function electric ICU bed with side rails.' },
    { name: 'Oxygen Concentrator 10L', category: cats[1]._id, pricePerDay: 300, quantity: 10, available: 10, condition: 'new', location: 'Mumbai', owner: supplier._id, ownerType: 'supplier', description: 'Portable 10L oxygen concentrator.' },
    { name: 'Multiparameter Patient Monitor', category: cats[2]._id, pricePerDay: 250, quantity: 6, available: 6, condition: 'good', location: 'Mumbai', owner: supplier._id, ownerType: 'supplier', description: 'ECG, SpO2, NIBP, temp, resp.' },
    { name: 'Motorised Wheelchair', category: cats[3]._id, pricePerDay: 120, quantity: 8, available: 8, condition: 'good', location: 'Mumbai', owner: supplier._id, ownerType: 'supplier', description: 'Battery powered, foldable.' },
    { name: 'Idle ECG Machine (HEEN)', category: cats[2]._id, pricePerDay: 180, quantity: 1, available: 1, condition: 'excellent', location: 'Mumbai', owner: hospital._id, ownerType: 'hospital', description: 'Idle at our facility — available for exchange.' },
  ]);

  console.log('Seed complete:');
  console.log('  admin@medirent.io / Admin@123');
  console.log('  hospital@medirent.io / Hospital@1');
  console.log('  supplier@medirent.io / Supplier@1');
  process.exit(0);
}
main().catch((e) => { console.error(e); process.exit(1); });
