import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 稜線の無人山小屋（x=-3〜3, z=0〜11）。宿帳 yadochou, 薪ストーブ stove, 登山靴 kutsu, 窓 mado, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a4a38");
  const wall = b.mat("#6a5a44");
  const ceil = b.mat("#241c10");
  b.room("yg", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060504"), { locked: true, interactive: false });
  b.register("yadochou", b.box("yadochou", [0.5, 0.08, 0.35], [-2.4, 0.9, 3], b.mat("#c8b890")));
  b.register("stove", b.box("stove", [0.7, 0.9, 0.7], [2.2, 0.45, 4.5], b.mat("#303030")));
  b.register("kutsu", b.box("kutsu", [0.3, 0.2, 0.5], [-2.4, 0.1, 7.5], b.mat("#604830")));
  b.register("mado", b.box("mado", [1.0, 0.8, 0.05], [2.9, 1.6, 9], b.mat("#8090a0")));
  b.sign("yg-s", ["山小屋", "本日の宿泊　二名"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#382c1c", fg: "#ffe8c0" });
  b.lamp("yg", [0, 2.4, 3.3], "#ffc880", 0.09, 6, true);
  b.lamp("yg", [0, 2.4, 7.699999999999999], "#ffc880", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yama-hito", [-1.7, 0, 8.8], { ...fig, cloth: "#181410", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yama-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
