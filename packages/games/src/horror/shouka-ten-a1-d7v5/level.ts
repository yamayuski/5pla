import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 雑居ビルの非常階段踊り場の廊下（x=-1.5〜1.5, z=0〜14）。消火栓 shouka, 点検表 tenken, 誘導灯 yuudou, 防火扉 bouka, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8a84");
  const wall = b.mat("#9a9a94");
  const ceil = b.mat("#3a3a36");
  b.room("sk", [0, 0, 7.0], 3, 14, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020202"), { locked: true, interactive: false });
  b.register("shouka", b.box("shouka", [0.8, 1.2, 0.3], [-1.3, 0.9, 3], b.mat("#a02020")));
  b.register("tenken", b.box("tenken", [0.5, 0.4, 0.05], [1.4, 1.4, 6], b.mat("#e0e0d0")));
  b.register("yuudou", b.box("yuudou", [0.5, 0.25, 0.1], [0, 2.4, 9], b.mat("#20c060")));
  b.register("bouka", b.box("bouka", [1.2, 2.2, 0.2], [0.9, 1.1, 11.5], b.mat("#707070")));
  b.sign("sk-s", ["非常階段", "火災時　エレベーター使用禁止"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#802020", fg: "#fff0f0" });
  b.lamp("sk", [0, 2.5, 4.2], "#e8f0e0", 0.09, 6, true);
  b.lamp("sk", [0, 2.5, 9.799999999999999], "#e8f0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sk-hito", [0.0, 0, 12.6], { ...fig, cloth: "#0a0606", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sk-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
