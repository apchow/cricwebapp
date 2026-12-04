import Link from "next/link";
import { ArrowLeft } from "lucide-react";

/**
 * Shared page header for the tool screens: eyebrow, gradient title, blurb and
 * the way back to the hub. The XI builder keeps its centred hero instead.
 */
export default function ToolHeader({
  eyebrow,
  title,
  blurb,
  gradient: _gradient,
}: {
  eyebrow: string;
  title: string;
  blurb: string;
  gradient: string;
}) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-4 mb-8">
      <div>
        <div className="text-xs font-semibold uppercase tracking-widest text-emerald-400 mb-2">
          {eyebrow}
        </div>
        <h1
          className={`text-3xl sm:text-4xl font-semibold tracking-tight text-white`}
        >
          {title}
        </h1>
        <p className="text-slate-400 mt-2 max-w-lg">{blurb}</p>
      </div>
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-sm text-slate-400 hover:text-white transition-colors"
      >
        <ArrowLeft className="h-4 w-4" /> Back to hub
      </Link>
    </header>
  );
}
