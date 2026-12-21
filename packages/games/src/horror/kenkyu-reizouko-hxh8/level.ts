import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 大学の研究室（x=-3〜3, z=0〜10）。超低温冷凍庫 reitou2、実験台 jikken、顕微鏡 kenbikyo、試料箱 shiryo、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8d0d0");
  const wall = b.mat("#e0e8e8");
  const ceil = b.mat("#a0a8a8");
  b.room("kr2", [0, 0, 5.0], 6, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#303838"), { locked: true, interactive: false });
  b.register("reitou2", b.box("reitou2", [1.2, 1.8, 0.8], [-2.2, 0.9, 4], b.mat("#d0d8e0")));
  b.register("jikken", b.box("jikken", [2.0, 0.9, 0.8], [1.6, 0.45, 5], b.mat("#808888")));
  b.register("kenbikyo", b.box("kenbikyo", [0.3, 0.5, 0.3], [0.8, 1.15, 5], b.mat("#202020")));
  b.register("shiryo", b.box("shiryo", [0.5, 0.3, 0.4], [-2.2, 1.0, 8], b.mat("#a0b0b8")));
  b.sign("kr2-s", ["第三研究室", "超低温　扉を開けるな"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#2060a0", fg: "#ffffff" });
  b.lamp("kr2", [0, 2.5999999999999996, 3.0], "#f0ffff", 0.09, 6, true);
  b.lamp("kr2", [0, 2.5999999999999996, 7.0], "#f0ffff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kenkyuin", [1.6, 0, 8.4], { ...fig, cloth: "#f0f0f0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kenkyuin2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
