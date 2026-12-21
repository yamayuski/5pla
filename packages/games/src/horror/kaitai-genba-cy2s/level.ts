import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 解体予定の旅館の大広間（x=-3〜3, z=0〜12）。座布団の列 zabuton2、舞台の襖絵 fusuma4、残置物リスト list3、宴会膳 enkai、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a4c3a");
  const wall = b.mat("#7a6a52");
  const ceil = b.mat("#403424");
  b.room("kg2", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#181008"), { locked: true, interactive: false });
  b.register("zabuton2", b.box("zabuton2", [4.0, 0.1, 1.0], [0, 0.05, 5], b.mat("#803030")));
  b.register("fusuma4", b.box("fusuma4", [3.0, 2.0, 0.05], [0, 1.2, 11.9], b.mat("#c8b070")));
  b.register("list3", b.box("list3", [0.4, 0.04, 0.3], [-2.6, 0.9, 3], b.mat("#f0e8d0")));
  b.register("enkai", b.box("enkai", [3.0, 0.5, 0.6], [0, 0.25, 8], b.mat("#402010")));
  b.sign("kg2-s", ["解体工事　明朝着工", "立入禁止"], [0.9, 0.5], [0, 2.4, 11.9], Math.PI, { bg: "#d03020", fg: "#ffffff" });
  b.lamp("kg2", [0, 2.8, 4], "#d8b878", 0.08, 7, true);
  b.lamp("kg2", [0, 2.8, 9], "#d0b070", 0.06, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("enkaikyaku", [-2.2, 0, 9.6], { ...fig, cloth: "#302018", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("enkaikyaku2", [0, 0, 11.0], { ...fig, cloth: "#0c0804", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
