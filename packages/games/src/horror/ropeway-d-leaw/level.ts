import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ゲレンデ麓のリフト乗り場と小屋（x=-3〜3, z=0〜11）。リフト椅子 lift, 操作盤 sousa, ストーブ stove, 雪かき shovel, 管理棟の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b0b8c8");
  const wall = b.mat("#8a92a0");
  const ceil = b.mat("#0a0e18");
  b.room("lf", [0, 0, 5.5], 6, 11, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000206"), { locked: true, interactive: false });
  b.register("lift", b.box("lift", [1.2, 0.8, 0.8], [-2.0, 1.4, 2.4], b.mat("#4a5a78")));
  b.register("sousa", b.box("sousa", [0.8, 1.2, 0.4], [2.2, 0.6, 4.0], b.mat("#506070")));
  b.register("stove", b.box("stove", [0.8, 0.9, 0.8], [-2.0, 0.45, 6.2], b.mat("#2a2a2a")));
  b.register("shovel", b.box("shovel", [0.2, 1.4, 0.1], [2.4, 0.7, 8.4], b.mat("#a09070")));
  b.sign("lf-s", ["リフト", "営業終了　点検中"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#0a0e18", fg: "#d0e8ff" });
  b.lamp("lf", [0, 2.8, 3.3], "#d0e8ff", 0.09, 6, true);
  b.lamp("lf", [0, 2.8, 7.699999999999999], "#d0e8ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("lf-hito", [0.0, 0, 9.4], { ...fig, cloth: "#03050a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("lf-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
