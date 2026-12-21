import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 結婚式場の控室（x=-3〜3, z=0〜9）。大鏡 ookagami、ドレス dress、招待状 shoutai、ブーケ bouquet、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#d8c8c8");
  const wall = b.mat("#f0e0e0");
  const ceil = b.mat("#b8a0a0");
  b.room("kh", [0, 0, 4.5], 6, 9, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#403038"), { locked: true, interactive: false });
  b.register("ookagami", b.box("ookagami", [2.0, 2.0, 0.05], [0, 1.2, 0.3], b.mat("#c8d8e0")));
  b.register("dress", b.box("dress", [0.7, 1.6, 0.7], [-2.2, 0.8, 4], b.mat("#f8f8f8")));
  b.register("shoutai", b.box("shoutai", [0.3, 0.03, 0.2], [2.4, 0.9, 3.5], b.mat("#fff8e8")));
  b.register("bouquet", b.box("bouquet", [0.4, 0.4, 0.4], [2.3, 0.95, 6], b.mat("#e8a0b0")));
  b.sign("kh-s", ["新婦控室", "挙式　午前零時"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#a04060", fg: "#ffffff" });
  b.lamp("kh", [0, 2.5999999999999996, 2.6999999999999997], "#fff0f0", 0.09, 6, true);
  b.lamp("kh", [0, 2.5999999999999996, 6.3], "#fff0f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shinpu", [-1.0, 0, 7.4], { ...fig, cloth: "#f0f0f0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shinpu2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
