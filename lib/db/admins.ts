import { getDb, ObjectId } from "./mongodb";
import { hashPassword, verifyPassword } from "@/lib/auth/password";
import type { AdminDoc } from "./types";

const COLLECTION = "admins";

interface AdminRecord {
  _id: ObjectId;
  email: string;
  passwordHash: string;
}

export async function findAdminByEmail(email: string): Promise<AdminDoc | null> {
  const db = await getDb();
  const doc = await db.collection<AdminRecord>(COLLECTION).findOne({ email: email.toLowerCase().trim() });
  if (!doc) return null;
  return { id: doc._id.toString(), email: doc.email, passwordHash: doc.passwordHash };
}

export async function verifyAdminCredentials(email: string, password: string): Promise<AdminDoc | null> {
  const admin = await findAdminByEmail(email);
  if (!admin) return null;
  const valid = await verifyPassword(password, admin.passwordHash);
  return valid ? admin : null;
}

export async function updateAdminPassword(id: string, newPassword: string): Promise<void> {
  const db = await getDb();
  const passwordHash = await hashPassword(newPassword);
  await db.collection(COLLECTION).updateOne({ _id: new ObjectId(id) }, { $set: { passwordHash } });
}

export async function isAdminSeeded(): Promise<boolean> {
  const db = await getDb();
  const count = await db.collection(COLLECTION).countDocuments({});
  return count > 0;
}

export async function seedAdmin(email: string, password: string): Promise<void> {
  const db = await getDb();
  const passwordHash = await hashPassword(password);
  await db.collection(COLLECTION).insertOne({ email: email.toLowerCase().trim(), passwordHash });
  await db.collection(COLLECTION).createIndex({ email: 1 }, { unique: true });
}
