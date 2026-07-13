import { getDb } from "./mongodb";
import type { ProfileDoc } from "./types";

const COLLECTION = "profiles";

function toProfileDoc(doc: { category: string; titleLine: string; summary: string }): ProfileDoc {
  return { category: doc.category, titleLine: doc.titleLine, summary: doc.summary };
}

export async function getAllProfiles(): Promise<ProfileDoc[]> {
  const db = await getDb();
  const docs = await db.collection(COLLECTION).find({}).toArray();
  return docs.map((d) => toProfileDoc(d as unknown as ProfileDoc));
}

export async function updateProfile(
  category: string,
  data: { titleLine: string; summary: string }
): Promise<void> {
  const db = await getDb();
  await db
    .collection(COLLECTION)
    .updateOne({ category }, { $set: { titleLine: data.titleLine, summary: data.summary } }, { upsert: true });
}

export async function isProfilesSeeded(): Promise<boolean> {
  const db = await getDb();
  const count = await db.collection(COLLECTION).countDocuments({});
  return count > 0;
}

export async function seedProfiles(docs: ProfileDoc[]): Promise<void> {
  const db = await getDb();
  await db.collection(COLLECTION).insertMany(docs);
}
