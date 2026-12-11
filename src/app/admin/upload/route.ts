import { NextResponse } from "next/server";
import { getAdmin } from "@/lib/auth/admin";
import { cloudinaryConfig, uploadImage } from "@/lib/cloudinary";
import { compressToWebp, imageKinds, type ImageKind } from "@/lib/compress-image";

/** Largest file accepted (the browser pre-shrinks anything over ~4 MB before sending). */
const MAX_BYTES = 25 * 1024 * 1024;
const ACCEPTED = /^image\/(jpeg|png|webp|avif|tiff|gif)$/;

/**
 * POST multipart `file` + `kind` ("product" | "og"). Compresses the image to WebP within its
 * KB budget, uploads it to Cloudinary and returns `{ url, bytes, originalBytes, width, height }`.
 */
export async function POST(request: Request) {
  if (!(await getAdmin())) {
    return NextResponse.json(
      { error: "Your session has ended. Please sign in again." },
      { status: 401 },
    );
  }
  if (!cloudinaryConfig()) {
    return NextResponse.json(
      { error: "Image uploads are not set up yet: add the CLOUDINARY_* keys to the environment." },
      { status: 503 },
    );
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ error: "The upload could not be read." }, { status: 400 });
  }
  const file = form.get("file");
  const kind = String(form.get("kind") ?? "product");
  if (!(file instanceof File))
    return NextResponse.json({ error: "No file received." }, { status: 400 });
  if (!(kind in imageKinds))
    return NextResponse.json({ error: "Unknown image kind." }, { status: 400 });
  if (file.type && !ACCEPTED.test(file.type)) {
    return NextResponse.json({ error: "Please choose a JPG, PNG or WebP photo." }, { status: 415 });
  }
  if (file.size > MAX_BYTES) {
    return NextResponse.json({ error: "That file is over 25 MB." }, { status: 413 });
  }

  try {
    const img = await compressToWebp(Buffer.from(await file.arrayBuffer()), kind as ImageKind);
    const base =
      file.name
        .replace(/\.[^.]+$/, "")
        .replace(/[^\w-]+/g, "-")
        .slice(0, 60) || "photo";
    const { url, bytes } = await uploadImage(
      img.data,
      kind === "og" ? "seo" : "products",
      `${base}.webp`,
    );
    return NextResponse.json({
      url,
      bytes,
      originalBytes: file.size,
      width: img.width,
      height: img.height,
    });
  } catch (e) {
    console.error("[cms] upload failed", e);
    const message =
      e instanceof Error && /too small|Not a readable/.test(e.message)
        ? e.message
        : "The photo could not be processed or uploaded. Please try another file.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
