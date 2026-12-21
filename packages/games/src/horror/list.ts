import { horrorEntries } from "virtual:horror-list";

/** 一覧表示に要る最小メタデータ。ビルド時に確定し、各作品の config/level/index は読み込まない */
export interface HorrorEntry {
  slug: string;
  title: string;
}

export function listHorrorSlugs(): string[] {
  return horrorEntries.map((entry) => entry.slug);
}

export async function listHorrorEntries(): Promise<HorrorEntry[]> {
  return horrorEntries.map((entry) => ({ ...entry }));
}
