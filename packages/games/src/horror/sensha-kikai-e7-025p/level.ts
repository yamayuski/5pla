import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** セルフ洗車場の洗車機ブース（x=-3〜3, z=0〜12）。洗車機のブラシ burashi, 軽自動車 kuruma, 料金機 ryokin, 排水溝 haisui, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a6068");
  const wall = b.mat("#6a7078");
  const ceil = b.mat("#2e3238");
  b.room("sn", [0, 0, 6.0], 6, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030304"), { locked: true, interactive: false });
  b.register("burashi", b.box("burashi", [0.4, 2.4, 0.4], [-2.4, 1.2, 4], b.mat("#2060a0")));
  b.register("kuruma", b.box("kuruma", [1.6, 1.2, 3.0], [1.0, 0.6, 6], b.mat("#c0c8d0")));
  b.register("ryokin", b.box("ryokin", [0.5, 1.2, 0.4], [2.6, 0.6, 2], b.mat("#a08040")));
  b.register("haisui", b.box("haisui", [1.5, 0.05, 0.4], [-1.0, 0.03, 9], b.mat("#202428")));
  b.sign("sn-s", ["洗車場", "洗車中は　窓を開けないでください"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#305070", fg: "#e0f4ff" });
  b.lamp("sn", [0, 3.0, 3.5999999999999996], "#d8f0ff", 0.09, 6, true);
  b.lamp("sn", [0, 3.0, 8.399999999999999], "#d8f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sn-hito", [0.0, 0, 10.8], { ...fig, cloth: "#06080c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sn-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
