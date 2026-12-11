import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 避難所の体育館（x=-4〜4, z=0〜14）。名簿 meibo、毛布の列 moufu、ストーブ stove2、舞台 butai、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8670");
  const wall = b.mat("#a8a48c");
  const ceil = b.mat("#605c48");
  b.room("hn", [0, 0, 7.0], 8, 14, 5.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 5.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#201e14"), { locked: true, interactive: false });
  b.register("meibo", b.box("meibo", [0.5, 0.05, 0.4], [-3.0, 0.95, 3], b.mat("#f0f0e0")));
  b.register("moufu", b.box("moufu", [2.0, 0.3, 3.0], [2.4, 0.15, 6], b.mat("#4a6a8a")));
  b.register("stove2", b.box("stove2", [0.6, 0.8, 0.6], [-2.8, 0.4, 8], b.mat("#b05020")));
  b.register("butai", b.box("butai", [4.0, 0.8, 1.5], [0, 0.4, 12.5], b.mat("#6a5a3a")));
  b.sign("hn-s", ["避難所", "避難者　四十九名"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#2a6040", fg: "#ffffff" });
  b.lamp("hn", [0, 4.8, 4.2], "#f0e8c0", 0.09, 6, true);
  b.lamp("hn", [0, 4.8, 9.799999999999999], "#f0e8c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hinansha", [-2.4, 0, 10.2], { ...fig, cloth: "#505860", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hinansha2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
