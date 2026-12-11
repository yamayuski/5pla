import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山寺の宿坊の廊下と客間（x=-2.5〜2.5, z=0〜11）。布団 futon3、行燈 andon3、襖 fusuma3、位牌棚 ihai3、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a3c2c");
  const wall = b.mat("#6a5a44");
  const ceil = b.mat("#3a2e20");
  b.room("rs", [0, 0, 5.5], 5, 11, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#181008"), { locked: true, interactive: false });
  b.register("futon3", b.box("futon3", [1.0, 0.15, 2.0], [-1.4, 0.08, 4], b.mat("#c8c0b0")));
  b.register("andon3", b.box("andon3", [0.3, 0.5, 0.3], [1.8, 0.3, 5], b.mat("#e0c890")));
  b.register("fusuma3", b.box("fusuma3", [2.0, 1.9, 0.05], [0, 1.0, 8], b.mat("#a89870")));
  b.register("ihai3", b.box("ihai3", [1.4, 0.8, 0.3], [0, 1.6, 10.7], b.mat("#201810")));
  b.sign("rs-s", ["宿坊", "就寝は　九時まで"], [0.8, 0.4], [0, 2.1, 10.9], Math.PI, { bg: "#f0e8d0", fg: "#302010" });
  b.lamp("rs", [0, 2.3, 3], "#d8b878", 0.1, 5, true);
  b.lamp("rs", [0, 2.3, 8], "#d0b070", 0.08, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("souryo", [1.6, 0, 9.4], { ...fig, cloth: "#302820", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("souryo2", [0, 0, 10.0], { ...fig, cloth: "#0c0804", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
