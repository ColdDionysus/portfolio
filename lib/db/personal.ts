import { getDb } from "./mongodb";
import type { PersonalDoc } from "./types";

const COLLECTION = "personal";

const DEFAULT_PERSONAL: PersonalDoc = {
  name: "",
  location: "",
  phone: "",
  email: "",
  linkedin: "",
};

export async function getPersonal(): Promise<PersonalDoc> {
  const db = await getDb();
  const doc = await db.collection<PersonalDoc>(COLLECTION).findOne({});
  if (!doc) return DEFAULT_PERSONAL;
  const { name, location, phone, email, linkedin } = doc;
  return { name, location, phone, email, linkedin };
}

export async function updatePersonal(data: PersonalDoc): Promise<void> {
  const db = await getDb();
  await db.collection<PersonalDoc>(COLLECTION).updateOne({}, { $set: data }, { upsert: true });
}

export async function isPersonalSeeded(): Promise<boolean> {
  const db = await getDb();
  const count = await db.collection(COLLECTION).countDocuments({});
  return count > 0;
}

export async function seedPersonal(data: PersonalDoc): Promise<void> {
  const db = await getDb();
  await db.collection<PersonalDoc>(COLLECTION).insertOne(data);
}
