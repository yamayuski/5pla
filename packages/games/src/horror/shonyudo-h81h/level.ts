import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 鍾乳洞の順路（x=-2.5〜2.5, z=0〜20 の細長い洞）。矢印看板 arrow-1〜3（床上の標識）、
 * 石筍 stalag、出口の鉄柵 gate（z=0 側が入口、奥 z=20 は行き止まりの池）。
 * 人影 guide は順路の途中、diver は奥の池から。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5650");
  const wall = b.mat("#6a645a");
  const ceil = b.mat("#4a463e");
  b.room("cave", [0, 0, 10], 5, 20, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("gate", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#4a4a4a"), { locked: true, interactive: false });
  for (let i = 0; i < 3; i++) {
    b.cylinder("stalag-" + i, 1.2, 0.4, [i % 2 === 0 ? -1.8 : 1.8, 0.6, 5 + i * 5], b.mat("#aaa496"), { diameterTop: 0.05 });
  }
  b.sign("arrow-1", ["→ 出口", "順路"], [0.7, 0.4], [-2.45, 1.0, 5], Math.PI / 2, { bg: "#2a6a2a", fg: "#fff" });
  b.sign("arrow-2", ["→ 出口", "順路"], [0.7, 0.4], [2.45, 1.0, 10], -Math.PI / 2, { bg: "#2a6a2a", fg: "#fff" });
  b.sign("arrow-3", ["← 出口", "順路"], [0.7, 0.4], [-2.45, 1.0, 15], Math.PI / 2, { bg: "#2a6a2a", fg: "#fff" });
  b.sign("last", ["この先　行き止まり", "池に注意"], [0.9, 0.4], [0, 1.4, 19.9], Math.PI, { bg: "#d03030", fg: "#fff" });
  b.box("pond", [4, 0.05, 3], [0, 0.03, 18], b.mat("#0a1820"), { collide: false });
  b.lamp("cave", [0, 2.3, 4], "#ffd8a0", 0.35, 6, true);
  b.lamp("cave", [0, 2.3, 12], "#ffd8a0", 0.35, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("guide", [1.6, 0, 11], { ...fig, cloth: "#3a5a3a" }, false).rotation.y = -Math.PI / 2;
  b.figure("diver", [0, 0, 18.5], { ...fig, cloth: "#0a1418", longHair: true }, false).rotation.y = Math.PI;
  return {};
};
