import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 小学校の体育館（x=-4〜4, z=0〜13）。点呼板 tenko, 防災倉庫 souko, 毛布の山 moufu, 拡声器 kakusei, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#707868");
  const wall = b.mat("#808878");
  const ceil = b.mat("#3c4038");
  b.room("bk", [0, 0, 6.5], 8, 13, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030403"), { locked: true, interactive: false });
  b.register("tenko", b.box("tenko", [1.0, 1.4, 0.1], [-2.5, 1.4, 3], b.mat("#e0e0d0")));
  b.register("souko", b.box("souko", [1.8, 2.0, 0.8], [3.2, 1.0, 5], b.mat("#506850")));
  b.register("moufu", b.box("moufu", [2.0, 0.8, 1.0], [-2.8, 0.4, 8], b.mat("#807860")));
  b.register("kakusei", b.box("kakusei", [0.3, 0.3, 0.4], [0.5, 1.0, 6.5], b.mat("#404040")));
  b.sign("bk-s", ["体育館", "防災訓練　避難者　五十名　（点呼　実施中）"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#404838", fg: "#f0fce0" });
  b.lamp("bk", [0, 3.8, 3.9], "#e8f0d8", 0.09, 6, true);
  b.lamp("bk", [0, 3.8, 9.1], "#e8f0d8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("bk-hito", [0.0, 0, 11.6], { ...fig, cloth: "#080a06", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("bk-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
