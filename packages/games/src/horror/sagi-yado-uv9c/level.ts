import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 湿原の観察小屋（x=-2〜2, z=0〜8）。覗き窓 nozoki2、観察ノート note2、双眼鏡 sougankyou2、ベンチ bench6、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5a40");
  const wall = b.mat("#6a7a5c");
  const ceil = b.mat("#303c28");
  b.room("sg2", [0, 0, 4.0], 4, 8, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0c1008"), { locked: true, interactive: false });
  b.register("nozoki2", b.box("nozoki2", [2.4, 0.4, 0.1], [0, 1.4, 7.8], b.mat("#202820")));
  b.register("note2", b.box("note2", [0.4, 0.04, 0.3], [-1.4, 0.95, 3], b.mat("#e0d8c0")));
  b.register("sougankyou2", b.box("sougankyou2", [0.3, 0.3, 0.2], [1.4, 1.0, 3], b.mat("#303030")));
  b.register("bench6", b.box("bench6", [1.6, 0.4, 0.5], [0, 0.2, 4.5], b.mat("#604830")));
  b.sign("sg2-s", ["観察小屋", "静かに　鳥が逃げます"], [0.9, 0.45], [0, 2.3, 7.9], Math.PI, { bg: "#608048", fg: "#ffffff" });
  b.lamp("sg2", [0, 2.1999999999999997, 2.4], "#c0d8a8", 0.09, 6, true);
  b.lamp("sg2", [0, 2.1999999999999997, 5.6], "#c0d8a8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kangaisha", [-0.8, 0, 6.4], { ...fig, cloth: "#303830", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kangaisha2", [0, 0, 7.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
