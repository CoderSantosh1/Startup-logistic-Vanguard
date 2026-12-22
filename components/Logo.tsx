// Animated logo from public/images/logo. A still frame is shown when reduced motion is on.
export default function Logo({ className = "size-12" }: { className?: string }) {
  return (
    <picture className="logo shrink-0">
      <source srcSet="/images/logo/logo.png" media="(prefers-reduced-motion: reduce)" />
      <img src="/images/logo/logo.gif" alt="" width={192} height={192} className={className} />
    </picture>
  );
}
