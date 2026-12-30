export const SERVER = "https://osu.datenshi.pw";
export const DOWNLOAD = `${SERVER}/download`;
export const REGISTER = `${SERVER}/register`;

export const MODES = [
  { name: "osu!", slug: "osu", path: "osu" },
  { name: "Taiko", slug: "taiko", path: "taiko" },
  { name: "Catch", slug: "catch", path: "fruits" },
  { name: "Mania", slug: "mania", path: "mania" },
] as const;

export const STYLES = [
  { name: "Vanilla", slug: "vanilla" },
  { name: "Relax", slug: "relax" },
  { name: "ScoreV2", slug: "scorev2" },
] as const;

/** Mania has no Relax. */
export const hasBoard = (mode: number, style: number) => !(mode === 3 && style === 1);

interface Player {
  id: number;
  username: string;
  avatar: string;
}

export interface Board {
  mode: number;
  style: number;
  first: (Player & { pp: number }) | null;
}

export interface FirstPlace {
  player: Player;
  pp: number;
  accuracy: number;
  mode: number;
  style: number;
  beatmap: number;
  set: number;
  title: string;
  difficulty: string;
}

export interface ServerData {
  players: number | null;
  boards: Board[];
  firsts: FirstPlace[];
}

interface Ladder {
  boards: { mode: number; smode: number; first?: (Player & { pp: number }) | null }[];
}

interface Firsts {
  scores: {
    user: Player;
    pp: number;
    accuracy: number;
    mode: number;
    smode: number;
    beatmap: { beatmap_id: number; beatmapset_id: number; song_name: string };
  }[];
}

/** What the server answered. Nothing about it is certain, so every part is read on its own. */
export interface Answers {
  ladder?: unknown;
  firsts?: unknown;
  stats?: unknown;
}

const player = ({ id, username, avatar }: Player): Player => ({ id, username, avatar: avatar ?? `https://a.datenshi.pw/${id}` });

/** "Artist - Title [Difficulty]" as the server sends it. */
function parseSong(name: string) {
  const match = /^.*? - (.*?) \[(.*)\]$/.exec(name);
  return { title: match?.[1] ?? name, difficulty: match?.[2] ?? "" };
}

function attempt<T>(read: () => T, fallback: T): T {
  try {
    return read();
  } catch {
    return fallback;
  }
}

/** Picks what the home page shows. A part that is missing or broken stays empty, so the page never depends on it. */
export function readAnswers({ ladder, firsts, stats }: Answers): ServerData {
  return {
    players: attempt(() => (stats as { registered_players?: number }).registered_players ?? null, null),
    boards: attempt<Board[]>(
      () =>
        (ladder as Ladder).boards.map(({ mode, smode, first }) => ({
          mode,
          style: smode,
          first: first ? { ...player(first), pp: Math.round(first.pp) } : null,
        })),
      [],
    ),
    firsts: attempt<FirstPlace[]>(
      () =>
        (firsts as Firsts).scores
          // A beatmap the server does not know has no cover and no page.
          .filter((score) => score.user && score.beatmap?.beatmapset_id > 0 && score.beatmap.song_name)
          .map((score) => ({
            player: player(score.user),
            pp: Math.round(score.pp),
            accuracy: Number(score.accuracy) || 0,
            mode: score.mode,
            style: score.smode,
            beatmap: score.beatmap.beatmap_id,
            set: score.beatmap.beatmapset_id,
            ...parseSong(score.beatmap.song_name),
          })),
      [],
    ),
  };
}

async function ask(path: string): Promise<unknown> {
  try {
    const res = await fetch(`${SERVER}/api/v1/${path}`, { signal: AbortSignal.timeout(8000) });
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  }
}

/** Boards and first places of this moment, for the browser. The page brings those of its last build, see scripts/server-data.mjs. */
export async function getLatest() {
  const [ladder, firsts] = await Promise.all([ask("home/ladder"), ask("home/firsts")]);
  return readAnswers({ ladder, firsts });
}

export const beatmapUrl = ({ set, mode, beatmap }: FirstPlace) =>
  `${SERVER}/beatmapsets/${set}#${MODES[mode]?.path ?? "osu"}/${beatmap}`;

/** Cover art of a beatmap set as a background, so a set without a cover just stays plain. */
export const coverStyle = (set: number, size: "card" | "list") => ({
  backgroundImage: `url(https://assets.ppy.sh/beatmaps/${set}/covers/${size}@2x.jpg)`,
});
