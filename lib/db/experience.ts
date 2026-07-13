import { getDb, ObjectId } from "./mongodb";
import type { ExperienceDoc } from "./types";

const COLLECTION = "experience";

function toExperienceDoc(doc: {
  _id: ObjectId;
  category: string;
  role: string;
  employer: string;
  dates: string;
  bullets: string[];
  order: number;
  isPlaceholder?: boolean;
}): ExperienceDoc {
  return {
    id: doc._id.toString(),
    category: doc.category,
    role: doc.role,
    employer: doc.employer,
    dates: doc.dates,
    bullets: doc.bullets,
    order: doc.order,
    isPlaceholder: doc.isPlaceholder,
  };
}

export async function getAllExperience(): Promise<ExperienceDoc[]> {
  const db = await getDb();
  const docs = await db.collection(COLLECTION).find({}).sort({ order: 1 }).toArray();
  return docs.map((d) => toExperienceDoc(d as unknown as Parameters<typeof toExperienceDoc>[0]));
}

export type ExperienceInput = Omit<ExperienceDoc, "id" | "order">;

export async function createExperience(data: ExperienceInput): Promise<ExperienceDoc> {
  const db = await getDb();
  const collection = db.collection(COLLECTION);
  const maxOrderDoc = await collection.find({}).sort({ order: -1 }).limit(1).toArray();
  const order = maxOrderDoc.length > 0 ? maxOrderDoc[0].order + 1 : 0;
  const result = await collection.insertOne({ ...data, order });
  return { id: result.insertedId.toString(), ...data, order };
}

export async function updateExperience(id: string, data: ExperienceInput & { order: number }): Promise<void> {
  const db = await getDb();
  await db.collection(COLLECTION).updateOne({ _id: new ObjectId(id) }, { $set: data });
}

export async function deleteExperience(id: string): Promise<void> {
  const db = await getDb();
  await db.collection(COLLECTION).deleteOne({ _id: new ObjectId(id) });
}

export async function isExperienceSeeded(): Promise<boolean> {
  const db = await getDb();
  const count = await db.collection(COLLECTION).countDocuments({});
  return count > 0;
}

export async function seedExperience(docs: ExperienceInput[]): Promise<void> {
  const db = await getDb();
  await db.collection(COLLECTION).insertMany(docs.map((d, i) => ({ ...d, order: i })));
}
