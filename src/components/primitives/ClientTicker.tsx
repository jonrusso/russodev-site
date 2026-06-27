import { clients, type Client } from "@/content/clients";

function TickerItem({ client }: { client: Client }) {
  // Initials stand in for a real avatar until logos are supplied (BUILD-SOP §8).
  const initials = client.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <li className="flex shrink-0 items-center gap-3 px-8">
      <span
        className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 font-ui text-[10px] font-medium tracking-wide text-accent"
        aria-hidden
      >
        {initials}
      </span>
      <span className="font-ui text-[13px] text-white">{client.name}</span>
      <span className="font-ui text-[13px] font-extralight text-white/70">
        {client.metric}
      </span>
      <span className="px-1 text-white/15" aria-hidden>
        /
      </span>
    </li>
  );
}

/**
 * Social-proof ticker (Jhonattan): dark band, seamless infinite marquee.
 * The list is rendered twice and the track translates -50% so the loop is
 * gapless. Pauses on hover; disabled under prefers-reduced-motion (globals.css).
 */
export default function ClientTicker() {
  return (
    <div
      className="w-full overflow-hidden border-y border-white/10 py-4"
      style={{ background: "var(--surface)" }}
      aria-label="Selected clients and results (placeholder)"
    >
      <ul className="marquee-track [&:hover]:[animation-play-state:paused]">
        {[...clients, ...clients].map((client, i) => (
          <TickerItem key={`${client.name}-${i}`} client={client} />
        ))}
      </ul>
    </div>
  );
}
