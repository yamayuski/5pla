import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 工事現場のプレハブ事務所（x=-2.5〜2.5, z=0〜10）。日報 nippou, 無線 musen6, ヘルメット棚 helmet, 現場図面 zumen, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#585c50");
  const wall = b.mat("#8a8e80");
  const ceil = b.mat("#6c7064");
  b.room("kj", [0, 0, 5.0], 5, 10, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#2c2e28"), { locked: true, interactive: false });
  b.register("nippou", b.box("nippou", [0.5, 0.05, 0.4], [-1.8, 0.85, 4], b.mat("#f0f0e0")));
  b.register("musen6", b.box("musen6", [0.3, 0.25, 0.2], [1.8, 0.95, 5], b.mat("#303830")));
  b.register("helmet", b.box("helmet", [1.4, 0.2, 0.3], [-2.3, 1.8, 7], b.mat("#e8c020")));
  b.register("zumen", b.box("zumen", [1.2, 0.9, 0.05], [2.45, 1.5, 7.5], b.mat("#c8d8e8")));
  b.sign("kj-s", ["無事故　三百日", "指差呼称　ヨシ"], [0.8, 0.4], [0, 2.1, 9.9], Math.PI, { bg: "#2a8040", fg: "#ffffff" });
  b.lamp("kj", [0, 2.3, 3], "#f0f0d8", 0.12, 5, true);
  b.lamp("kj", [0, 2.3, 7], "#e8e8d0", 0.1, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sagyo", [1.8, 0, 8.5], { ...fig, cloth: "#383830", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ana", [0, 0, 9.2], { ...fig, cloth: "#10100c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
