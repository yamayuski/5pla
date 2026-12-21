import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 川の筏（x=-3〜3, z=0〜11）。丸太 maruta, 竿 sao, 縄 nawa, 角灯 kakuto, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5c4c");
  const wall = b.mat("#6a6c5c");
  const ceil = b.mat("#22241c");
  b.room("ik", [0, 0, 5.5], 6, 11, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060806"), { locked: true, interactive: false });
  b.register("maruta", b.box("maruta", [1.4, 0.4, 0.5], [-1.6, 0.2, 3], b.mat("#7a5c38")));
  b.register("sao", b.box("sao", [0.1, 0.1, 1.8], [2.7, 0.9, 4.8], b.mat("#806038")));
  b.register("nawa", b.box("nawa", [0.6, 0.2, 0.5], [-2.4, 0.1, 7.5], b.mat("#a08850")));
  b.register("kakuto", b.box("kakuto", [0.3, 0.4, 0.3], [2.5, 0.2, 9], b.mat("#d09030")));
  b.sign("ik-s", ["筏小屋", "筏下り　夜間運搬"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#303428", fg: "#f0fce0" });
  b.lamp("ik", [0, 2.1999999999999997, 3.3], "#d0e0b8", 0.09, 6, true);
  b.lamp("ik", [0, 2.1999999999999997, 7.699999999999999], "#d0e0b8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ikada-hito", [1.6, 0, 8.6], { ...fig, cloth: "#0c1008", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ikada-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
