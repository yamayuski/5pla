import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 大学の研究室（x=-3〜3, z=0〜12）。培養器 baiyouki, 顕微鏡 kenbikyo, 実験台 jikken, 冷凍庫 reitou, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8d0c8");
  const wall = b.mat("#a0a8a0");
  const ceil = b.mat("#b0b8b0");
  b.room("kk2", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040606"), { locked: true, interactive: false });
  b.register("baiyouki", b.box("baiyouki", [1.0, 1.2, 0.8], [-2.2, 0.6, 4], b.mat("#8a9a9a")));
  b.register("kenbikyo", b.box("kenbikyo", [0.3, 0.5, 0.3], [2.0, 1.0, 5], b.mat("#2a2a2a")));
  b.register("jikken", b.box("jikken", [1.8, 0.9, 0.8], [-1.0, 0.45, 8], b.mat("#a0a0a0")));
  b.register("reitou", b.box("reitou", [0.9, 1.8, 0.8], [2.4, 0.9, 9], b.mat("#e0e0e0")));
  b.sign("kk2-s", ["研究室", "培養中　開封厳禁"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#4a8a6a", fg: "#ffffff" });
  b.lamp("kk2", [0, 2.8, 3.5999999999999996], "#d8f0e0", 0.09, 6, true);
  b.lamp("kk2", [0, 2.8, 8.399999999999999], "#d8f0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kenkyuu", [1.6, 0, 9.8], { ...fig, cloth: "#e8e8e8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kenkyuu2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
