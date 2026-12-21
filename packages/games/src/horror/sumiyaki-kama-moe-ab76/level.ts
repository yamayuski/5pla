import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 炭焼き小屋（x=-3〜3, z=0〜11）。炭窯 kama, 薪 maki2, 炭俵 tawara, 火かき棒 hikaki, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#40302a");
  const wall = b.mat("#5a463c");
  const ceil = b.mat("#1c140e");
  b.room("sm", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060402"), { locked: true, interactive: false });
  b.register("kama", b.box("kama", [1.6, 1.4, 1.4], [-2.0, 0.7, 3.5], b.mat("#583828")));
  b.register("maki2", b.box("maki2", [0.8, 0.8, 0.6], [2.5, 0.4, 4.5], b.mat("#7a5830")));
  b.register("tawara", b.box("tawara", [0.8, 0.7, 0.8], [-2.4, 0.35, 7.5], b.mat("#907040")));
  b.register("hikaki", b.box("hikaki", [0.1, 1.4, 0.1], [2.7, 0.7, 8.5], b.mat("#505050")));
  b.sign("sm-s", ["炭焼き小屋", "火の番　夜通し"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#a05020", fg: "#fff0d0" });
  b.lamp("sm", [0, 2.5999999999999996, 3.3], "#ff9040", 0.09, 6, true);
  b.lamp("sm", [0, 2.5999999999999996, 7.699999999999999], "#ff9040", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hinoban", [1.6, 0, 8.8], { ...fig, cloth: "#2c2420", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hinoban2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
