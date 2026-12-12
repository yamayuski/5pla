import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 渡し場の船着き小屋（x=-3〜3, z=0〜13）。渡し船 bune, 桟橋 sanbashi, 料金箱 ryoukin, 提灯 chouchin3, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#384850");
  const wall = b.mat("#506870");
  const ceil = b.mat("#1c282c");
  b.room("wb", [0, 0, 6.5], 6, 13, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040a0c"), { locked: true, interactive: false });
  b.register("bune", b.box("bune", [1.2, 0.5, 3.0], [-1.8, 0.25, 5], b.mat("#604830")));
  b.register("sanbashi", b.box("sanbashi", [1.0, 0.2, 3.0], [2.2, 0.1, 5], b.mat("#504030")));
  b.register("ryoukin", b.box("ryoukin", [0.4, 0.4, 0.4], [-2.5, 0.9, 9], b.mat("#705028")));
  b.register("chouchin3", b.box("chouchin3", [0.4, 0.5, 0.4], [2.5, 1.8, 9.5], b.mat("#d06030")));
  b.sign("wb-s", ["渡し場", "最終便　二十一時"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#386078", fg: "#f0f8ff" });
  b.lamp("wb", [0, 2.5999999999999996, 3.9], "#a8d8e8", 0.09, 6, true);
  b.lamp("wb", [0, 2.5999999999999996, 9.1], "#a8d8e8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kyaku-w", [1.6, 0, 10.8], { ...fig, cloth: "#202830", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kyaku-w2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
