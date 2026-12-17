import { parseMoves } from "../../bryan/defence";
import { OPPONENT_OKIZEME_SLUGS } from "../../tekken/opponent-clips";

const opponents = new Set(Object.values(OPPONENT_OKIZEME_SLUGS));

export async function GET(request: Request) {
  const slug = new URL(request.url).searchParams.get("character");
  if (!slug || !opponents.has(slug))
    return Response.json({ error: "Unknown opponent" }, { status: 400 });
  try {
    const response = await fetch("https://okizeme.gg/api/" + slug, {
      next: { revalidate: 86400 },
      signal: AbortSignal.timeout(8500),
    });
    if (!response.ok) throw new Error("Move database unavailable");
    const moves = parseMoves(await response.json());
    if (!moves.length) throw new Error("Move data unavailable");
    return Response.json(moves, {
      headers: {
        "Cache-Control":
          "public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400",
      },
    });
  } catch {
    return Response.json({ error: "Move data unavailable" }, { status: 503 });
  }
}
