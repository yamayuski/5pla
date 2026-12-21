import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 丘の上の霊園と管理事務所（x=-3〜3, z=0〜13）。水桶 oke, 墓石 haka, 線香 senkou, 卒塔婆 toba, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5048");
  const wall = b.mat("#5a6058");
  const ceil = b.mat("#181c16");
  b.room("hk", [0, 0, 6.5], 6, 13, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060806"), { locked: true, interactive: false });
  b.register("oke", b.box("oke", [0.4, 0.4, 0.4], [-2.2, 0.2, 3.2], b.mat("#a09070")));
  b.register("haka", b.box("haka", [0.6, 1.0, 0.5], [2.2, 0.5, 5.5], b.mat("#808078")));
  b.register("senkou", b.box("senkou", [0.1, 0.3, 0.1], [-2.4, 0.9, 9], b.mat("#c0a070")));
  b.register("toba", b.box("toba", [0.15, 1.8, 0.04], [2.6, 0.9, 10.8], b.mat("#d8c8a0")));
  b.sign("hk-s", ["管理事務所", "本日の墓参　十二件"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#282c24", fg: "#f0e8c8" });
  b.lamp("hk", [0, 3.0, 3.9], "#e8d0a0", 0.09, 6, true);
  b.lamp("hk", [0, 3.0, 9.1], "#e8d0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("haka-hito", [-1.7, 0, 10.4], { ...fig, cloth: "#0c100c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("haka-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
