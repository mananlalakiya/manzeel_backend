import dotenv from 'dotenv';
import { connectDatabase } from '../config/db.js';
import User from '../models/User.js';
import Setting from '../models/Setting.js';

dotenv.config();

async function migrate() {
  await connectDatabase();

  // 1. Migrate admin@manzeel.com to admin@manzeelinternational.com
  const oldAdmin = await User.findOne({ email: 'admin@manzeel.com' });
  if (oldAdmin) {
    oldAdmin.email = 'admin@manzeelinternational.com';
    await oldAdmin.save();
    console.log('Migrated admin user email to admin@manzeelinternational.com');
  } else {
    console.log('No user admin@manzeel.com found (already migrated or does not exist).');
  }

  // 2. Migrate homepage setting email
  const homepageSetting = await Setting.findOne({ key: 'homepage' });
  if (homepageSetting && homepageSetting.data) {
    if (homepageSetting.data.contactEmail === 'info@manzeel.com') {
      homepageSetting.data.contactEmail = 'info@manzeelinternational.com';
      homepageSetting.markModified('data');
      await homepageSetting.save();
      console.log('Migrated settings contactEmail to info@manzeelinternational.com');
    } else {
      console.log('Settings email is already updated or not info@manzeel.com.');
    }
  } else {
    console.log('Homepage settings not found.');
  }

  console.log('Domain migration script completed successfully.');
  process.exit(0);
}

migrate().catch((error) => {
  console.error('Failed to run migration script', error);
  process.exit(1);
});
