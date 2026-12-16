import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ジムのロッカー室（x=-3〜3, z=0〜12）。ロッカー locker, ベンチ bench, シャワー室 shower, 体重計 hakari, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#80a0a0");
  const wall = b.mat("#90b0b0");
  const ceil = b.mat("#304040");
  b.room("lg", [0, 0, 6.0], 6, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030505"), { locked: true, interactive: false });
  b.register("locker", b.box("locker", [0.5, 1.8, 3.0], [-2.7, 0.9, 3.5], b.mat("#607080")));
  b.register("bench", b.box("bench", [1.6, 0.45, 0.5], [0, 0.22, 6], b.mat("#a08060")));
  b.register("shower", b.box("shower", [1.2, 2.2, 1.2], [2.2, 1.1, 8], b.mat("#80a0b0")));
  b.register("hakari", b.box("hakari", [0.5, 0.1, 0.5], [-1.5, 0.05, 10], b.mat("#303030")));
  b.sign("lg-s", ["ロッカー室", "貴重品は　ロッカーへ　（無人運営）"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#306070", fg: "#e0ffff" });
  b.lamp("lg", [0, 2.5999999999999996, 3.5999999999999996], "#e8ffff", 0.09, 6, true);
  b.lamp("lg", [0, 2.5999999999999996, 8.399999999999999], "#e8ffff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("lg-hito", [0.0, 0, 10.6], { ...fig, cloth: "#04080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("lg-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
