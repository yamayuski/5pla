import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 人形劇の楽屋（x=-3〜3, z=0〜12）。化粧台 kesho, 人形の吊り棚 tana, 衣装箱 isho, 舞台への扉 stage, 裏口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#705860");
  const wall = b.mat("#58404a");
  const ceil = b.mat("#2c1c24");
  b.room("nk", [0, 0, 6.0], 6, 12, 3, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020102"), { locked: true, interactive: false });
  b.register("kesho", b.box("kesho", [1.6, 0.9, 0.5], [-1.6, 0.45, 3], b.mat("#8a6a70")));
  b.register("tana", b.box("tana", [0.3, 1.8, 2.2], [2.7, 0.9, 5.5], b.mat("#6a4a40")));
  b.register("isho", b.box("isho", [1.0, 0.6, 0.7], [-2.0, 0.3, 8], b.mat("#a04050")));
  b.register("stage", b.box("stage", [1.2, 2.0, 0.1], [1.2, 1.0, 9.9], b.mat("#201018")));
  b.sign("nk-s", ["楽屋", "人形は　動かすな　動かされる"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#2c1c24", fg: "#f0c8d0" });
  b.lamp("nk", [0, 2.8, 3.5999999999999996], "#f0c8d0", 0.09, 6, true);
  b.lamp("nk", [0, 2.8, 8.399999999999999], "#f0c8d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("nk-hito", [0.0, 0, 10.6], { ...fig, cloth: "#0a0408", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("nk-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
