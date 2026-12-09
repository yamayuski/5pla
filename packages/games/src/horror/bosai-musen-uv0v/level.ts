import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 集落の広場（x=-8〜8, z=0〜18）。屋外のため天井なし。スピーカー塔 tower（奥 z=15）、
 * 防災無線の操作箱 box（ポール横）、掲示板 notice、田んぼ側の人影 kid（x=-6）と woman（z=17）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const ground = b.mat("#6a6a4a");
  const wall = b.mat("#5a4a3a");
  b.room("yard", [0, 0, 9], 16, 18, 3.0, { floor: ground, wall, ceiling: b.mat("#1a1830") }, ["s"]);
  b.wallWithGap("gate-wall", "x", [0, 0, 0], 16, 3.0, [0, 1.4, 2.1], wall);
  b.door("road-gate", [-0.7, 0, 0], 1.4, 2.1, 0, b.mat("#4a4a4a"), { locked: true, interactive: false });
  b.register("tower", b.box("tower", [0.4, 5, 0.4], [0, 2.5, 15], b.mat("#3a3a3a")));
  b.box("horn", [1.4, 0.6, 0.6], [0, 4.8, 15], b.mat("#aaaaaa"), { collide: false });
  b.register("box", b.box("box", [0.6, 0.9, 0.3], [1.2, 0.45, 14.5], b.mat("#6a7a6a")));
  b.box("hut", [4, 2.4, 3], [-5, 1.2, 6], b.mat("#7a6a50"));
  b.sign("notice", ["お知らせ", "午後五時のチャイムは廃止されました"], [1.6, 0.6], [3.5, 1.4, 0.15], Math.PI, { bg: "#f0ecd8", fg: "#222" });
  b.sign("village", ["ようこそ　夕ヶ原へ", "人口　0"], [1.4, 0.5], [-3, 1.5, 2], 0, { bg: "#2a4a2a", fg: "#fff" });
  b.lamp("yard", [0, 3.0, 8], "#ffc88a", 0.6, 14, true);
  b.lamp("yard", [0, 3.0, 14], "#ffa860", 0.5, 10, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kid", [-6, 0, 12], { ...fig, cloth: "#8a3030", height: 0.7 }, false).rotation.y = Math.PI / 2;
  b.figure("woman", [0, 0, 17], { ...fig, cloth: "#e8e8e8", longHair: true, height: 1.25 }, false).rotation.y = Math.PI;
  return {};
};
