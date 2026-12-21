import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 電車の高架下（x=-3〜3, z=0〜12）。公衆電話 denwa, 柱 hashira, 自販機 jihanki, 自転車 jitensha, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5c5e");
  const wall = b.mat("#6a6c6e");
  const ceil = b.mat("#2a2c2e");
  b.room("gk", [0, 0, 6.0], 6, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040506"), { locked: true, interactive: false });
  b.register("denwa", b.box("denwa", [0.5, 1.5, 0.5], [-2.2, 0.75, 3], b.mat("#2a5a2a")));
  b.register("hashira", b.box("hashira", [0.6, 3.2, 0.6], [2.2, 1.6, 5], b.mat("#8a8a88")));
  b.register("jihanki", b.box("jihanki", [0.9, 1.8, 0.7], [-2.6, 0.9, 8], b.mat("#c0c0c0")));
  b.register("jitensha", b.box("jitensha", [1.6, 0.9, 0.4], [2.3, 0.45, 10], b.mat("#404850")));
  b.sign("gk-s", ["高架下", "この電話は　通話中です"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#2a3a2a", fg: "#c8f0c8" });
  b.lamp("gk", [0, 3.1999999999999997, 3.5999999999999996], "#e0f0ff", 0.09, 6, true);
  b.lamp("gk", [0, 3.1999999999999997, 8.399999999999999], "#e0f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("gk-hito", [0.0, 0, 10.8], { ...fig, cloth: "#08090a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("gk-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
