import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 高層ビルの外壁ゴンドラと屋上機械室（x=-3〜3, z=0〜12）。ゴンドラ gondola2, 操作盤 sousa2, ロープ rope, 窓拭き道具 mado3, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#38404a");
  const wall = b.mat("#586270");
  const ceil = b.mat("#222a34");
  b.room("tg", [0, 0, 6.0], 6, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#06080c"), { locked: true, interactive: false });
  b.register("gondola2", b.box("gondola2", [1.6, 1.2, 1.0], [-1.8, 0.6, 4], b.mat("#b0b8c0")));
  b.register("sousa2", b.box("sousa2", [0.5, 1.2, 0.4], [2.6, 0.6, 3.5], b.mat("#404850")));
  b.register("rope", b.box("rope", [0.1, 2.5, 0.1], [2.2, 1.25, 7.5], b.mat("#c0a060")));
  b.register("mado3", b.box("mado3", [0.5, 0.3, 0.3], [-2.4, 0.15, 8.5], b.mat("#a0a8b0")));
  b.sign("tg-s", ["屋上", "高所作業　安全帯着用"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#c8a020", fg: "#202020" });
  b.lamp("tg", [0, 3.1999999999999997, 3.5999999999999996], "#d0e0ff", 0.09, 6, true);
  b.lamp("tg", [0, 3.1999999999999997, 8.399999999999999], "#d0e0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("jimuin", [1.6, 0, 9.8], { ...fig, cloth: "#303038", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("jimuin2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
