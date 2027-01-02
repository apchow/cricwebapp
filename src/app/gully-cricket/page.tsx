import Image from "next/image";
import { Play } from "lucide-react";
import ToolHeader from "@/components/tool-header";

export const metadata = {
  title: "Gully Cricket — Pundit Arena",
  description:
    "A 3D last-over chase down a Bengaluru lane. One tap to swing, six balls, and a neighbour's window you must not break.",
};

// The game is a self-contained static build in public/games/gully-cricket. It
// needs the whole screen, and the CSP forbids framing, so it opens as its own
// document: a plain <a>, because next/link only routes between app pages.
const GAME_URL = "/games/gully-cricket/index.html";

const RULES = [
  { title: "Swing on time", text: "Tap when the gold ring closes on the white one. Gold goes for six, green for four, blue for ones and twos." },
  { title: "The crate is the wicket", text: "Miss a straight ball and you are out. Two outs end the chase." },
  { title: "Mind the window", text: "Break the neighbour's glass and everybody runs. You lose on the spot." },
];

export default function GullyCricketPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <ToolHeader
        eyebrow="3D Game"
        title="Gully Cricket"
        blurb="Six balls, one button, one lane. Chase the target, then a bigger one, and see how long the streak lasts."
        gradient="from-amber-300 to-orange-300"
      />
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] gap-6 items-start">
        <a href={GAME_URL} className="group relative block overflow-hidden rounded-2xl border border-white/10">
          <Image
            src="/games/gully-cricket/preview.jpg"
            alt="A batter waits for the ball in a narrow lane lined with shops"
            width={1280}
            height={720}
            priority
            className="w-full h-auto"
          />
          <span className="absolute inset-x-0 bottom-0 flex justify-center p-5 bg-gradient-to-t from-slate-950/80 to-transparent">
            <span className="btn-primary inline-flex items-center gap-2">
              <Play className="h-4 w-4" /> Play Gully Cricket
            </span>
          </span>
        </a>
        <ul className="space-y-3">
          {RULES.map((rule) => (
            <li key={rule.title} className="glass rounded-2xl p-4">
              <h2 className="text-sm font-semibold text-white">{rule.title}</h2>
              <p className="text-sm text-slate-400 mt-1">{rule.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
