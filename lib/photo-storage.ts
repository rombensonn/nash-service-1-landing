import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const allowedTypes = new Set(["image/jpeg", "image/png", "image/webp"]);
const maxPhotoSize = 5 * 1024 * 1024;

export async function saveLeadPhoto(file: File | null): Promise<string | null> {
  if (!file || file.size === 0) {
    return null;
  }

  if (!allowedTypes.has(file.type)) {
    throw new Error("Можно прикрепить только jpg, jpeg, png или webp");
  }

  if (file.size > maxPhotoSize) {
    throw new Error("Фото должно быть не больше 5 МБ");
  }

  const uploadDir = path.join(process.cwd(), ".private", "uploads");
  await mkdir(uploadDir, { recursive: true });

  const buffer = Buffer.from(await file.arrayBuffer());
  const sanitized = await sharp(buffer)
    .rotate()
    .webp({ quality: 86 })
    .toBuffer();

  const fileName = `${new Date().toISOString().slice(0, 10)}-${randomUUID()}.webp`;
  await writeFile(path.join(uploadDir, fileName), sanitized, { flag: "wx" });

  return `private://lead-photos/${fileName}`;
}
