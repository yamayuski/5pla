import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 小さな事務所（x=-3〜3, z=0〜11）。ファクス fax, コピー機 copy, 書類棚 tana2, 電話 denwa2, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a0a4a0");
  const wall = b.mat("#c8ccc8");
  const ceil = b.mat("#787c78");
  b.room("fx", [0, 0, 5.5], 6, 11, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#1c1e1c"), { locked: true, interactive: false });
  b.register("fax", b.box("fax", [0.6, 0.4, 0.5], [-2.6, 0.95, 3], b.mat("#d0d0c8")));
  b.register("copy", b.box("copy", [0.9, 1.0, 0.7], [2.4, 0.5, 4.5], b.mat("#a0a8b0")));
  b.register("tana2", b.box("tana2", [1.2, 1.8, 0.4], [-2.5, 0.9, 7.5], b.mat("#808078")));
  b.register("denwa2", b.box("denwa2", [0.3, 0.2, 0.3], [2.6, 0.95, 8.5], b.mat("#302828")));
  b.sign("fx-s", ["事務所", "本日　最終退出者　あなた"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#506070", fg: "#ffffff" });
  b.lamp("fx", [0, 2.5, 3.3], "#e8f0e0", 0.09, 6, true);
  b.lamp("fx", [0, 2.5, 7.699999999999999], "#e8f0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tenjou-k", [1.4, 0, 8.2], { ...fig, cloth: "#303030", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tenjou-k2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
