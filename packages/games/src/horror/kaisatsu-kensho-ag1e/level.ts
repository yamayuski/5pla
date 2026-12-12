import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 無人駅の改札口と待合室（x=-3〜3, z=0〜12）。改札機 kaisatsu, 時刻表 jikoku, 切符の山 kippu, 駅の時計 tokei2, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a7078");
  const wall = b.mat("#4a4e54");
  const ceil = b.mat("#3a3e44");
  b.room("kk", [0, 0, 6.0], 6, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060608"), { locked: true, interactive: false });
  b.register("kaisatsu", b.box("kaisatsu", [0.6, 1.0, 1.2], [-1.8, 0.5, 4], b.mat("#4a5a6a")));
  b.register("jikoku", b.box("jikoku", [1.2, 1.0, 0.1], [2.8, 1.6, 5], b.mat("#e8e0c0")));
  b.register("kippu", b.box("kippu", [0.5, 0.05, 0.4], [-2.4, 0.95, 8], b.mat("#e8d8c0")));
  b.register("tokei2", b.box("tokei2", [0.6, 0.6, 0.1], [2.6, 2.4, 8.5], b.mat("#d8d0b0")));
  b.sign("kk-s", ["駅", "終電　二十三時五十八分"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#2a5a3a", fg: "#ffffff" });
  b.lamp("kk", [0, 3.0, 3.5999999999999996], "#d0e0c0", 0.09, 6, true);
  b.lamp("kk", [0, 3.0, 8.399999999999999], "#d0e0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kyaku", [-1.6, 0, 9.6], { ...fig, cloth: "#2a2a30", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kyaku2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
