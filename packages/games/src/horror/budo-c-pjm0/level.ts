import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 町の武道場（x=-3〜3, z=0〜14）。竹刀掛け shinai, 防具 bogu, 神棚 kamidana, 太鼓 taiko, 玄関 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7a58");
  const wall = b.mat("#6a5a40");
  const ceil = b.mat("#24200e");
  b.room("bd", [0, 0, 7.0], 6, 14, 3.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020100"), { locked: true, interactive: false });
  b.register("shinai", b.box("shinai", [1.6, 1.0, 0.1], [-2.8, 1.0, 3.5], b.mat("#a08850")));
  b.register("bogu", b.box("bogu", [0.8, 1.0, 0.5], [2.4, 0.5, 6.0], b.mat("#202040")));
  b.register("kamidana", b.box("kamidana", [1.0, 0.5, 0.3], [0.0, 2.6, 13.8], b.mat("#7a5a30")));
  b.register("taiko", b.box("taiko", [0.8, 0.7, 0.8], [-2.4, 0.35, 9.5], b.mat("#7a3a20")));
  b.sign("bd-s", ["武道場", "礼に始まり　礼に終わる"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#24200e", fg: "#fff0c0" });
  b.lamp("bd", [0, 3.5999999999999996, 4.2], "#fff0c0", 0.09, 6, true);
  b.lamp("bd", [0, 3.5999999999999996, 9.799999999999999], "#fff0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("bd-hito", [0.0, 0, 12.4], { ...fig, cloth: "#060402", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("bd-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
