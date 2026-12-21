import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 老人ホームの廊下兼ナースステーション（x=-2〜2, z=0〜11）。巡回表 junkai, ナースコール盤 call9, 車椅子 kuruma, 面会記録 menkai, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a8a090");
  const wall = b.mat("#c8c0b0");
  const ceil = b.mat("#98907f");
  b.room("rh", [0, 0, 5.5], 4, 11, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#2c2820"), { locked: true, interactive: false });
  b.register("junkai", b.box("junkai", [0.5, 0.05, 0.4], [0.6, 0.95, 3], b.mat("#f0e8d0")));
  b.register("call9", b.box("call9", [0.9, 0.5, 0.1], [-1.9, 1.7, 6], b.mat("#304028")));
  b.register("kuruma", b.box("kuruma", [0.6, 0.9, 0.9], [1.3, 0.45, 7], b.mat("#383838")));
  b.register("menkai", b.box("menkai", [0.5, 0.05, 0.4], [-0.5, 0.95, 9], b.mat("#e8e0c8")));
  b.sign("rh-s", ["入居者　20名", "夜間巡回中"], [0.7, 0.35], [0, 2.1, 10.9], Math.PI, { bg: "#d8d0b8", fg: "#504830" });
  b.lamp("rh", [0, 2.3, 3], "#e8e0c0", 0.1, 5, true);
  b.lamp("rh", [0, 2.3, 8], "#d8d0b0", 0.08, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ojii", [-1.3, 0, 9.4], { ...fig, cloth: "#d0c8b8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ojii2", [0, 0, 10.2], { ...fig, cloth: "#a8a090", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
