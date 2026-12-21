import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い病棟の廊下（x=-1.5〜1.5, z=0〜14）。防火扉 hidoa, 消火器 shoka, 非常ベル bell1, ストレッチャー stretcher, 突き当たり exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#80887a");
  const wall = b.mat("#666e5e");
  const ceil = b.mat("#2a3026");
  b.room("bk", [0, 0, 7.0], 3, 14, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010201"), { locked: true, interactive: false });
  b.register("hidoa", b.box("hidoa", [1.2, 2.0, 0.15], [0, 1.0, 4], b.mat("#5a6a5a")));
  b.register("shoka", b.box("shoka", [0.3, 0.6, 0.3], [1.2, 0.3, 6.5], b.mat("#b02020")));
  b.register("bell1", b.box("bell1", [0.3, 0.3, 0.15], [-1.4, 1.6, 9], b.mat("#c02020")));
  b.register("stretcher", b.box("stretcher", [0.7, 0.5, 1.8], [-0.7, 0.25, 11.5], b.mat("#8a8a8a")));
  b.sign("bk-s", ["病棟", "防火扉　閉鎖中　開けるな"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#2a3026", fg: "#e0f0d8" });
  b.lamp("bk", [0, 2.5999999999999996, 4.2], "#e0f0d8", 0.09, 6, true);
  b.lamp("bk", [0, 2.5999999999999996, 9.799999999999999], "#e0f0d8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("bk-hito", [0.0, 0, 12.4], { ...fig, cloth: "#050805", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("bk-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
