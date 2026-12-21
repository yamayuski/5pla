import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 天文台のドームと観測室（x=-3〜3, z=0〜12）。望遠鏡 boenkyo, 星図 seizu2, 赤色灯 sekishoku, ドームのハンドル handle, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#2a2a38");
  const wall = b.mat("#3a3a4a");
  const ceil = b.mat("#1a1a28");
  b.room("tm", [0, 0, 6.0], 7, 12, 4.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 4.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#02020a"), { locked: true, interactive: false });
  b.register("boenkyo", b.box("boenkyo", [0.5, 1.6, 2.2], [-1.5, 0.8, 5], b.mat("#c0c0c0")));
  b.register("seizu2", b.box("seizu2", [1.4, 1.0, 0.1], [3.0, 1.6, 5], b.mat("#304060")));
  b.register("sekishoku", b.box("sekishoku", [0.3, 0.3, 0.3], [2.6, 1.4, 8], b.mat("#e03020")));
  b.register("handle", b.box("handle", [0.3, 1.0, 0.3], [-2.8, 0.5, 8.5], b.mat("#8a8a8a")));
  b.sign("tm-s", ["観測室", "観望会　満天の星"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#2a2a5a", fg: "#e0e0f0" });
  b.lamp("tm", [0, 4.3, 3.5999999999999996], "#e08060", 0.09, 6, true);
  b.lamp("tm", [0, 4.3, 8.399999999999999], "#e08060", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kansoku", [1.8, 0, 9.8], { ...fig, cloth: "#1a1a2a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kansoku2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
