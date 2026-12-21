import type { AbstractEngine } from "@babylonjs/core/Engines/abstractEngine";

/**
 * ホラー候補の起動口。apps/web から `?horror=<slug>` で呼ばれる。
 * 各作品は packages/games/src/horror/<slug>/index.ts で `start` を export するだけで
 * ここに自動登録される（import.meta.glob）ので、作品を足してもこのファイルは変わらない。
 * 実体はアクセス時に動的 import する。一覧データは ./list（ビルド時に確定）にある。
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

const modules = import.meta.glob<HorrorModule>("./*/index.ts");

/** startHorror で起動できる slug。glob のキーだけで、作品の中身は読み込まない */
export function listStartableHorrorSlugs(): string[] {
	return Object.keys(modules).map((k) => k.split("/")[1] ?? k);
}

export async function startHorror(
	engine: AbstractEngine,
	canvas: HTMLCanvasElement,
	slug: string,
): Promise<HorrorHandle | null> {
	const load = modules[`./${slug}/index.ts`];
	if (!load) {
		console.warn(`horror "${slug}" not found`);
		return null;
	}
	const mod = await load();
	return mod.start(engine, canvas);
}
