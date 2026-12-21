import Image from "next/image";

// Real photos from public/images/<page>/<name>.jpg
export default function Photo({ src, alt, className = "", img = "", priority = false, sizes = "(min-width: 1024px) 50vw, 100vw" }: { src: string; alt: string; className?: string; img?: string; priority?: boolean; sizes?: string }) {
  return (
    <div className={`${/\babsolute\b/.test(className) ? "" : "relative"} overflow-hidden ${className}`}>
      <Image src={`/images/${src}.jpg`} alt={alt} fill sizes={sizes} priority={priority} className={`object-cover ${img}`} />
    </div>
  );
}
