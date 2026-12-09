import type { AbstractEngine } from "@babylonjs/core/Engines/abstractEngine";
import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * ホラー候補の起動口。apps/web から `?horror=<slug>` で呼ばれる。
 * 各作品は packages/games/src/horror/<slug>/index.ts で `start` を export するだけで
 * ここに自動登録される（import.meta.glob）ので、作品を足してもこのファイルは変わらない。
 */
export interface HorrorHandle {
	render(): void;
}

interface HorrorModule {
	start(
		engine: AbstractEngine,
		canvas: HTMLCanvasElement,
	): Promise<HorrorHandle>;
}

interface HorrorConfigModule {
	config: HorrorConfig;
}

export interface HorrorEntry {
	slug: string;
	title: string;
}

const modules = import.meta.glob<HorrorModule>("./*/index.ts");
const configs = import.meta.glob<HorrorConfigModule>("./*/config.ts");

export function listHorrorSlugs(): string[] {
	return Object.keys(modules).map((k) => k.split("/")[1] ?? k);
}

export async function listHorrorEntries(): Promise<HorrorEntry[]> {
	const entries = await Promise.all(
		listHorrorSlugs().map(async (slug): Promise<HorrorEntry> => {
			const load = configs[`./${slug}/config.ts`];
			if (!load) {
				return { slug, title: slug };
			}
			const mod = await load();
			return { slug, title: mod.config.title };
		}),
	);

	return entries
		.sort((a, b) => a.slug.localeCompare(b.slug, "en"));
}

export async function startHorror(
	engine: AbstractEngine,
	canvas: HTMLCanvasElement,
	slug: string,
): Promise<HorrorHandle | null> {
	const load = modules[`./${slug}/index.ts`];
	if (!load) {
		console.warn(`horror "${slug}" not found`, listHorrorSlugs());
		return null;
	}
	const mod = await load();
	return mod.start(engine, canvas);
}
