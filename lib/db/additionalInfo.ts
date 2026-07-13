import { getDb, ObjectId } from "./mongodb";
import type { AdditionalInfoDoc } from "./types";

const COLLECTION = "additionalInfo";

function toAdditionalInfoDoc(doc: { _id: ObjectId; text: string; order: number }): AdditionalInfoDoc {
  return { id: doc._id.toString(), text: doc.text, order: doc.order };
}

export async function getAllAdditionalInfo(): Promise<AdditionalInfoDoc[]> {
  const db = await getDb();
  const docs = await db.collection(COLLECTION).find({}).sort({ order: 1 }).toArray();
  return docs.map((d) => toAdditionalInfoDoc(d as unknown as Parameters<typeof toAdditionalInfoDoc>[0]));
}

export async function createAdditionalInfo(text: string): Promise<AdditionalInfoDoc> {
  const db = await getDb();
  const collection = db.collection(COLLECTION);
  const maxOrderDoc = await collection.find({}).sort({ order: -1 }).limit(1).toArray();
  const order = maxOrderDoc.length > 0 ? maxOrderDoc[0].order + 1 : 0;
  const result = await collection.insertOne({ text, order });
  return { id: result.insertedId.toString(), text, order };
}

export async function updateAdditionalInfo(id: string, text: string, order: number): Promise<void> {
  const db = await getDb();
  await db.collection(COLLECTION).updateOne({ _id: new ObjectId(id) }, { $set: { text, order } });
}

export async function deleteAdditionalInfo(id: string): Promise<void> {
  const db = await getDb();
  await db.collection(COLLECTION).deleteOne({ _id: new ObjectId(id) });
}

export async function isAdditionalInfoSeeded(): Promise<boolean> {
  const db = await getDb();
  const count = await db.collection(COLLECTION).countDocuments({});
  return count > 0;
}

export async function seedAdditionalInfo(texts: string[]): Promise<void> {
  const db = await getDb();
  await db.collection(COLLECTION).insertMany(texts.map((text, i) => ({ text, order: i })));
}
