/**
 * BURAK demo data seeder: menu products and customer accounts.
 *
 *   npm run seed             # insert missing demo records
 *   npm run seed -- --dry-run  # report what would happen, write nothing
 *
 * Safety and idempotency:
 * - Additive only. Nothing is ever updated or deleted.
 * - Each seed record gets a deterministic ObjectId derived from its seed key
 *   (sha1("burak-seed:<kind>:<key>")), which doubles as the seed identifier, so a re-run skips
 *   records that already exist. No schema change is needed.
 * - Before inserting, the existing unique keys are checked (products: name+size+volume; members:
 *   nick and phone). A clash with a non-seed record is reported and skipped, never overwritten.
 * - Records are created through the existing services (ProductService.createNewProduct and
 *   MemberService.signup), so validation and bcrypt hashing match the real application.
 */
import "dotenv/config";
import crypto from "crypto";
import fs from "fs";
import path from "path";
import mongoose, { Types } from "mongoose";

import ProductModel from "../schema/Product.schema";
import MemberModel from "../schema/Member.model";
import ProductService from "../model/Product.service";
import MemberService from "../model/Member.service";
import { ProductSize, ProductVolume } from "../libs/enums/product.enum";
import { MemberStatus, MemberType } from "../libs/enums/member.enums";
import { ProductInput } from "../libs/types/product";
import { MemberInput } from "../libs/types/member";
import { seedProducts, SeedProduct } from "./data/products";
import { seedMembers, SeedMember } from "./data/members";

const DRY_RUN = process.argv.includes("--dry-run");
const SEED_NAMESPACE = "burak-seed";
/** Shared password for non-demo seeded customers. Override with SEED_CUSTOMER_PASSWORD. */
const DEFAULT_CUSTOMER_PASSWORD =
  process.env.SEED_CUSTOMER_PASSWORD || "BurakGuest#2026";

/** Project root (works from both src/seed and dist/seed). The app serves ./uploads from here. */
const PROJECT_ROOT = path.resolve(__dirname, "..", "..");

type Outcome = "created" | "exists" | "conflict" | "failed" | "would-create";
interface Summary {
  created: number;
  exists: number;
  conflict: number;
  failed: number;
  "would-create": number;
}
const newSummary = (): Summary => ({
  created: 0,
  exists: 0,
  conflict: 0,
  failed: 0,
  "would-create": 0,
});

const log = {
  info: (msg: string) => console.info(`[seed] ${msg}`),
  ok: (msg: string) => console.info(`[seed]   ✔ ${msg}`),
  skip: (msg: string) => console.info(`[seed]   • ${msg}`),
  warn: (msg: string) => console.warn(`[seed]   ⚠ ${msg}`),
  error: (msg: string) => console.error(`[seed]   ✖ ${msg}`),
};

/** Deterministic ObjectId: the seed identifier for a record. */
export const seedObjectId = (kind: string, key: string): Types.ObjectId =>
  new Types.ObjectId(
    crypto
      .createHash("sha1")
      .update(`${SEED_NAMESPACE}:${kind}:${key}`)
      .digest("hex")
      .slice(0, 24),
  );

/**
 * Downloads an image to `uploads/<folder>/<fileName>` once and returns the relative path that is
 * stored in the database, e.g. "uploads/products/seed-adana-kebab.jpg".
 */
async function ensureImage(
  url: string,
  folder: "products" | "members",
  fileName: string,
): Promise<string> {
  const relativePath = path.posix.join("uploads", folder, fileName);
  const absolutePath = path.join(PROJECT_ROOT, relativePath);

  if (fs.existsSync(absolutePath) && fs.statSync(absolutePath).size > 0) {
    return relativePath;
  }
  if (DRY_RUN) return relativePath;

  const response = await fetch(url, { signal: AbortSignal.timeout(20000) });
  const contentType = response.headers.get("content-type") || "";
  if (!response.ok || !contentType.startsWith("image/")) {
    throw new Error(
      `image download failed (${response.status} ${contentType}) for ${url}`,
    );
  }
  const buffer = Buffer.from(await response.arrayBuffer());
  await fs.promises.mkdir(path.dirname(absolutePath), { recursive: true });
  const tmpPath = `${absolutePath}.part`;
  await fs.promises.writeFile(tmpPath, buffer);
  await fs.promises.rename(tmpPath, absolutePath);
  return relativePath;
}

/* ─────────────────────────── Products ─────────────────────────── */

async function seedProduct(
  productService: ProductService,
  item: SeedProduct,
): Promise<Outcome> {
  const _id = seedObjectId("product", item.key);
  // Mirror the schema defaults so the natural key matches what is stored.
  const productSize = item.productSize ?? ProductSize.NORMAL;
  const productVolume = item.productVolume ?? ProductVolume.ONE;
  const label = `${item.productName} [${item.productCollection} · ${
    item.productVolume !== undefined ? `${productVolume}L` : productSize
  }]`;
  const imageFile = `seed-${item.key}.jpg`;

  if (await ProductModel.exists({ _id })) {
    // Re-download the image if this machine is missing it (uploads/ is git-ignored).
    await ensureImage(item.imageUrl, "products", imageFile).catch((err) =>
      log.warn(`${label}: ${(err as Error).message}`),
    );
    log.skip(`${label} already seeded`);
    return "exists";
  }

  const clash = await ProductModel.findOne(
    { productName: item.productName, productSize, productVolume },
    { _id: 1 },
  ).lean();
  if (clash) {
    log.warn(
      `${label} skipped: a non-seed product with the same name/size/volume exists (${clash._id})`,
    );
    return "conflict";
  }

  let imagePath: string;
  try {
    imagePath = await ensureImage(item.imageUrl, "products", imageFile);
  } catch (err) {
    log.error(`${label} skipped: ${(err as Error).message}`);
    return "failed";
  }

  if (DRY_RUN) {
    log.ok(`${label} would be created (${item.productPrice} KRW)`);
    return "would-create";
  }

  const input = {
    _id,
    productStatus: item.productStatus,
    productCollection: item.productCollection,
    productName: item.productName,
    productPrice: item.productPrice,
    productLeftCount: item.productLeftCount,
    productSize,
    productVolume,
    productDesc: item.productDesc,
    productImages: [imagePath],
  } as ProductInput & { _id: Types.ObjectId };

  try {
    await productService.createNewProduct(input);
    log.ok(`${label} created (${item.productPrice} KRW, ${item.productStatus})`);
    return "created";
  } catch (err) {
    log.error(`${label} failed: ${(err as Error).message}`);
    return "failed";
  }
}

/* ─────────────────────────── Members ─────────────────────────── */

async function seedMember(
  memberService: MemberService,
  item: SeedMember,
): Promise<Outcome> {
  const _id = seedObjectId("member", item.memberNick);
  const label = `${item.memberNick} (${item.memberPhone})`;

  if (await MemberModel.exists({ _id })) {
    await ensureImage(
      item.avatarUrl,
      "members",
      `seed-${item.memberNick}.jpg`,
    ).catch((err) => log.warn(`${label}: ${(err as Error).message}`));
    log.skip(`${label} already seeded`);
    return "exists";
  }

  const clash = await MemberModel.findOne(
    { $or: [{ memberNick: item.memberNick }, { memberPhone: item.memberPhone }] },
    { _id: 1, memberNick: 1 },
  ).lean();
  if (clash) {
    log.warn(
      `${label} skipped: nick or phone already used by non-seed member "${clash.memberNick}" (${clash._id})`,
    );
    return "conflict";
  }

  // The avatar is optional, so a failed download should not block the account.
  let memberImage = "";
  try {
    memberImage = await ensureImage(
      item.avatarUrl,
      "members",
      `seed-${item.memberNick}.jpg`,
    );
  } catch (err) {
    log.warn(`${label}: avatar unavailable, continuing without it (${(err as Error).message})`);
  }

  if (DRY_RUN) {
    log.ok(`${label} would be created`);
    return "would-create";
  }

  const input = {
    _id,
    memberType: MemberType.USER,
    memberStatus: MemberStatus.ACTIVE,
    memberNick: item.memberNick,
    memberPhone: item.memberPhone,
    memberPassword: item.password ?? DEFAULT_CUSTOMER_PASSWORD,
    memberAddress: item.memberAddress,
    memberDesc: item.memberDesc,
    memberImage,
  } as MemberInput & { _id: Types.ObjectId; memberAddress: string };

  try {
    // Same code path as POST /member/signup: bcrypt.genSalt() + bcrypt.hash().
    await memberService.signup(input);
    log.ok(`${label} created`);
    return "created";
  } catch (err) {
    log.error(`${label} failed: ${(err as Error).message}`);
    return "failed";
  }
}

/* ─────────────────────────── Runner ─────────────────────────── */

async function run(): Promise<void> {
  if (!process.env.MONGO_URL) throw new Error("MONGO_URL is not set (.env)");

  mongoose.set("strictQuery", false);
  await mongoose.connect(process.env.MONGO_URL);
  log.info(
    `connected to MongoDB database "${mongoose.connection.name}"${DRY_RUN ? " (DRY RUN: nothing will be written)" : ""}`,
  );

  const restaurant = await MemberModel.exists({
    memberType: MemberType.RESTAURANT,
  });
  if (!restaurant) {
    log.warn(
      "no RESTAURANT member exists. Products will still be seeded, but GET /member/restaurant returns 404 until one is created via /admin/signup.",
    );
  }

  const productService = new ProductService();
  const memberService = new MemberService();

  log.info(`seeding ${seedProducts.length} products…`);
  const productSummary = newSummary();
  for (const item of seedProducts) {
    productSummary[await seedProduct(productService, item)]++;
  }

  log.info(`seeding ${seedMembers.length} customer accounts…`);
  const memberSummary = newSummary();
  for (const item of seedMembers) {
    memberSummary[await seedMember(memberService, item)]++;
  }

  const fmt = (s: Summary) =>
    DRY_RUN
      ? `would create ${s["would-create"]}, already seeded ${s.exists}, conflicts ${s.conflict}, failed ${s.failed}`
      : `created ${s.created}, already seeded ${s.exists}, conflicts ${s.conflict}, failed ${s.failed}`;
  log.info("──────── summary ────────");
  log.info(`products: ${fmt(productSummary)}`);
  log.info(`members:  ${fmt(memberSummary)}`);

  if (productSummary.failed || memberSummary.failed) process.exitCode = 1;
}

run()
  .catch((err) => {
    log.error(`seed aborted: ${(err as Error).stack || err}`);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect().catch(() => undefined);
    log.info("database connection closed");
  });
