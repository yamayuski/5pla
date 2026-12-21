import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 魚市場の競り場（x=-5〜5, z=0〜13）。魚箱 crate、秤 scale、氷室 icer、競り台 podium、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#506068");
  const wall = b.mat("#98a8a8");
  const ceil = b.mat("#78888a");
  b.room("market", [0, 0, 6.5], 10, 13, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 10, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#2a5a6a"), { locked: true, interactive: false });
  b.register("crate", b.box("crate", [1.2, 0.5, 0.8], [-3, 0.25, 4], b.mat("#e8e8e8")));
  b.register("scale", b.box("scale", [0.6, 1.0, 0.6], [3, 0.5, 5], b.mat("#b0b8b8")));
  b.register("icer", b.box("icer", [1.4, 2.2, 0.2], [4.9, 1.1, 9], b.mat("#c8d8e0")));
  b.register("podium", b.box("podium", [1.4, 1.0, 0.8], [0, 0.5, 12], b.mat("#6a5a40")));
  b.sign("lot", ["本日の競り", "ロット　０"], [1.0, 0.4], [-4.95, 2.2, 8], Math.PI / 2, { bg: "#102028", fg: "#80d8ff" });
  b.lamp("market", [-2, 3.1, 4], "#e0f4ff", 0.25, 10, true);
  b.lamp("market", [2, 3.1, 10], "#d0ecf8", 0.2, 10, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("buyer", [-3.5, 0, 10], { ...fig, cloth: "#304858", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("fish", [2, 0, 12], { ...fig, cloth: "#080808", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
