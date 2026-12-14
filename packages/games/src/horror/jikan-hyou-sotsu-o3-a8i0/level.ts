import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 美術大学の展示室（x=-3.5〜3.5, z=0〜13）。彫刻 chokoku, 絵画 kaiga, 映像インスタレーション eizou, 作品リスト list, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#d0d0cc");
  const wall = b.mat("#e0e0dc");
  const ceil = b.mat("#8a8a86");
  b.room("so2", [0, 0, 6.5], 7, 13, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040404"), { locked: true, interactive: false });
  b.register("chokoku", b.box("chokoku", [0.8, 1.8, 0.8], [-2.5, 0.9, 3.5], b.mat("#c0c0b8")));
  b.register("kaiga", b.box("kaiga", [1.6, 1.2, 0.05], [3.4, 1.6, 6], b.mat("#80402a")));
  b.register("eizou", b.box("eizou", [1.6, 1.0, 0.2], [-3.4, 1.4, 9], b.mat("#101820")));
  b.register("list", b.box("list", [0.4, 0.6, 0.05], [1.5, 1.4, 12.9], b.mat("#f0f0e8")));
  b.sign("so2-s", ["展示室", "卒業制作展　（作品には　触れないでください）"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#484844", fg: "#fff8f0" });
  b.lamp("so2", [0, 3.1999999999999997, 3.9], "#fff8f0", 0.09, 6, true);
  b.lamp("so2", [0, 3.1999999999999997, 9.1], "#fff8f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("so2-hito", [0.0, 0, 11.6], { ...fig, cloth: "#0a0a08", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("so2-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
