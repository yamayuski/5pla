import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 深夜の警備室（x=-3〜3, z=0〜9）。モニター monitor, 記録簿 kiroku, 仮眠ベッド bed, 鍵箱 kagi, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a8b0b8");
  const wall = b.mat("#585860");
  const ceil = b.mat("#06080a");
  b.room("ks", [0, 0, 4.5], 6, 9, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010101"), { locked: true, interactive: false });
  b.register("monitor", b.box("monitor", [1.6, 0.9, 0.2], [0.0, 1.3, 1.6], b.mat("#101820")));
  b.register("kiroku", b.box("kiroku", [0.5, 0.1, 0.4], [0.8, 0.9, 1.2], b.mat("#e0d8c0")));
  b.register("bed", b.box("bed", [0.9, 0.4, 2.0], [-2.2, 0.2, 5.0], b.mat("#506070")));
  b.register("kagi", b.box("kagi", [0.6, 0.8, 0.2], [2.8, 1.4, 5.5], b.mat("#404040")));
  b.sign("ks-s", ["警備室", "録画中　REC　●　全十六台　異常なし"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#06080a", fg: "#c0e0ff" });
  b.lamp("ks", [0, 2.4, 2.6999999999999997], "#c0e0ff", 0.09, 6, true);
  b.lamp("ks", [0, 2.4, 6.3], "#c0e0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ks-hito", [0.0, 0, 7.6], { ...fig, cloth: "#020304", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ks-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
