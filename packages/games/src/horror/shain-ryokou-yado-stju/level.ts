import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 旅館の宴会場（x=-3〜3, z=0〜13）。座卓 zataku, 集合写真 shashin, 配膳台 haizen, 舞台 butai, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5848");
  const wall = b.mat("#806a54");
  const ceil = b.mat("#382c20");
  b.room("sr", [0, 0, 6.5], 6, 13, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0806"), { locked: true, interactive: false });
  b.register("zataku", b.box("zataku", [1.8, 0.4, 0.8], [-1.6, 0.2, 3.5], b.mat("#4a2c1c")));
  b.register("shashin", b.box("shashin", [0.8, 0.6, 0.05], [2.8, 1.6, 4.5], b.mat("#d8d0b8")));
  b.register("haizen", b.box("haizen", [0.8, 0.8, 0.6], [-2.4, 0.4, 8], b.mat("#6a5038")));
  b.register("butai", b.box("butai", [2.0, 0.3, 1.4], [1.5, 0.15, 10.5], b.mat("#503020")));
  b.sign("sr-s", ["宴会場", "宴会　翌朝"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#604830", fg: "#fff0d8" });
  b.lamp("sr", [0, 2.8, 3.9], "#ffd8a0", 0.09, 6, true);
  b.lamp("sr", [0, 2.8, 9.1], "#ffd8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("enkai-hito", [1.6, 0, 10.4], { ...fig, cloth: "#181010", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("enkai-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
