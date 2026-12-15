import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 学生寮の廊下（x=-2〜2, z=0〜15）。公衆電話 denwa, 郵便受けの壁 posuto, 掲示板 keiji, 消火栓 shokasen, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6a50");
  const wall = b.mat("#7a7a60");
  const ceil = b.mat("#3a3a28");
  b.room("sr", [0, 0, 7.5], 4, 15, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030302"), { locked: true, interactive: false });
  b.register("denwa", b.box("denwa", [0.4, 1.2, 0.3], [1.7, 0.6, 3], b.mat("#206040")));
  b.register("posuto", b.box("posuto", [0.1, 1.4, 2.0], [-1.9, 0.7, 6], b.mat("#808060")));
  b.register("keiji", b.box("keiji", [0.8, 0.6, 0.05], [1.9, 1.5, 8], b.mat("#d0c8a0")));
  b.register("shokasen", b.box("shokasen", [0.3, 0.8, 0.3], [-1.7, 0.4, 11], b.mat("#b02020")));
  b.sign("sr-s", ["寮の廊下", "電話は　十分まで　（深夜　使用禁止）"], [0.9, 0.45], [0, 2.3, 14.9], Math.PI, { bg: "#505038", fg: "#f8f8d0" });
  b.lamp("sr", [0, 2.4, 4.5], "#f0f0c0", 0.09, 6, true);
  b.lamp("sr", [0, 2.4, 10.5], "#f0f0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sr-hito", [0.0, 0, 13.5], { ...fig, cloth: "#080806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sr-hito2", [0, 0, 14.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
