import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 植物園の温室（x=-3〜3, z=0〜12）。大鉢 hachi, 蔓棚 tsuru, 温度計 ondo, 散水栓 sansui, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#486048");
  const wall = b.mat("#587058");
  const ceil = b.mat("#1a2a1a");
  b.room("gk", [0, 0, 6.0], 6, 12, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040a04"), { locked: true, interactive: false });
  b.register("hachi", b.box("hachi", [1.0, 1.2, 1.0], [-1.8, 0.6, 3.5], b.mat("#486848")));
  b.register("tsuru", b.box("tsuru", [0.3, 2.4, 1.2], [2.6, 1.2, 5.5], b.mat("#386838")));
  b.register("ondo", b.box("ondo", [0.1, 0.6, 0.1], [-2.6, 1.4, 8], b.mat("#d04040")));
  b.register("sansui", b.box("sansui", [0.2, 0.6, 0.2], [2.4, 0.3, 9.5], b.mat("#808890")));
  b.sign("gk-s", ["温室", "熱帯植物室　夜間散水　二十三時"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#2c4430", fg: "#e8ffe0" });
  b.lamp("gk", [0, 3.4, 3.5999999999999996], "#d0f0c0", 0.09, 6, true);
  b.lamp("gk", [0, 3.4, 8.399999999999999], "#d0f0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("onshitsu-hito", [1.6, 0, 9.4], { ...fig, cloth: "#0e1c0e", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("onshitsu-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
