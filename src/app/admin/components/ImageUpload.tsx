"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import { useToast } from "./Toast";
import { Icons, kb } from "./ui";

type Kind = "product" | "og";
type Upload = { id: number; name: string; progress: number; error?: string };

/** Over this size the browser shrinks the photo first, so it fits any host's request limit. */
const PRESHRINK_BYTES = 4 * 1024 * 1024;
const PRESHRINK_SIDE = 3000;

/** Large originals → a high-quality JPEG of at most 3000 px (the server then makes the WebP). */
async function preshrink(file: File): Promise<Blob> {
  if (file.size <= PRESHRINK_BYTES) return file;
  try {
    const bmp = await createImageBitmap(file, { imageOrientation: "from-image" });
    const scale = Math.min(1, PRESHRINK_SIDE / Math.max(bmp.width, bmp.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bmp.width * scale);
    canvas.height = Math.round(bmp.height * scale);
    canvas.getContext("2d")!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
    bmp.close();
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", 0.92));
    return blob && blob.size < file.size ? blob : file;
  } catch {
    return file; // the server still compresses it
  }
}

type Result = { url: string; bytes: number; originalBytes: number };

function send(file: File, kind: Kind, onProgress: (p: number) => void): Promise<Result> {
  return preshrink(file).then(
    (blob) =>
      new Promise((resolve, reject) => {
        const body = new FormData();
        body.set("file", blob, file.name);
        body.set("kind", kind);
        const xhr = new XMLHttpRequest();
        xhr.open("POST", "/admin/upload");
        xhr.upload.onprogress = (e) => e.lengthComputable && onProgress(e.loaded / e.total);
        xhr.onload = () => {
          let json: Partial<Result> & { error?: string } = {};
          try {
            json = JSON.parse(xhr.responseText);
          } catch {}
          if (xhr.status >= 200 && xhr.status < 300 && json.url)
            resolve({ ...(json as Result), originalBytes: file.size });
          else reject(new Error(json.error || `Upload failed (${xhr.status})`));
        };
        xhr.onerror = () => reject(new Error("Network error — check your connection."));
        xhr.send(body);
      }),
  );
}

let nextId = 1;

/**
 * Photo picker for the CMS. Files are uploaded to /admin/upload, which compresses them to
 * WebP (KB-sized) and stores them on Cloudinary; the value is the list of resulting URLs.
 */
export default function ImageUpload({
  value,
  onChange,
  max,
  kind,
  invalid,
  describedBy,
}: {
  value: string[];
  onChange: (urls: string[]) => void;
  max: number;
  kind: Kind;
  invalid?: boolean;
  describedBy?: string;
}) {
  const input = useRef<HTMLInputElement>(null);
  const toast = useToast();
  const [uploads, setUploads] = useState<Upload[]>([]);
  const [drag, setDrag] = useState(false);
  // Latest list, so parallel uploads each append to the current value.
  const current = useRef(value);
  useLayoutEffect(() => {
    current.current = value;
  }, [value]);

  const room = max - value.length - uploads.filter((u) => !u.error).length;

  const addFiles = (files: FileList | File[]) => {
    const raw = [...files];
    const valid = raw.filter((f) => f.type.startsWith("image/"));
    if (valid.length < raw.length) toast.error("Only JPG, PNG, or WebP images are supported.");
    if (room <= 0 && valid.length > 0) {
      toast.error(`You can upload up to ${max} photo${max === 1 ? "" : "s"}.`);
      return;
    }
    const list = valid.slice(0, Math.max(room, 0));
    if (valid.length > list.length) {
      toast.info(
        `Only ${list.length} more photo${list.length === 1 ? "" : "s"} can be added (max ${max}).`,
      );
    }
    list.forEach((file) => {
      const id = nextId++;
      setUploads((u) => [...u, { id, name: file.name, progress: 0 }]);
      send(file, kind, (progress) =>
        setUploads((u) => u.map((x) => (x.id === id ? { ...x, progress } : x))),
      )
        .then((r) => {
          setUploads((u) => u.filter((x) => x.id !== id));
          const next = [...current.current, r.url].slice(0, max);
          current.current = next;
          onChange(next);
          toast.success(`${file.name}: ${kb(r.originalBytes)} → ${kb(r.bytes)} WebP`);
        })
        .catch((e: Error) => {
          setUploads((u) => u.filter((x) => x.id !== id));
          toast.error(e.message || `Failed to upload ${file.name}.`);
        });
    });
  };

  const move = (i: number, to: number) => {
    const next = [...value];
    const [x] = next.splice(i, 1);
    next.splice(to, 0, x);
    onChange(next);
  };

  const tile = kind === "og" ? "aspect-[1200/630] w-full max-w-md" : "aspect-[2/3] w-full";

  return (
    <div aria-describedby={describedBy}>
      <ul className={kind === "og" ? "grid gap-3" : "grid grid-cols-2 gap-3 sm:grid-cols-3"}>
        {value.map((src, i) => (
          <li key={src} className={`group bg-sand relative overflow-hidden rounded-xl ${tile}`}>
            <Image src={src} alt="" fill sizes="240px" className="object-cover" />
            {max > 1 && (
              <span className="text-ink absolute top-2 left-2 rounded-full bg-white/90 px-2 py-0.5 text-[0.65rem] font-semibold tracking-wide uppercase">
                {i === 0 ? "Main photo" : `Photo ${i + 1}`}
              </span>
            )}
            <div className="absolute inset-x-2 bottom-2 flex justify-center gap-1.5 opacity-100 transition-opacity sm:opacity-0 sm:group-focus-within:opacity-100 sm:group-hover:opacity-100">
              {max > 1 && i > 0 && (
                <>
                  <button
                    type="button"
                    onClick={() => move(i, i - 1)}
                    aria-label={`Move photo ${i + 1} left`}
                    className="text-ink grid size-8 cursor-pointer place-items-center rounded-full bg-white/95 shadow hover:bg-white"
                  >
                    <Icons.left className="size-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => move(i, 0)}
                    aria-label={`Make photo ${i + 1} the main photo`}
                    title="Make main photo"
                    className="text-gold-deep grid size-8 cursor-pointer place-items-center rounded-full bg-white/95 shadow hover:bg-white"
                  >
                    <Icons.star className="size-4" />
                  </button>
                </>
              )}
              {max > 1 && i < value.length - 1 && (
                <button
                  type="button"
                  onClick={() => move(i, i + 1)}
                  aria-label={`Move photo ${i + 1} right`}
                  className="text-ink grid size-8 cursor-pointer place-items-center rounded-full bg-white/95 shadow hover:bg-white"
                >
                  <Icons.right className="size-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() => onChange(value.filter((_, j) => j !== i))}
                aria-label={`Remove photo ${i + 1}`}
                className="grid size-8 cursor-pointer place-items-center rounded-full bg-white/95 text-red-600 shadow hover:bg-white"
              >
                <Icons.trash className="size-4" />
              </button>
            </div>
          </li>
        ))}

        {uploads.map((u) => (
          <li
            key={u.id}
            className={`relative flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed p-3 text-center text-xs ${tile} ${u.error ? "border-red-300 bg-red-50 text-red-700" : "border-ink/20 bg-ivory text-ink/60"}`}
          >
            {u.error ? (
              <>
                <Icons.alert className="size-5" />
                <span className="line-clamp-4">{u.error}</span>
                <button
                  type="button"
                  onClick={() => setUploads((x) => x.filter((y) => y.id !== u.id))}
                  className="font-semibold underline"
                >
                  Dismiss
                </button>
              </>
            ) : (
              <>
                <span className="line-clamp-2 break-all">{u.name}</span>
                <span className="bg-ink/10 h-1.5 w-3/4 overflow-hidden rounded-full">
                  <span
                    className="bg-gold block h-full transition-[width]"
                    style={{ width: `${Math.round(u.progress * 100)}%` }}
                  />
                </span>
                <span>{u.progress < 1 ? "Uploading…" : "Compressing to WebP…"}</span>
              </>
            )}
          </li>
        ))}

        {room > 0 && (
          <li className={tile}>
            <button
              type="button"
              onClick={() => input.current?.click()}
              onDragOver={(e) => {
                e.preventDefault();
                setDrag(true);
              }}
              onDragLeave={() => setDrag(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDrag(false);
                addFiles(e.dataTransfer.files);
              }}
              className={`flex size-full cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed p-4 text-center transition-colors ${drag ? "border-gold bg-gold/5" : invalid ? "border-red-400 bg-red-50/50" : "border-ink/15 bg-ivory/60 hover:border-gold hover:bg-gold/5"}`}
            >
              <Icons.upload className="text-gold-deep size-6" />
              <span className="text-ink text-sm font-semibold">
                {value.length ? "Add photo" : "Upload photo"}
              </span>
              <span className="text-ink/50 text-xs">
                Drop or click · JPG, PNG, WebP
                <br />
                Saved as compressed WebP
              </span>
            </button>
          </li>
        )}
      </ul>
      <input
        ref={input}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        multiple={max - value.length > 1}
        className="sr-only"
        tabIndex={-1}
        onChange={(e) => {
          if (e.target.files) addFiles(e.target.files);
          e.target.value = "";
        }}
      />
    </div>
  );
}
