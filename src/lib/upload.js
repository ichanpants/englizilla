import { supabase } from "./supabase";

export const MAX_UPLOAD_MB = 10;

// Perkecil gambar di browser sebelum diunggah supaya jatah penyimpanan hemat.
async function shrink(file) {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type)) return file;
  const bmp = await createImageBitmap(file);
  const k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas");
  c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
  c.getContext("2d").drawImage(bmp, 0, 0, c.width, c.height);
  const blob = await new Promise((res) => c.toBlob(res, "image/webp", 0.82));
  return blob && blob.size < file.size ? blob : file;
}

export async function uploadMedia(file, folder) {
  const body = await shrink(file);
  if (body.size > MAX_UPLOAD_MB * 1024 * 1024) throw new Error("size");
  const ext = { "image/webp": "webp", "image/jpeg": "jpg", "image/png": "png", "application/pdf": "pdf", "audio/mpeg": "mp3", "audio/mp4": "m4a", "audio/ogg": "ogg", "audio/wav": "wav" }[body.type];
  if (!ext) throw new Error("type");
  const path = `${folder}/${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage.from("media").upload(path, body, { contentType: body.type, cacheControl: "31536000" });
  if (error) throw error;
  return supabase.storage.from("media").getPublicUrl(path).data.publicUrl;
}
