import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い旅館の大広間（x=-3〜3, z=0〜11）。布団 futon, 枕投げの枕 makura, 床の間 tokonoma, 障子 shoji, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a48");
  const wall = b.mat("#7a6a58");
  const ceil = b.mat("#3a3028");
  b.room("sr", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040304"), { locked: true, interactive: false });
  b.register("futon", b.box("futon", [1.4, 0.2, 2.0], [-1.6, 0.1, 3.5], b.mat("#e0e0f0")));
  b.register("makura", b.box("makura", [0.5, 0.2, 0.3], [1.8, 0.1, 4.5], b.mat("#d0c0a0")));
  b.register("tokonoma", b.box("tokonoma", [1.2, 1.6, 0.3], [2.4, 0.8, 8], b.mat("#504030")));
  b.register("shoji", b.box("shoji", [1.2, 1.8, 0.1], [-2.8, 0.9, 7], b.mat("#e8e0d0")));
  b.sign("sr-s", ["大広間", "消灯　二十二時　（廊下に　出ないこと）"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#483828", fg: "#fff0d8" });
  b.lamp("sr", [0, 2.4, 3.3], "#ffe0b8", 0.09, 6, true);
  b.lamp("sr", [0, 2.4, 7.699999999999999], "#ffe0b8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sr-hito", [0.0, 0, 9.0], { ...fig, cloth: "#0a0806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sr-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
