import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 漁港の製氷・氷詰め倉庫（x=-3〜3, z=0〜12）。氷の山 koori, 発泡箱の列 hako, 計量器 hakari, 搬出ベルト belt, 搬出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8098a0");
  const wall = b.mat("#90a8b0");
  const ceil = b.mat("#304048");
  b.room("fg", [0, 0, 6.0], 6, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010304"), { locked: true, interactive: false });
  b.register("koori", b.box("koori", [1.6, 1.2, 1.4], [-2.0, 0.6, 3], b.mat("#c0e0f0")));
  b.register("hako", b.box("hako", [1.0, 0.8, 1.6], [2.2, 0.4, 5], b.mat("#e8e8e0")));
  b.register("hakari", b.box("hakari", [0.6, 0.9, 0.6], [-2.2, 0.45, 7.5], b.mat("#808888")));
  b.register("belt", b.box("belt", [0.8, 0.4, 3.0], [1.8, 0.2, 9.5], b.mat("#303030")));
  b.sign("fg-s", ["氷詰め倉庫", "氷の中の物は　数えるな　数えたら　詰めよ"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#204050", fg: "#d8f0ff" });
  b.lamp("fg", [0, 3.0, 3.5999999999999996], "#d8f0ff", 0.09, 6, true);
  b.lamp("fg", [0, 3.0, 8.399999999999999], "#d8f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("fg-hito", [0.0, 0, 10.6], { ...fig, cloth: "#080c10", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("fg-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
