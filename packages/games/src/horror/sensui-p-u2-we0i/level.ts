import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 退役潜水艦の艦内見学通路（x=-1.2〜1.2, z=0〜14）。潜望鏡 senbou, 魚雷発射管 gyorai, 計器盤 keiki, 艦内電話 denwa, 昇降ハッチ exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#484c48");
  const wall = b.mat("#585c58");
  const ceil = b.mat("#1c201c");
  b.room("sp", [0, 0, 7.0], 2.4, 14, 2.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 2.4, 2.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010101"), { locked: true, interactive: false });
  b.register("senbou", b.box("senbou", [0.3, 1.8, 0.3], [-0.9, 0.9, 3], b.mat("#808480")));
  b.register("gyorai", b.box("gyorai", [0.4, 0.4, 1.6], [0.8, 0.5, 5.5], b.mat("#606460")));
  b.register("keiki", b.box("keiki", [0.1, 0.8, 0.8], [-1.15, 1.3, 8], b.mat("#303430")));
  b.register("denwa", b.box("denwa", [0.2, 0.3, 0.2], [1.1, 1.4, 10], b.mat("#a09060")));
  b.sign("sp-s", ["艦内通路", "潜航中は　扉を　開けるな"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#282c28", fg: "#e0d090" });
  b.lamp("sp", [0, 2.0, 4.2], "#d8c890", 0.09, 6, true);
  b.lamp("sp", [0, 2.0, 9.799999999999999], "#d8c890", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sp-hito", [0.0, 0, 12.4], { ...fig, cloth: "#060806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sp-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
