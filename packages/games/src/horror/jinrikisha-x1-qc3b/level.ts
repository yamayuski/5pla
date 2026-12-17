import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古都の石畳の小路（x=-2〜2, z=0〜15）。人力車 sha, 石灯籠 tourou, 格子戸 koushi, 提灯 chouchin, 小路の突き当たり exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6050");
  const wall = b.mat("#4a4238");
  const ceil = b.mat("#14120e");
  b.room("jr", [0, 0, 7.5], 4, 15, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020201"), { locked: true, interactive: false });
  b.register("sha", b.box("sha", [1.0, 0.9, 1.4], [0.0, 0.45, 2.5], b.mat("#802020")));
  b.register("tourou", b.box("tourou", [0.4, 1.2, 0.4], [-1.6, 0.6, 6], b.mat("#808078")));
  b.register("koushi", b.box("koushi", [0.1, 1.8, 1.4], [1.95, 0.9, 9], b.mat("#5a4028")));
  b.register("chouchin", b.box("chouchin", [0.4, 0.5, 0.4], [-1.5, 2.0, 11], b.mat("#e04020")));
  b.sign("jr-s", ["小路", "観光　人力車　最終便　　運行　二十一時"], [0.9, 0.45], [0, 2.3, 14.9], Math.PI, { bg: "#601818", fg: "#fff0d0" });
  b.lamp("jr", [0, 3.1999999999999997, 4.5], "#ffb868", 0.09, 6, true);
  b.lamp("jr", [0, 3.1999999999999997, 10.5], "#ffb868", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("jr-hito", [0.0, 0, 13.6], { ...fig, cloth: "#08080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("jr-hito2", [0, 0, 14.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
