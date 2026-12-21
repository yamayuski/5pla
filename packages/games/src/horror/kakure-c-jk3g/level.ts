import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の旧校舎の昇降口と廊下（x=-2.5〜2.5, z=0〜12）。数え役の柱 hashira, 掃除用具入れ soji, 下駄箱 geta, 教室の戸 kyoshitsu, 正面玄関 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6a60");
  const wall = b.mat("#50504a");
  const ceil = b.mat("#1e1e1a");
  b.room("kk", [0, 0, 6.0], 5, 12, 3, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 3, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("hashira", b.box("hashira", [0.4, 2.0, 0.4], [-2.0, 1.0, 1.8], b.mat("#707068")));
  b.register("soji", b.box("soji", [0.8, 1.8, 0.5], [2.0, 0.9, 5.0], b.mat("#5a6a5a")));
  b.register("geta", b.box("geta", [1.6, 1.2, 0.4], [-1.5, 0.6, 7.5], b.mat("#6a5a4a")));
  b.register("kyoshitsu", b.box("kyoshitsu", [1.0, 2.0, 0.1], [1.5, 1.0, 11.8], b.mat("#5a4a3a")));
  b.sign("kk-s", ["昇降口", "もういいかい　まあだだよ"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#1e1e1a", fg: "#e0e0c0" });
  b.lamp("kk", [0, 2.8, 3.5999999999999996], "#e0e0c0", 0.09, 6, true);
  b.lamp("kk", [0, 2.8, 8.399999999999999], "#e0e0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kk-hito", [0.0, 0, 10.2], { ...fig, cloth: "#080806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kk-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
