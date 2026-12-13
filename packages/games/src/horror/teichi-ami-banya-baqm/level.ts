import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 漁港の番屋（x=-3〜3, z=0〜11）。無線機 musen, 浮き ukidama, 長靴 nagagutsu, 漁獲表 gyokaku, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5a60");
  const wall = b.mat("#5a6a70");
  const ceil = b.mat("#1e2a2e");
  b.room("tb", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#04080a"), { locked: true, interactive: false });
  b.register("musen", b.box("musen", [0.4, 0.3, 0.25], [-2.2, 0.9, 3], b.mat("#404848")));
  b.register("ukidama", b.box("ukidama", [0.5, 0.5, 0.5], [2.3, 0.25, 5], b.mat("#e8d0a0")));
  b.register("nagagutsu", b.box("nagagutsu", [0.5, 0.5, 0.3], [-2.4, 0.25, 7.5], b.mat("#2a3a2a")));
  b.register("gyokaku", b.box("gyokaku", [0.6, 0.5, 0.05], [2.9, 1.5, 9.5], b.mat("#d8d4c0")));
  b.sign("tb-s", ["番屋", "大漁祈願　網起こし 午前四時"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#2c4048", fg: "#e0f4f4" });
  b.lamp("tb", [0, 2.4, 3.3], "#c8e0e0", 0.09, 6, true);
  b.lamp("tb", [0, 2.4, 7.699999999999999], "#c8e0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ami-hito", [1.6, 0, 8.6], { ...fig, cloth: "#101c20", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ami-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
