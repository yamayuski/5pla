import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 団地の検針ボックス前（x=-3〜3, z=0〜13）。メーター meter3, 配管 haikan, 検針票 kenshin, 郵便受け post2, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a48");
  const wall = b.mat("#8a7a66");
  const ceil = b.mat("#342c20");
  b.room("sd", [0, 0, 6.5], 6, 13, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0c0a06"), { locked: true, interactive: false });
  b.register("meter3", b.box("meter3", [0.5, 0.5, 0.2], [-2.8, 1.2, 3], b.mat("#706860")));
  b.register("haikan", b.box("haikan", [0.2, 2.6, 0.2], [2.8, 1.3, 5], b.mat("#808078")));
  b.register("kenshin", b.box("kenshin", [0.4, 0.05, 0.3], [-2.6, 0.95, 8], b.mat("#e0d8c0")));
  b.register("post2", b.box("post2", [0.8, 0.6, 0.3], [2.7, 1.0, 9.5], b.mat("#907058")));
  b.sign("sd-s", ["団地", "検針　三号棟"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#807058", fg: "#fff8e8" });
  b.lamp("sd", [0, 2.8, 3.9], "#ffc888", 0.09, 6, true);
  b.lamp("sd", [0, 2.8, 9.1], "#ffc888", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ushiro-m", [1.5, 0, 10.0], { ...fig, cloth: "#484038", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ushiro-m2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
