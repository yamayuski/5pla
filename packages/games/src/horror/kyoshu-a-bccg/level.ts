import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 自動車教習所の屋内コースと待合（x=-3〜3, z=0〜12）。教習車 kyoshu, 標識 hyoshiki, 信号機 shingo, 掲示板 keiji, 教習原簿の窓口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8a88");
  const wall = b.mat("#5a5a58");
  const ceil = b.mat("#080808");
  b.room("ky", [0, 0, 6.0], 6, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010101"), { locked: true, interactive: false });
  b.register("kyoshu", b.box("kyoshu", [1.6, 1.2, 3.6], [-1.6, 0.6, 3.4], b.mat("#c0c0c8")));
  b.register("hyoshiki", b.box("hyoshiki", [0.1, 1.8, 0.1], [2.2, 0.9, 5.4], b.mat("#a0a0a0")));
  b.register("shingo", b.box("shingo", [0.4, 0.5, 0.3], [2.2, 2.6, 7.4], b.mat("#303030")));
  b.register("keiji", b.box("keiji", [1.4, 0.9, 0.1], [-2.8, 1.5, 9.0], b.mat("#d0c8a0")));
  b.sign("ky-s", ["教習コース", "技能　検定　夜間　補習　最終　時限"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#080808", fg: "#e8e8d0" });
  b.lamp("ky", [0, 3.0, 3.5999999999999996], "#e8e8d0", 0.09, 6, true);
  b.lamp("ky", [0, 3.0, 8.399999999999999], "#e8e8d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ky-hito", [0.0, 0, 10.4], { ...fig, cloth: "#020202", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ky-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
