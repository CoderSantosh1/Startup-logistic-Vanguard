import Image from "next/image";

// Real photos from public/images/<page>/<name>.jpg
export default function Photo({ src, alt, className = "", img = "", priority = false, sizes = "(min-width: 1024px) 50vw, 100vw" }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image src={`/images/${src}.jpg`} alt={alt} fill sizes={sizes} priority={priority} className={`object-cover ${img}`} />
    </div>
  );
}
