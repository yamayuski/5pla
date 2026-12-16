import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 干潟の中の観察デッキ（x=-3〜3, z=0〜11）。杭 kui, 貝の入ったバケツ baketsu, 看板 kanban, 潮位標 chiihyo, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#506068");
  const wall = b.mat("#607078");
  const ceil = b.mat("#303c40");
  b.room("hg", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020406"), { locked: true, interactive: false });
  b.register("kui", b.box("kui", [0.3, 1.8, 0.3], [-1.8, 0.9, 3], b.mat("#403020")));
  b.register("baketsu", b.box("baketsu", [0.4, 0.4, 0.4], [1.8, 0.2, 4], b.mat("#e0a040")));
  b.register("kanban", b.box("kanban", [0.9, 0.6, 0.05], [-2.8, 1.5, 6.5], b.mat("#c0b890")));
  b.register("chiihyo", b.box("chiihyo", [0.2, 2.2, 0.2], [2.6, 1.1, 8.5], b.mat("#c06050")));
  b.sign("hg-s", ["干潟", "満潮　二十三時　（日没後は　遊歩道に　入らないこと）"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#304858", fg: "#e0f4ff" });
  b.lamp("hg", [0, 2.4, 3.3], "#b8e0f0", 0.09, 6, true);
  b.lamp("hg", [0, 2.4, 7.699999999999999], "#b8e0f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hg-hito", [0.0, 0, 9.6], { ...fig, cloth: "#060a0c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hg-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
