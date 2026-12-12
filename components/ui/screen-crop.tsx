import { screenshotDimensions, screenshotSrcSet } from "@/lib/assets";
import { cn } from "@/lib/utils";

/** Region of a screenshot as fractions of its width/height. */
export interface ScreenCropRegion {
  x: number;
  y: number;
  w: number;
  h: number;
}

interface ScreenCropProps {
  src: string;
  crop: ScreenCropRegion;
  alt: string;
  className?: string;
}

/** A zoomed, framed detail of a real product screen — no chrome, no overlays. */
export function ScreenCrop({ src, crop, alt, className }: ScreenCropProps) {
  const { width, height } = screenshotDimensions(src);
  const aspectRatio = (crop.w * width) / (crop.h * height);

  return (
    <div className={cn("screen-frame screen-crop", className)} style={{ aspectRatio }}>
      {/* eslint-disable-next-line @next/next/no-img-element -- static webp masters with a 1200w sibling */}
      <img
        src={src}
        srcSet={screenshotSrcSet(src)}
        sizes="(min-width: 1024px) 1800px, 200vw"
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        style={{
          width: `${100 / crop.w}%`,
          left: `${(-crop.x / crop.w) * 100}%`,
          top: `${(-crop.y / crop.h) * 100}%`,
        }}
      />
    </div>
  );
}
