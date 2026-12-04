import Link from "next/link";
import {
  ArrowUpRight,
  ClipboardList,
  Gavel,
  History,
  ListOrdered,
  MessageCircle,
  Trophy,
  Users,
  Zap,
  BarChart3,
  type LucideIcon,
} from "lucide-react";
import { Suspense } from "react";
import LiveBoard from "@/components/live-board";
import { LiveBoardSkeleton } from "@/components/live-board-skeleton";
import { TOOLS } from "@/data/tools";
import { fetchLiveFeed } from "@/lib/live";

const TOOL_ICONS: Record<string, LucideIcon> = {
  auction: Gavel,
  "xi-builder": Users,
  scorer: ClipboardList,
  history: History,
  series: ListOrdered,
  "mini-game": Zap,
  players: BarChart3,
  banter: MessageCircle,
};

/**
 * The only part of the home page that waits on the network. Kept in its own
 * async component so the hero, tool cards and footer render in the static shell
 * and the scores stream in behind a skeleton instead of blocking the whole page.
 */
async function LiveScores() {
  const live = await fetchLiveFeed();
  return <LiveBoard initial={live} />;
}

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <div className="max-w-6xl mx-auto px-6 pt-16 pb-24">
        {/* Hero */}
        <header className="mb-14 max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-slate-400 mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Season 2027
          </div>
          <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight text-white mb-5">
            Your seat in the Pundit Arena.
          </h1>
          <p className="text-slate-400 text-lg leading-relaxed max-w-xl">
            Retain your six. Build the XI. Score the game. Smash the sixes.
          </p>
        </header>

        <Suspense fallback={<LiveBoardSkeleton />}>
          <LiveScores />
        </Suspense>

        {/* Tools */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {TOOLS.map((tool) => {
            const Icon = TOOL_ICONS[tool.id] ?? Trophy;
            return (
              <Link key={tool.id} href={tool.href} className="tool-card group">
                <div className="flex items-center justify-between mb-5">
                  <span className="grid h-10 w-10 place-items-center rounded-lg bg-slate-800/80 text-emerald-400 border border-slate-700/60">
                    <Icon className="h-5 w-5" />
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-slate-600 group-hover:text-emerald-400 transition-colors" />
                </div>
                <div className="text-xs font-medium text-slate-500 mb-1">
                  {tool.subtitle}
                </div>
                <h2 className="text-lg font-semibold text-white mb-2">
                  {tool.title}
                </h2>
                <p className="text-slate-400 text-sm leading-relaxed mb-5">
                  {tool.description}
                </p>
                <div className="mt-auto flex flex-wrap gap-1.5">
                  {tool.features.map((f) => (
                    <span
                      key={f}
                      className="px-2 py-0.5 rounded-md bg-slate-800/70 text-[11px] font-medium text-slate-400"
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
