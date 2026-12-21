import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山のキャンプ場の炊事棟と管理小屋（x=-2.5〜2.5, z=0〜12）。流し場 nagashi, 蛇口 jaguchi, 薪棚 makidana, 掲示板 keiji, 管理小屋の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6a58");
  const wall = b.mat("#4a4a3a");
  const ceil = b.mat("#06080a");
  b.room("cp", [0, 0, 6.0], 5, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000102"), { locked: true, interactive: false });
  b.register("nagashi", b.box("nagashi", [2.2, 0.9, 0.7], [-1.6, 0.45, 2.6], b.mat("#8a8a90")));
  b.register("jaguchi", b.box("jaguchi", [0.2, 0.3, 0.2], [-1.6, 1.1, 2.6], b.mat("#c0c0c0")));
  b.register("makidana", b.box("makidana", [1.4, 1.2, 0.6], [1.8, 0.6, 5.4], b.mat("#6a4a2a")));
  b.register("keiji", b.box("keiji", [1.2, 0.9, 0.1], [-2.4, 1.5, 8.2], b.mat("#c0a870")));
  b.sign("cp-s", ["炊事棟", "夜間　無人　火の元　注意"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#06080a", fg: "#c0d8ff" });
  b.lamp("cp", [0, 2.8, 3.5999999999999996], "#c0d8ff", 0.09, 6, true);
  b.lamp("cp", [0, 2.8, 8.399999999999999], "#c0d8ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("cp-hito", [0.0, 0, 10.4], { ...fig, cloth: "#010204", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("cp-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
