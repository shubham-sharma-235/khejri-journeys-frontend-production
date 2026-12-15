import Image, { type ImageProps } from "next/image";
import type { ImageAsset } from "@/types/travel";

type Props = Omit<ImageProps, "src" | "alt" | "width" | "height"> & {
  image: ImageAsset;
  /** Override alt, e.g. "" for decorative duplicates */
  alt?: string;
};

/**
 * Wrapper around next/image for site photography.
 * Local files go through Next's optimiser; hosted dummy photos load directly
 * from the stock CDN (already resized), so no server-side fetching is needed.
 */
export function Photo({ image, alt, fill = true, ...rest }: Props) {
  return (
    <Image
      src={image.src}
      alt={alt ?? image.alt}
      {...(fill ? { fill: true } : { width: image.width, height: image.height })}
      unoptimized={image.remote || undefined}
      {...rest}
    />
  );
}
