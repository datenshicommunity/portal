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

type Raw<T> = T & { smode: number };

async function get<T>(path: string): Promise<Partial<T>> {
  try {
    const res = await fetch(`${SERVER}/api/v1/${path}`, { signal: AbortSignal.timeout(5000) });
    return res.ok ? await res.json() : {};
  } catch {
    return {};
  }
}

const player = ({ id, username, avatar }: Player): Player => ({ id, username, avatar });

/** "Artist - Title [Difficulty]" as the server sends it. */
function parseSong(name: string) {
  const match = /^.*? - (.*) \[(.*)\]$/.exec(name);
  return { title: match?.[1] ?? name, difficulty: match?.[2] ?? "" };
}

/**
 * Live data of the osu! server for the home page. Every part is empty when the server does not answer, so the page never
 * depends on it. Fetched while the page is built, because the browser may not call the API from this domain.
 */
export async function getServerData(): Promise<ServerData> {
  const [ladder, firsts, stats] = await Promise.all([
    get<{ boards: Raw<{ mode: number; first: (Player & { pp: number }) | null }>[] }>("home/ladder"),
    get<{
      scores: Raw<{
        user: Player;
        pp: number;
        accuracy: number;
        mode: number;
        beatmap: { beatmap_id: number; beatmapset_id: number; song_name: string };
      }>[];
    }>("home/firsts"),
    get<{ registered_players: number }>("stats"),
  ]);
  return {
    players: stats.registered_players ?? null,
    boards: (ladder.boards ?? []).map(({ mode, smode, first }) => ({
      mode,
      style: smode,
      first: first && { ...player(first), pp: Math.round(first.pp) },
    })),
    firsts: (firsts.scores ?? []).map((score) => ({
      player: player(score.user),
      pp: Math.round(score.pp),
      accuracy: score.accuracy,
      mode: score.mode,
      style: score.smode,
      beatmap: score.beatmap.beatmap_id,
      set: score.beatmap.beatmapset_id,
      ...parseSong(score.beatmap.song_name),
    })),
  };
}

export const beatmapUrl = ({ set, mode, beatmap }: FirstPlace) =>
  `${SERVER}/beatmapsets/${set}#${MODES[mode]?.path ?? "osu"}/${beatmap}`;

/** Cover art of a beatmap set as a background, so a set without a cover just stays plain. */
export const coverStyle = (set: number, size: "card" | "list") => ({
  backgroundImage: `url(https://assets.ppy.sh/beatmaps/${set}/covers/${size}@2x.jpg)`,
});
