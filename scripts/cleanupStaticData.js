import dotenv from 'dotenv';
import { connectDatabase } from '../config/db.js';
import Category from '../models/Category.js';
import Product from '../models/Product.js';
import GalleryItem from '../models/GalleryItem.js';

dotenv.config();

async function cleanup() {
  await connectDatabase();

  await Promise.all([
    Product.deleteMany({}),
    GalleryItem.deleteMany({})
  ]);

  const agriculture = await Category.findOneAndUpdate(
    { slug: 'agriculture' },
    {
      name: 'Agriculture',
      slug: 'agriculture',
      icon: 'Sprout',
      image: '',
      count: '',
      desc: 'Agriculture and feed sourcing for global trade partners.',
      parentId: null
    },
    { new: true, upsert: true }
  );

  await Category.findOneAndUpdate(
    { slug: 'animal-feed' },
    {
      name: 'Animal Feed',
      slug: 'animal-feed',
      icon: 'ShieldCheck',
      image: '',
      count: '',
      desc: 'Animal feed products and subcategories for procurement teams.',
      parentId: String(agriculture._id)
    },
    { new: true, upsert: true }
  );

  await Category.deleteMany({ slug: { $nin: ['agriculture', 'animal-feed'] } });

  console.log('Static catalog data cleaned successfully.');
  process.exit(0);
}

cleanup().catch((error) => {
  console.error('Failed to clean static catalog data', error);
  process.exit(1);
});
