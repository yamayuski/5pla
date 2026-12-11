import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山道の自販機小屋（x=-2〜2, z=0〜9）。自販機 jihanki、補充カート cart5、売り切れ表示 urikire、釣り銭口 tsuri、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#505850");
  const wall = b.mat("#708070");
  const ceil = b.mat("#384038");
  b.room("jh", [0, 0, 4.5], 4, 9, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0c1008"), { locked: true, interactive: false });
  b.register("jihanki", b.box("jihanki", [1.0, 1.9, 0.8], [-1.2, 0.95, 8.4], b.mat("#c04020")));
  b.register("cart5", b.box("cart5", [0.8, 0.9, 0.5], [1.4, 0.45, 3.5], b.mat("#808888")));
  b.register("urikire", b.box("urikire", [0.4, 0.2, 0.1], [0.2, 1.5, 8], b.mat("#e0e0d0")));
  b.register("tsuri", b.box("tsuri", [0.3, 0.2, 0.2], [-1.2, 0.8, 7.9], b.mat("#303030")));
  b.sign("jh-s", ["自販機小屋", "冷たい　あったか〜い"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#c04020", fg: "#ffffff" });
  b.lamp("jh", [0, 2.3, 2.6999999999999997], "#d8f0d0", 0.09, 6, true);
  b.lamp("jh", [0, 2.3, 6.3], "#d8f0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tabibito", [1.2, 0, 7.4], { ...fig, cloth: "#403830", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tabibito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
