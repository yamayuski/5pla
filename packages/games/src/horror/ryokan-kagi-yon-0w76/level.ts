import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 旅館の廊下（x=-3〜3, z=0〜16）。鍵箱 kagi, 宿帳 yadocho, 館内電話 kannai, 襖 fusuma, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5038");
  const wall = b.mat("#8a6c4c");
  const ceil = b.mat("#382818");
  b.room("ry", [0, 0, 8.0], 6, 16, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0704"), { locked: true, interactive: false });
  b.register("kagi", b.box("kagi", [0.8, 0.6, 0.2], [-2.7, 1.4, 3], b.mat("#503018")));
  b.register("yadocho", b.box("yadocho", [0.5, 0.1, 0.35], [2.4, 0.95, 5], b.mat("#e0d8c0")));
  b.register("kannai", b.box("kannai", [0.3, 0.4, 0.2], [-2.8, 1.2, 9], b.mat("#201810")));
  b.register("fusuma", b.box("fusuma", [1.0, 2.0, 0.1], [2.8, 1.0, 12], b.mat("#d8d0b0")));
  b.sign("ry-s", ["廊下", "客室　十室"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#402a18", fg: "#f8e8c8" });
  b.lamp("ry", [0, 2.8, 4.8], "#f0c888", 0.09, 6, true);
  b.lamp("ry", [0, 2.8, 11.2], "#f0c888", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ryokan-kyaku", [1.6, 0, 13.5], { ...fig, cloth: "#201810", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ryokan-kyaku2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
