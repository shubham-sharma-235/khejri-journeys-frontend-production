import manifest from "./image-manifest.json";
import type { ImageAsset } from "@/types/travel";

type ManifestEntry = {
  src: string;
  width: number;
  height: number;
  alt: string;
  brief?: string;
  placeholder?: boolean;
  credit?: string;
  dummy?: { url: string; alt: string; stockId: number };
};

const entries = manifest.images as Record<string, ManifestEntry>;

export type ImageKey = keyof typeof manifest.images;

/**
 * Dummy photography switch.
 *
 * While the real photo shoot / licensing is pending, slots can show hosted
 * stock photos so the site can be judged with real imagery. They load
 * straight from the stock CDN in the visitor's browser (no download needed).
 * Set NEXT_PUBLIC_DUMMY_IMAGES=false to fall back to the local placeholder
 * files in /public/images. Replace both before launch.
 */
export const dummyImagesEnabled = process.env.NEXT_PUBLIC_DUMMY_IMAGES !== "false";

/**
 * Look up an image slot by key. All imagery is registered in
 * `image-manifest.json`, so replacing a photo is a file swap (or URL change)
 * with no component edits.
 */
export function img(key: ImageKey): ImageAsset {
  const e = entries[key];
  if (!e) throw new Error(`Unknown image key: ${String(key)}`);

  if (dummyImagesEnabled && e.dummy) {
    // The stock CDN resizes on the fly via ?w=
    const width = Math.min(2000, Math.max(1200, e.width));
    return {
      src: `${e.dummy.url}?w=${width}`,
      alt: e.dummy.alt,
      width: e.width,
      height: e.height,
      brief: e.brief,
      placeholder: true,
      remote: true,
    };
  }

  return {
    src: e.src,
    alt: e.alt,
    width: e.width,
    height: e.height,
    brief: e.brief,
    credit: e.credit,
    placeholder: e.placeholder !== false,
  };
}
