import { getDb, ObjectId } from "./mongodb";
import type { SkillGroupDoc } from "./types";

const COLLECTION = "skillGroups";

function toSkillGroupDoc(doc: {
  _id: ObjectId;
  title: string;
  category: string;
  items: string[];
  order: number;
}): SkillGroupDoc {
  return { id: doc._id.toString(), title: doc.title, category: doc.category, items: doc.items, order: doc.order };
}

export async function getAllSkillGroups(): Promise<SkillGroupDoc[]> {
  const db = await getDb();
  const docs = await db.collection(COLLECTION).find({}).sort({ order: 1 }).toArray();
  return docs.map((d) => toSkillGroupDoc(d as unknown as Parameters<typeof toSkillGroupDoc>[0]));
}

export type SkillGroupInput = Omit<SkillGroupDoc, "id" | "order">;

export async function createSkillGroup(data: SkillGroupInput): Promise<SkillGroupDoc> {
  const db = await getDb();
  const collection = db.collection(COLLECTION);
  const maxOrderDoc = await collection.find({}).sort({ order: -1 }).limit(1).toArray();
  const order = maxOrderDoc.length > 0 ? maxOrderDoc[0].order + 1 : 0;
  const result = await collection.insertOne({ ...data, order });
  return { id: result.insertedId.toString(), ...data, order };
}

export async function updateSkillGroup(id: string, data: SkillGroupInput & { order: number }): Promise<void> {
  const db = await getDb();
  await db.collection(COLLECTION).updateOne({ _id: new ObjectId(id) }, { $set: data });
}

export async function deleteSkillGroup(id: string): Promise<void> {
  const db = await getDb();
  await db.collection(COLLECTION).deleteOne({ _id: new ObjectId(id) });
}

export async function isSkillGroupsSeeded(): Promise<boolean> {
  const db = await getDb();
  const count = await db.collection(COLLECTION).countDocuments({});
  return count > 0;
}

export async function seedSkillGroups(docs: SkillGroupInput[]): Promise<void> {
  const db = await getDb();
  await db.collection(COLLECTION).insertMany(docs.map((d, i) => ({ ...d, order: i })));
}
