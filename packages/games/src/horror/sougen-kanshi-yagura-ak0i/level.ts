import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 牧場の見張り櫓（x=-2〜2, z=0〜9）。双眼鏡 sougan、牛舎の図面 zumen、無線機 musen12、ランタン lantern、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5c5430");
  const wall = b.mat("#7c7448");
  const ceil = b.mat("#403a1c");
  b.room("sg2", [0, 0, 4.5], 4, 9, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#14100a"), { locked: true, interactive: false });
  b.register("sougan", b.box("sougan", [0.3, 0.2, 0.3], [-1.6, 1.1, 6], b.mat("#303030")));
  b.register("zumen", b.box("zumen", [0.5, 0.04, 0.4], [1.5, 0.95, 3], b.mat("#e8e0c8")));
  b.register("musen12", b.box("musen12", [0.4, 0.3, 0.2], [-1.7, 1.0, 3], b.mat("#404040")));
  b.register("lantern", b.box("lantern", [0.3, 0.4, 0.3], [1.7, 0.9, 6], b.mat("#d0a040")));
  b.sign("sg2-s", ["見張り櫓", "夜間　猛獣注意"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#a08030", fg: "#201000" });
  b.lamp("sg2", [0, 2.4, 2.6999999999999997], "#f0d890", 0.09, 6, true);
  b.lamp("sg2", [0, 2.4, 6.3], "#f0d890", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("bokuya", [1.2, 0, 7.6], { ...fig, cloth: "#383020", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("bokuya2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
