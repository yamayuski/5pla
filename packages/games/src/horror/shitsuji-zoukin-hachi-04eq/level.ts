import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 旧校舎の廊下（x=-2〜2, z=0〜16）。雑巾バケツ bakketsu、掃除用具入れ souji、教室の戸 kyoshitsu、階段の踊り場 odoriba、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6a52");
  const wall = b.mat("#8a8a6c");
  const ceil = b.mat("#3c3c2c");
  b.room("zk", [0, 0, 8.0], 4, 16, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0e0e08"), { locked: true, interactive: false });
  b.register("bakketsu", b.box("bakketsu", [0.4, 0.4, 0.4], [-1.4, 0.2, 3], b.mat("#506890")));
  b.register("souji", b.box("souji", [0.5, 1.8, 0.4], [1.7, 0.9, 5], b.mat("#706850")));
  b.register("kyoshitsu", b.box("kyoshitsu", [0.1, 2.0, 1.0], [-1.95, 1.0, 9], b.mat("#907850")));
  b.register("odoriba", b.box("odoriba", [1.6, 0.1, 1.0], [0, 0.05, 14], b.mat("#6a6850")));
  b.sign("zk-s", ["旧校舎", "二階　廊下"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#605830", fg: "#f0f0c0" });
  b.lamp("zk", [0, 3.0, 4.8], "#f0f0c0", 0.09, 6, true);
  b.lamp("zk", [0, 3.0, 11.2], "#f0f0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("seito", [0.0, 0, 12.0], { ...fig, cloth: "#383838", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("seito2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
