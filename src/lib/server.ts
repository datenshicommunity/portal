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

/** Asks the server and picks from the answer what the page shows. The fallback is used for every kind of failure. */
async function get<T, R>(path: string, pick: (answer: T) => R, fallback: R): Promise<R> {
  try {
    const res = await fetch(`${SERVER}/api/v1/${path}`, { signal: AbortSignal.timeout(5000) });
    if (!res.ok) throw new Error(`status ${res.status}`);
    return pick(await res.json());
  } catch (error) {
    console.error(`No live data from ${path}:`, error instanceof Error ? error.message : error);
    return fallback;
  }
}

const player = ({ id, username, avatar }: Player): Player => ({ id, username, avatar: avatar ?? `https://a.datenshi.pw/${id}` });

/** "Artist - Title [Difficulty]" as the server sends it. */
function parseSong(name: string) {
  const match = /^.*? - (.*?) \[(.*)\]$/.exec(name);
  return { title: match?.[1] ?? name, difficulty: match?.[2] ?? "" };
}

/** Live data of the osu! server for the home page. Every part is empty when it can't be had, so the page never depends on it. */
export async function getServerData(): Promise<ServerData> {
  const [boards, firsts, players] = await Promise.all([
    get<Ladder, Board[]>(
      "home/ladder",
      (answer) =>
        answer.boards.map(({ mode, smode, first }) => ({
          mode,
          style: smode,
          first: first ? { ...player(first), pp: Math.round(first.pp) } : null,
        })),
      [],
    ),
    get<Firsts, FirstPlace[]>(
      "home/firsts",
      (answer) =>
        answer.scores
          // A beatmap the server does not know has no cover and no page.
          .filter((score) => score.user && score.beatmap?.beatmapset_id > 0 && score.beatmap.song_name)
          .map((score) => ({
            player: player(score.user),
            pp: Math.round(score.pp),
            accuracy: score.accuracy ?? 0,
            mode: score.mode,
            style: score.smode,
            beatmap: score.beatmap.beatmap_id,
            set: score.beatmap.beatmapset_id,
            ...parseSong(score.beatmap.song_name),
          })),
      [],
    ),
    get<{ registered_players?: number }, number | null>("stats", (answer) => answer.registered_players ?? null, null),
  ]);
  return { players, boards, firsts };
}

export const beatmapUrl = ({ set, mode, beatmap }: FirstPlace) =>
  `${SERVER}/beatmapsets/${set}#${MODES[mode]?.path ?? "osu"}/${beatmap}`;

/** Cover art of a beatmap set as a background, so a set without a cover just stays plain. */
export const coverStyle = (set: number, size: "card" | "list") => ({
  backgroundImage: `url(https://assets.ppy.sh/beatmaps/${set}/covers/${size}@2x.jpg)`,
});
