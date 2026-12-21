import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 地下の下水管渠（x=-1.5〜1.5, z=0〜14）。梯子 hashigo, 流量計 ryuuryou, 蓋 futa, 作業灯 sagyou, 出口の梯子の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#303830");
  const wall = b.mat("#404840");
  const ceil = b.mat("#141814");
  b.room("mh", [0, 0, 7.0], 3, 14, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000100"), { locked: true, interactive: false });
  b.register("hashigo", b.box("hashigo", [0.1, 2.2, 0.5], [-1.4, 1.1, 2], b.mat("#808080")));
  b.register("ryuuryou", b.box("ryuuryou", [0.4, 0.6, 0.2], [1.3, 1.4, 5], b.mat("#a0a020")));
  b.register("futa", b.box("futa", [0.8, 0.1, 0.8], [0.0, 0.05, 8], b.mat("#505050")));
  b.register("sagyou", b.box("sagyou", [0.3, 0.4, 0.3], [-1.2, 0.2, 10], b.mat("#d0b020")));
  b.sign("mh-s", ["下水管渠", "雨天時の　点検は　禁止"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#202818", fg: "#e0f0b8" });
  b.lamp("mh", [0, 2.1999999999999997, 4.2], "#c8e0a0", 0.09, 6, true);
  b.lamp("mh", [0, 2.1999999999999997, 9.799999999999999], "#c8e0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("mh-hito", [0.0, 0, 12.4], { ...fig, cloth: "#030402", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("mh-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
