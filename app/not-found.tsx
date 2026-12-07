import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-dvh flex flex-col items-center justify-center bg-bg text-text-hi">
      <h2 className="font-display text-4xl mb-4">404</h2>
      <p className="text-text-mid mb-6">Could not find the requested page.</p>
      <Link href="/" className="text-signal-500 hover:text-signal-600">
        Return Home
      </Link>
    </div>
  );
}
