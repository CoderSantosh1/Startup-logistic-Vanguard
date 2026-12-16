import Link from "next/link";
export default function NotFound() {
  return (
    <div className="wrap py-32 text-center">
      <h1 className="text-5xl font-bold">This parcel went astray</h1>
      <p className="mt-4 text-mute">The page you asked for does not exist.</p>
      <Link href="/" className="btn btn-fill mt-8">Back to home</Link>
    </div>
  );
}
