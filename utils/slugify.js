export function slugify(value) {
  return String(value || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export async function createUniqueSlug(model, value, excludeId = null) {
  const baseSlug = slugify(value) || 'category';
  let slug = baseSlug;
  let counter = 2;

  while (true) {
    const existing = await model.findOne({ slug, ...(excludeId ? { _id: { $ne: excludeId } } : {}) }).lean();
    if (!existing) {
      return slug;
    }

    slug = `${baseSlug}-${counter}`;
    counter += 1;
  }
}
