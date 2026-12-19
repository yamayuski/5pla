import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** セルフ洗車場の洗車機トンネルと待機場（x=-2〜2, z=0〜12）。洗浄ブラシ burashi, 操作パネル panel, 水たまり mizu, 料金箱 ryokin, 出口扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#505860");
  const wall = b.mat("#3c444c");
  const ceil = b.mat("#14181c");
  b.room("sn", [0, 0, 6.0], 4, 12, 3, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 3, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000203"), { locked: true, interactive: false });
  b.register("burashi", b.box("burashi", [1.6, 1.6, 0.3], [0.0, 0.8, 5.0], b.mat("#2060a0")));
  b.register("panel", b.box("panel", [0.4, 0.6, 0.1], [1.8, 1.2, 2.5], b.mat("#203040")));
  b.register("mizu", b.box("mizu", [1.2, 0.02, 1.2], [-1.0, 0.01, 8.0], b.mat("#3050a0")));
  b.register("ryokin", b.box("ryokin", [0.4, 0.6, 0.4], [1.7, 0.8, 9.0], b.mat("#808080")));
  b.sign("sn-s", ["洗車場", "洗車中は　絶対に　窓を　開けないでください"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#14181c", fg: "#c0e0ff" });
  b.lamp("sn", [0, 2.8, 3.5999999999999996], "#c0e0ff", 0.09, 6, true);
  b.lamp("sn", [0, 2.8, 8.399999999999999], "#c0e0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sn-hito", [0.0, 0, 10.6], { ...fig, cloth: "#030508", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sn-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
