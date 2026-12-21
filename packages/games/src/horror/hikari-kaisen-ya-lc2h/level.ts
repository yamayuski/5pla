import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 路上のマンホール脇の作業車（x=-3〜3, z=0〜11）。融着機 yuuchaku, ケーブルドラム drum, 測定器 sokuteiki, 工事札 fuda, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#505658");
  const wall = b.mat("#606668");
  const ceil = b.mat("#202424");
  b.room("hk", [0, 0, 5.5], 6, 11, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060808"), { locked: true, interactive: false });
  b.register("yuuchaku", b.box("yuuchaku", [0.6, 0.4, 0.5], [-2.4, 0.9, 3], b.mat("#808880")));
  b.register("drum", b.box("drum", [0.8, 0.8, 0.5], [2.4, 0.4, 5], b.mat("#c08030")));
  b.register("sokuteiki", b.box("sokuteiki", [0.5, 0.3, 0.3], [-2.5, 0.9, 7.5], b.mat("#404848")));
  b.register("fuda", b.box("fuda", [0.4, 0.3, 0.04], [2.9, 1.5, 9], b.mat("#e0d8b8")));
  b.sign("hk-s", ["作業車", "夜間工事　光回線　接続"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#2c3638", fg: "#e8ffff" });
  b.lamp("hk", [0, 2.1999999999999997, 3.3], "#a0f0ff", 0.09, 6, true);
  b.lamp("hk", [0, 2.1999999999999997, 7.699999999999999], "#a0f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hikari-kage", [1.6, 0, 8.8], { ...fig, cloth: "#0c1214", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hikari-kage2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
