/* eslint-disable @next/next/no-img-element */
import manifest from "@/lib/images.json";

type Name = keyof typeof manifest;

type Props = {
  name: Name;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  /** Art-directed source for small screens (portrait crop). */
  mobile?: Name;
  style?: React.CSSProperties;
};

const src = (n: Name, w: number) => `/img/${n}-${w}.avif`;
const set = (n: Name) => manifest[n].widths.map((w) => `${src(n, w)} ${w}w`).join(", ");

/**
 * Pre-sized AVIF files from /public/img with a real srcset, so the browser
 * downloads only the width it needs. next.config sets images.unoptimized.
 */
export default function Img({ name, alt, sizes, priority, className, mobile, style }: Props) {
  const m = manifest[name];
  const img = (
    <img
      src={src(name, m.widths[m.widths.length - 1])}
      srcSet={set(name)}
      sizes={sizes}
      width={m.w}
      height={m.h}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding={priority ? "sync" : "async"}
      className={className}
      style={style}
    />
  );
  if (!mobile) return img;
  return (
    <picture>
      <source media="(max-width: 640px)" srcSet={set(mobile)} sizes="100vw" />
      {img}
    </picture>
  );
}
