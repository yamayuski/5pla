import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 団地の外廊下の検針ボックス前（x=-3〜3, z=0〜13）。メーター meter1, 検針票 kenshinhyo, ポスト post1, 非常ベル hijoubell, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5a58");
  const wall = b.mat("#707070");
  const ceil = b.mat("#2e2e2c");
  b.room("gk", [0, 0, 6.5], 6, 13, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#08080a"), { locked: true, interactive: false });
  b.register("meter1", b.box("meter1", [0.5, 0.6, 0.3], [-2.6, 1.2, 3.5], b.mat("#a0a090")));
  b.register("kenshinhyo", b.box("kenshinhyo", [0.4, 0.05, 0.3], [2.5, 0.95, 5], b.mat("#e0dcc0")));
  b.register("post1", b.box("post1", [0.5, 0.4, 0.3], [-2.6, 1.0, 8], b.mat("#808078")));
  b.register("hijoubell", b.box("hijoubell", [0.3, 0.3, 0.15], [2.7, 1.6, 10], b.mat("#c03030")));
  b.sign("gk-s", ["団地", "検針日　十二日"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#505850", fg: "#f0f8e0" });
  b.lamp("gk", [0, 2.5, 3.9], "#e0e8d0", 0.09, 6, true);
  b.lamp("gk", [0, 2.5, 9.1], "#e0e8d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kenshin-kage", [1.6, 0, 10.6], { ...fig, cloth: "#181c18", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kenshin-kage2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
