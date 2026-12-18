import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 港のコンテナの中と周囲（x=-1.5〜1.5, z=0〜13）。ストーブ stove, 寝袋 negukuro, 積荷の木箱 hako, 書類入れ shorui, 外への出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5e58");
  const wall = b.mat("#44483e");
  const ceil = b.mat("#1c1e18");
  b.room("cn", [0, 0, 6.5], 3, 13, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("stove", b.box("stove", [0.4, 0.5, 0.4], [-0.9, 0.25, 3.5], b.mat("#a04020")));
  b.register("negukuro", b.box("negukuro", [0.7, 0.2, 1.8], [0.6, 0.1, 6], b.mat("#506050")));
  b.register("hako", b.box("hako", [0.8, 0.8, 0.8], [-0.8, 0.4, 8.5], b.mat("#8a6a40")));
  b.register("shorui", b.box("shorui", [0.4, 0.3, 0.1], [1.2, 1.2, 10.5], b.mat("#c0c0a8")));
  b.sign("cn-s", ["コンテナ", "積荷は　生き物　を　含みません"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#1c1e18", fg: "#e8c890" });
  b.lamp("cn", [0, 2.4, 3.9], "#e8c890", 0.09, 6, true);
  b.lamp("cn", [0, 2.4, 9.1], "#e8c890", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("cn-hito", [0.0, 0, 11.4], { ...fig, cloth: "#050504", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("cn-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
