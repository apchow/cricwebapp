import Link from "next/link";
import {
  ArrowUpRight,
  ClipboardList,
  Gavel,
  History,
  ListOrdered,
  MessageCircle,
  Target,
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
  "gully-cricket": Target,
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
  const [feature, ...rest] = TOOLS;
  const banter = rest[rest.length - 1];
  const grid = rest.slice(0, -1);

  const Card = ({ tool, large }: { tool: (typeof TOOLS)[number]; large?: boolean }) => {
    const Icon = TOOL_ICONS[tool.id] ?? Trophy;
    return (
      <Link
        href={tool.href}
        className={`tool-card group ${large ? "tool-card-feature md:col-span-2" : ""}`}
      >
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span
              className={`inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider ${
                large ? "text-emerald-300" : "text-slate-400"
              }`}
            >
              <Icon className="h-4 w-4" />
              {large ? "Featured simulator" : tool.subtitle}
            </span>
            <ArrowUpRight className="h-4 w-4 text-slate-600 group-hover:text-emerald-300 transition-colors" />
          </div>
          <div className="space-y-1.5">
            <h3 className={`${large ? "text-2xl" : "text-base"} font-semibold text-white`}>
              {tool.title}
            </h3>
            <p className={`text-slate-400 text-[13px] leading-[1.5] ${large ? "max-w-xl" : ""}`}>
              {tool.description}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/[0.08]">
          {tool.features.map((f) => (
            <span
              key={f}
              className="px-2 py-0.5 rounded bg-[#262a32] text-[11px] font-medium text-slate-400"
            >
              {f}
            </span>
          ))}
        </div>
      </Link>
    );
  };

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-20 space-y-12">
        {/* Hero */}
        <header className="max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-[#1c2027] border border-white/[0.08] text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Matchday suite · Season 2027
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white">
            Your seat in the Pundit Arena.
          </h1>
          <p className="text-slate-400 text-[15px] leading-relaxed">
            Retain your six. Build the XI. Score the game. Smash the sixes.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link href="/auction" className="btn-primary">
              Enter IPL Auction
            </Link>
            <a href="#tools" className="btn-ghost">
              Explore tools
            </a>
          </div>
        </header>

        <Suspense fallback={<LiveBoardSkeleton />}>
          <LiveScores />
        </Suspense>

        {/* Tools */}
        <section id="tools" className="space-y-3 scroll-mt-16">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white">Arena tools</h2>
            <span className="text-[11px] text-slate-500">{TOOLS.length} modules</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
            <Card tool={feature} large />
            {grid.map((tool) => (
              <Card key={tool.id} tool={tool} />
            ))}
            <div className="lg:col-span-3">
              <Card tool={banter} />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
