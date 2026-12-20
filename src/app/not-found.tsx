import Link from 'next/link';
import { ArrowLeft, Compass } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-5 px-4">
      <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-[#d9661f]">
        <Compass className="w-6 h-6" />
      </div>
      <div className="space-y-2">
        <h1 className="font-serif text-4xl font-normal tracking-tight text-[#111216] tabular-nums">
          404 — Page Not Found
        </h1>
        <p className="text-sm text-zinc-600 max-w-md mx-auto">
          The requested agent skill, documentation, or route does not exist or has been relocated in the registry.
        </p>
      </div>
      <Link
        href="/catalog"
        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#d9661f] hover:bg-[#c25615] text-white font-semibold text-xs transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Explore Skills Catalog
      </Link>
    </div>
  );
}
