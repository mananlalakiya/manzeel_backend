import Category from '../models/Category.js';
import Setting from '../models/Setting.js';
import User from '../models/User.js';
import { hashPassword, generateSalt } from '../controllers/authController.js';
import {
  DEFAULT_CATEGORIES,
  DEFAULT_HOMEPAGE
} from '../config/defaultData.js';

export async function seedDatabase() {
  const [categoryCount, homepageCount, userCount] = await Promise.all([
    Category.countDocuments(),
    Setting.countDocuments({ key: 'homepage' }),
    User.countDocuments()
  ]);

  if (userCount === 0) {
    const salt = generateSalt();
    const hashedPassword = hashPassword('admin123', salt);
    await User.create({
      email: 'admin@manzeelinternational.com',
      password: hashedPassword,
      salt: salt
    });
    console.log('Default admin user seeded successfully.');
  } else {
    const oldAdmin = await User.findOne({ email: 'admin@manzeel.com' });
    if (oldAdmin) {
      oldAdmin.email = 'admin@manzeelinternational.com';
      await oldAdmin.save();
      console.log('Migrated existing admin user email to admin@manzeelinternational.com');
    }
  }

  if (categoryCount === 0) {
    const insertedCategories = await Category.insertMany(DEFAULT_CATEGORIES);
    const agricultureCategory = insertedCategories.find((category) => category.name === 'Agriculture');
    const animalFeedCategory = insertedCategories.find((category) => category.name === 'Animal Feed');

    if (agricultureCategory && animalFeedCategory) {
      animalFeedCategory.parentId = String(agricultureCategory._id);
      await animalFeedCategory.save();
    }
  }

  const homepageSetting = await Setting.findOne({ key: 'homepage' });
  if (!homepageSetting) {
    await Setting.create({ key: 'homepage', data: DEFAULT_HOMEPAGE });
  } else {
    let modified = false;
    if (homepageSetting.data && homepageSetting.data.contactEmail === 'info@manzeel.com') {
      homepageSetting.data.contactEmail = 'info@manzeelinternational.com';
      modified = true;
    }
    if (
      (homepageSetting.data && homepageSetting.data.contactAddress && homepageSetting.data.contactAddress.includes('Noida')) ||
      (homepageSetting.data && (homepageSetting.data.contactPhone === '+91 98765 43210' || homepageSetting.data.whatsappNumber === '919876543210' || homepageSetting.data.contactPhone === '+91 9099275010' || homepageSetting.data.whatsappNumber === '9099275010'))
    ) {
      homepageSetting.data = { ...DEFAULT_HOMEPAGE, ...homepageSetting.data };
      modified = true;
    }
    if (modified) {
      homepageSetting.markModified('data');
      await homepageSetting.save();
      console.log('Migrated existing settings to use info@manzeelinternational.com');
    }
  }
}
