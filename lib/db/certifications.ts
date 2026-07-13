import { getDb, ObjectId } from "./mongodb";
import type { CertificationDoc } from "./types";

const COLLECTION = "certifications";

function toCertificationDoc(doc: {
  _id: ObjectId;
  name: string;
  detail?: string;
  categories: string[];
  order: number;
}): CertificationDoc {
  return { id: doc._id.toString(), name: doc.name, detail: doc.detail, categories: doc.categories, order: doc.order };
}

export async function getAllCertifications(): Promise<CertificationDoc[]> {
  const db = await getDb();
  const docs = await db.collection(COLLECTION).find({}).sort({ order: 1 }).toArray();
  return docs.map((d) => toCertificationDoc(d as unknown as Parameters<typeof toCertificationDoc>[0]));
}

export type CertificationInput = Omit<CertificationDoc, "id" | "order">;

export async function createCertification(data: CertificationInput): Promise<CertificationDoc> {
  const db = await getDb();
  const collection = db.collection(COLLECTION);
  const maxOrderDoc = await collection.find({}).sort({ order: -1 }).limit(1).toArray();
  const order = maxOrderDoc.length > 0 ? maxOrderDoc[0].order + 1 : 0;
  const result = await collection.insertOne({ ...data, order });
  return { id: result.insertedId.toString(), ...data, order };
}

export async function updateCertification(
  id: string,
  data: CertificationInput & { order: number }
): Promise<void> {
  const db = await getDb();
  await db.collection(COLLECTION).updateOne({ _id: new ObjectId(id) }, { $set: data });
}

export async function deleteCertification(id: string): Promise<void> {
  const db = await getDb();
  await db.collection(COLLECTION).deleteOne({ _id: new ObjectId(id) });
}

export async function isCertificationsSeeded(): Promise<boolean> {
  const db = await getDb();
  const count = await db.collection(COLLECTION).countDocuments({});
  return count > 0;
}

export async function seedCertifications(docs: CertificationInput[]): Promise<void> {
  const db = await getDb();
  await db.collection(COLLECTION).insertMany(docs.map((d, i) => ({ ...d, order: i })));
}
