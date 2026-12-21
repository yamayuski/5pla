import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 森の観察小屋（x=-3〜3, z=0〜11）。録音機 rokuon, 双眼鏡台 sogan, 観察ノート note, 窓 mado, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3c4a38");
  const wall = b.mat("#4a5840");
  const ceil = b.mat("#1c241a");
  b.room("fk", [0, 0, 5.5], 6, 11, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#04080a"), { locked: true, interactive: false });
  b.register("rokuon", b.box("rokuon", [0.6, 0.3, 0.4], [-2.3, 0.95, 3], b.mat("#303030")));
  b.register("sogan", b.box("sogan", [1.2, 0.9, 0.5], [2.4, 0.45, 5], b.mat("#5a4a30")));
  b.register("note", b.box("note", [0.4, 0.05, 0.3], [-2.5, 0.95, 7], b.mat("#d8d0b0")));
  b.register("mado", b.box("mado", [0.8, 0.8, 0.1], [2.9, 1.5, 8.5], b.mat("#101820")));
  b.sign("fk-s", ["観察小屋", "静粛に　梟が逃げます"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#2c3a28", fg: "#e8ffd0" });
  b.lamp("fk", [0, 2.5, 3.3], "#c0e0a0", 0.09, 6, true);
  b.lamp("fk", [0, 2.5, 7.699999999999999], "#c0e0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("fukuro-hito", [1.7, 0, 8.8], { ...fig, cloth: "#2a2418", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("fukuro-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
