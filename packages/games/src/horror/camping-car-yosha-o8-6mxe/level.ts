import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** キャンピングカーの車内（x=-1.2〜1.2, z=0〜8の細長い車内）。二段ベッド bed, ミニキッチン kitchen, テーブル table, カーテン curtain, 乗降ドア exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a89878");
  const wall = b.mat("#b8a888");
  const ceil = b.mat("#6a5a40");
  b.room("cc", [0, 0, 4.0], 2.6, 8, 2.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 2.6, 2.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050403"), { locked: true, interactive: false });
  b.register("bed", b.box("bed", [0.9, 0.5, 1.8], [0.6, 1.4, 6.5], b.mat("#7a8a98")));
  b.register("kitchen", b.box("kitchen", [0.5, 0.9, 1.2], [-0.9, 0.45, 3], b.mat("#c0c0b8")));
  b.register("table", b.box("table", [0.7, 0.7, 0.6], [0.4, 0.35, 4.5], b.mat("#8a6a40")));
  b.register("curtain", b.box("curtain", [0.8, 1.0, 0.05], [-1.0, 1.2, 7], b.mat("#6a3a3a")));
  b.sign("cc-s", ["車内", "車中泊　（定員　三名）"], [0.9, 0.45], [0, 2.3, 7.9], Math.PI, { bg: "#605848", fg: "#f8f0d0" });
  b.lamp("cc", [0, 1.8, 2.4], "#ffe0a0", 0.09, 6, true);
  b.lamp("cc", [0, 1.8, 5.6], "#ffe0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("cc-hito", [0.0, 0, 6.8], { ...fig, cloth: "#0a0806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("cc-hito2", [0, 0, 7.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
