import { getDb } from "./mongodb";
import { encryptSecret, decryptSecret } from "@/lib/auth/crypto";
import type { PublicSettings } from "./types";

const COLLECTION = "settings";

interface SettingsRecord {
  defaultLensCategory: string;
  gmailUser: string;
  gmailAppPasswordEncrypted: string | null;
}

const DEFAULTS: SettingsRecord = {
  defaultLensCategory: "",
  gmailUser: "",
  gmailAppPasswordEncrypted: null,
};

async function getRecord(): Promise<SettingsRecord> {
  const db = await getDb();
  const doc = await db.collection<SettingsRecord>(COLLECTION).findOne({});
  if (!doc) return DEFAULTS;
  return {
    defaultLensCategory: doc.defaultLensCategory ?? "",
    gmailUser: doc.gmailUser ?? "",
    gmailAppPasswordEncrypted: doc.gmailAppPasswordEncrypted ?? null,
  };
}

// What the public site is allowed to see — no Gmail fields at all.
export async function getPublicSettings(): Promise<PublicSettings> {
  const { defaultLensCategory } = await getRecord();
  return { defaultLensCategory };
}

// What the admin settings page displays — the sender address, and whether an app password is
// configured, but never the password itself (write-only, like changing an account password).
export async function getAdminSettingsView(): Promise<{
  defaultLensCategory: string;
  gmailUser: string;
  gmailAppPasswordConfigured: boolean;
}> {
  const record = await getRecord();
  return {
    defaultLensCategory: record.defaultLensCategory,
    gmailUser: record.gmailUser,
    gmailAppPasswordConfigured: Boolean(record.gmailAppPasswordEncrypted),
  };
}

// Internal use only — the contact route decrypts credentials right before sending mail.
export async function getGmailCredentials(): Promise<{ user: string; appPassword: string } | null> {
  const record = await getRecord();
  if (!record.gmailUser || !record.gmailAppPasswordEncrypted) return null;
  return { user: record.gmailUser, appPassword: decryptSecret(record.gmailAppPasswordEncrypted) };
}

export async function updateDefaultLens(categoryId: string): Promise<void> {
  const db = await getDb();
  await db
    .collection(COLLECTION)
    .updateOne({}, { $set: { defaultLensCategory: categoryId } }, { upsert: true });
}

// `gmailAppPassword` is optional — omit it to keep the currently stored password unchanged
// (mirrors "leave blank to keep current" patterns for secrets).
export async function updateGmailSettings(data: { gmailUser: string; gmailAppPassword?: string }): Promise<void> {
  const db = await getDb();
  const $set: Partial<SettingsRecord> = { gmailUser: data.gmailUser };
  if (data.gmailAppPassword) {
    $set.gmailAppPasswordEncrypted = encryptSecret(data.gmailAppPassword);
  }
  await db.collection(COLLECTION).updateOne({}, { $set }, { upsert: true });
}

export async function isSettingsSeeded(): Promise<boolean> {
  const db = await getDb();
  const count = await db.collection(COLLECTION).countDocuments({});
  return count > 0;
}

export async function seedSettings(data: {
  defaultLensCategory: string;
  gmailUser?: string;
  gmailAppPassword?: string;
}): Promise<void> {
  const db = await getDb();
  const record: SettingsRecord = {
    defaultLensCategory: data.defaultLensCategory,
    gmailUser: data.gmailUser ?? "",
    gmailAppPasswordEncrypted: data.gmailAppPassword ? encryptSecret(data.gmailAppPassword) : null,
  };
  await db.collection(COLLECTION).insertOne(record);
}
