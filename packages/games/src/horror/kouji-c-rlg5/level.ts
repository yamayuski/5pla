import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 建設中ビルの足場と仮設エレベーター（x=-2〜2, z=0〜12）。エレベーター elev, 足場板 ashiba, ヘルメット棚 helmet, 工程表 kotei, 資材搬入口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8a84");
  const wall = b.mat("#6a6a64");
  const ceil = b.mat("#1c1c1c");
  b.room("kj", [0, 0, 6.0], 4, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010101"), { locked: true, interactive: false });
  b.register("elev", b.box("elev", [1.2, 2.2, 0.2], [-1.2, 1.1, 2.4], b.mat("#c0a030")));
  b.register("ashiba", b.box("ashiba", [1.4, 0.2, 2.0], [1.2, 0.1, 4.8], b.mat("#7a7a78")));
  b.register("helmet", b.box("helmet", [0.9, 0.5, 0.4], [-1.6, 1.4, 7.0], b.mat("#d8d040")));
  b.register("kotei", b.box("kotei", [0.9, 0.7, 0.1], [1.9, 1.6, 9.0], b.mat("#e8e4d0")));
  b.sign("kj-s", ["工事現場", "危険　立入禁止　高所作業中"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#1c1c1c", fg: "#f0e0a0" });
  b.lamp("kj", [0, 3.1999999999999997, 3.5999999999999996], "#f0e0a0", 0.09, 6, true);
  b.lamp("kj", [0, 3.1999999999999997, 8.399999999999999], "#f0e0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kj-hito", [0.0, 0, 10.4], { ...fig, cloth: "#050505", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kj-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
