import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 祭りの太鼓蔵（x=-3〜3, z=0〜11）。大太鼓 odaiko, バチの箱 bachi, 法被 happi, 提灯 chochin, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#503828");
  const wall = b.mat("#604838");
  const ceil = b.mat("#281c10");
  b.room("wd", [0, 0, 5.5], 6, 11, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030201"), { locked: true, interactive: false });
  b.register("odaiko", b.box("odaiko", [1.6, 1.6, 1.4], [0, 0.8, 4], b.mat("#a05830")));
  b.register("bachi", b.box("bachi", [0.8, 0.3, 0.4], [-2.5, 0.9, 3], b.mat("#704828")));
  b.register("happi", b.box("happi", [0.8, 1.0, 0.1], [2.8, 1.4, 6], b.mat("#204880")));
  b.register("chochin", b.box("chochin", [0.4, 0.5, 0.4], [-2.2, 2.0, 8], b.mat("#d04030")));
  b.sign("wd-s", ["太鼓蔵", "稽古　無断使用　禁止　（太鼓は　夜に　叩かない）"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#403020", fg: "#fff0c8" });
  b.lamp("wd", [0, 3.1999999999999997, 3.3], "#ffc880", 0.09, 6, true);
  b.lamp("wd", [0, 3.1999999999999997, 7.699999999999999], "#ffc880", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("wd-hito", [0.0, 0, 9.6], { ...fig, cloth: "#0a0604", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("wd-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
