import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 神社の絵馬掛所（x=-3〜3, z=0〜12、屋根付き）。絵馬 ema、賽銭箱 saisen、手水 chozu、鈴 suzu、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#403828");
  const wall = b.mat("#503c28");
  const ceil = b.mat("#2a2018");
  b.room("em", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#3a2818"), { locked: true, interactive: false });
  b.register("ema", b.box("ema", [1.4, 1.2, 0.1], [-2.9, 1.5, 4], b.mat("#a07840")));
  b.register("saisen", b.box("saisen", [1.0, 0.7, 0.6], [0, 0.35, 7], b.mat("#503820")));
  b.register("chozu", b.cylinder("chozu", 0.5, 0.5, [2.3, 0.45, 5], b.mat("#586058")));
  b.register("suzu", b.cylinder("suzu", 0.2, 0.25, [0, 2.3, 10], b.mat("#c8a840")));
  b.sign("em-s", ["願い事", "ひとり一枚"], [0.8, 0.4], [0, 2.4, 11.9], Math.PI, { bg: "#180c04", fg: "#f0d890" });
  b.lamp("em", [0, 2.7, 4], "#ffc880", 0.16, 7, true);
  b.lamp("em", [0, 2.7, 9], "#ffb870", 0.14, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("miko", [-1.8, 0, 8.5], { ...fig, cloth: "#c8c0b8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kami", [0, 0, 11.0], { ...fig, cloth: "#a8a098", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
