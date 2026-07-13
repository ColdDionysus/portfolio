import { getDb } from "./mongodb";
import type { CategoryDoc } from "./types";

const COLLECTION = "categories";

function toCategoryDoc(doc: { id: string; label: string; shortLabel: string; order: number }): CategoryDoc {
  return { id: doc.id, label: doc.label, shortLabel: doc.shortLabel, order: doc.order };
}

export async function getAllCategories(): Promise<CategoryDoc[]> {
  const db = await getDb();
  const docs = await db.collection(COLLECTION).find({}).sort({ order: 1 }).toArray();
  return docs.map((d) => toCategoryDoc(d as unknown as CategoryDoc));
}

function slugify(label: string): string {
  return label
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

// The slug (`id`) is immutable once created — every other collection references it by value, so
// renaming it would silently orphan those references. Admins can freely edit label/shortLabel/order.
export async function createCategory(data: { label: string; shortLabel: string }): Promise<CategoryDoc> {
  const db = await getDb();
  const collection = db.collection(COLLECTION);

  const id = slugify(data.label);
  if (!id) throw new Error("Label must contain at least one letter or number.");

  const existing = await collection.findOne({ id });
  if (existing) throw new Error(`A category with id "${id}" already exists.`);

  const maxOrderDoc = await collection.find({}).sort({ order: -1 }).limit(1).toArray();
  const order = maxOrderDoc.length > 0 ? maxOrderDoc[0].order + 1 : 0;

  const doc: CategoryDoc = { id, label: data.label, shortLabel: data.shortLabel, order };
  await collection.insertOne(doc);

  // Every category gets a companion profile doc (title line + summary), editable from
  // /admin/profiles — created blank here so the new lens doesn't break ProfileBlock.
  await db.collection("profiles").insertOne({
    category: id,
    titleLine: "",
    summary: "",
  });

  return doc;
}

export async function updateCategory(
  id: string,
  data: { label: string; shortLabel: string; order: number }
): Promise<void> {
  const db = await getDb();
  await db.collection(COLLECTION).updateOne(
    { id },
    { $set: { label: data.label, shortLabel: data.shortLabel, order: data.order } }
  );
}

// Profile docs are a 1:1 companion to a category (not independent content), so they don't block
// deletion — they cascade instead. Experience/skills/certifications are independent content that
// could silently become orphaned or miscategorized, so those DO block deletion.
async function countBlockingReferences(id: string): Promise<number> {
  const db = await getDb();
  const [experience, skillGroups, certifications] = await Promise.all([
    db.collection("experience").countDocuments({ category: id }),
    db.collection("skillGroups").countDocuments({ category: id }),
    db.collection("certifications").countDocuments({ categories: id }),
  ]);
  return experience + skillGroups + certifications;
}

export async function deleteCategory(id: string): Promise<void> {
  const referenceCount = await countBlockingReferences(id);
  if (referenceCount > 0) {
    throw new Error(
      `Can't delete "${id}" — it's still used by ${referenceCount} item(s) (experience, skills, or certifications). Reassign or remove those first.`
    );
  }
  const db = await getDb();
  await Promise.all([
    db.collection(COLLECTION).deleteOne({ id }),
    db.collection("profiles").deleteOne({ category: id }),
  ]);
}

export async function isCategoriesSeeded(): Promise<boolean> {
  const db = await getDb();
  const count = await db.collection(COLLECTION).countDocuments({});
  return count > 0;
}

export async function seedCategories(docs: CategoryDoc[]): Promise<void> {
  const db = await getDb();
  await db.collection(COLLECTION).insertMany(docs);
  await db.collection(COLLECTION).createIndex({ id: 1 }, { unique: true });
}
