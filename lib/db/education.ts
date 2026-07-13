import { getDb, ObjectId } from "./mongodb";
import type { EducationDoc } from "./types";

const COLLECTION = "education";

function toEducationDoc(doc: {
  _id: ObjectId;
  qualification: string;
  institution: string;
  dates: string;
  detail?: string;
  order: number;
}): EducationDoc {
  return {
    id: doc._id.toString(),
    qualification: doc.qualification,
    institution: doc.institution,
    dates: doc.dates,
    detail: doc.detail,
    order: doc.order,
  };
}

export async function getAllEducation(): Promise<EducationDoc[]> {
  const db = await getDb();
  const docs = await db.collection(COLLECTION).find({}).sort({ order: 1 }).toArray();
  return docs.map((d) => toEducationDoc(d as unknown as Parameters<typeof toEducationDoc>[0]));
}

export type EducationInput = Omit<EducationDoc, "id" | "order">;

export async function createEducation(data: EducationInput): Promise<EducationDoc> {
  const db = await getDb();
  const collection = db.collection(COLLECTION);
  const maxOrderDoc = await collection.find({}).sort({ order: -1 }).limit(1).toArray();
  const order = maxOrderDoc.length > 0 ? maxOrderDoc[0].order + 1 : 0;
  const result = await collection.insertOne({ ...data, order });
  return { id: result.insertedId.toString(), ...data, order };
}

export async function updateEducation(id: string, data: EducationInput & { order: number }): Promise<void> {
  const db = await getDb();
  await db.collection(COLLECTION).updateOne({ _id: new ObjectId(id) }, { $set: data });
}

export async function deleteEducation(id: string): Promise<void> {
  const db = await getDb();
  await db.collection(COLLECTION).deleteOne({ _id: new ObjectId(id) });
}

export async function isEducationSeeded(): Promise<boolean> {
  const db = await getDb();
  const count = await db.collection(COLLECTION).countDocuments({});
  return count > 0;
}

export async function seedEducation(docs: EducationInput[]): Promise<void> {
  const db = await getDb();
  await db.collection(COLLECTION).insertMany(docs.map((d, i) => ({ ...d, order: i })));
}
