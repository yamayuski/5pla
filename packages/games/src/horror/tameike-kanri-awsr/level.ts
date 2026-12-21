import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ため池の管理小屋（x=-3〜3, z=0〜12）。水門ハンドル suimon, 管理日誌 nisshi, 長靴 nagagutsu, 懐中電灯棚 tana2, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#586048");
  const wall = b.mat("#788068");
  const ceil = b.mat("#383e30");
  b.room("tm", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0c100a"), { locked: true, interactive: false });
  b.register("suimon", b.box("suimon", [0.8, 1.0, 0.5], [-2.4, 0.5, 4], b.mat("#6a7a6a")));
  b.register("nisshi", b.box("nisshi", [0.4, 0.05, 0.3], [2.4, 0.95, 4], b.mat("#d8d0b8")));
  b.register("nagagutsu", b.box("nagagutsu", [0.4, 0.5, 0.4], [2.5, 0.25, 8], b.mat("#303830")));
  b.register("tana2", b.box("tana2", [0.4, 1.6, 1.0], [-2.8, 0.8, 8.5], b.mat("#6a5a40")));
  b.sign("tm-s", ["管理小屋", "水門操作は二人で行うこと"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#4a7a4a", fg: "#ffffff" });
  b.lamp("tm", [0, 2.8, 3.5999999999999996], "#c0e0c0", 0.09, 6, true);
  b.lamp("tm", [0, 2.8, 8.399999999999999], "#c0e0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("mizumo", [1.6, 0, 9.4], { ...fig, cloth: "#1c2828", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("mizumo2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
