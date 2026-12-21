import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 防波堤の先端の、釣り人用の休憩所（x=-3〜3, z=0〜12）。釣り竿 tsuriza, クーラーボックス cooler, 潮見表 shiomi, 灯台の灯り touka, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#283848");
  const wall = b.mat("#3c5060");
  const ceil = b.mat("#141c24");
  b.room("mt", [0, 0, 6.0], 6, 12, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020608"), { locked: true, interactive: false });
  b.register("tsuriza", b.box("tsuriza", [0.1, 1.6, 0.1], [-2.6, 0.8, 3], b.mat("#303030")));
  b.register("cooler", b.box("cooler", [0.8, 0.4, 0.5], [2.4, 0.2, 5], b.mat("#e0e0e0")));
  b.register("shiomi", b.box("shiomi", [0.4, 0.05, 0.3], [-2.5, 0.95, 7.5], b.mat("#d8d0b0")));
  b.register("touka", b.box("touka", [0.3, 0.3, 0.3], [2.6, 2.0, 9.5], b.mat("#ffe0a0")));
  b.sign("mt-s", ["休憩所", "夜釣り　満潮　午前三時"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#203040", fg: "#e0f4ff" });
  b.lamp("mt", [0, 2.3, 3.5999999999999996], "#a0d0f0", 0.09, 6, true);
  b.lamp("mt", [0, 2.3, 8.399999999999999], "#a0d0f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("man-hito", [1.6, 0, 9.8], { ...fig, cloth: "#101820", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("man-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
