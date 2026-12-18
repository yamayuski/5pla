import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 博物館の標本室（x=-2.5〜2.5, z=0〜12）。標本瓶の棚 bin, 顕微鏡 kenbi, 解説パネル panel, 展示ケース case, 標本室の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a8b098");
  const wall = b.mat("#b8c0a8");
  const ceil = b.mat("#505840");
  b.room("ks3", [0, 0, 6.0], 5, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("bin", b.box("bin", [0.5, 1.8, 1.6], [-2.3, 0.9, 3], b.mat("#c0d0b0")));
  b.register("kenbi", b.box("kenbi", [0.3, 0.5, 0.3], [1.8, 1.0, 5], b.mat("#202020")));
  b.register("panel", b.box("panel", [1.0, 0.8, 0.1], [2.4, 1.6, 8], b.mat("#406040")));
  b.register("case", b.box("case", [1.4, 1.0, 0.6], [-1.6, 0.5, 9], b.mat("#a0b0b0")));
  b.sign("ks3-s", ["標本室", "標本瓶に　触れないでください"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#304020", fg: "#f0f8c8" });
  b.lamp("ks3", [0, 2.5999999999999996, 3.5999999999999996], "#f0f8d8", 0.09, 6, true);
  b.lamp("ks3", [0, 2.5999999999999996, 8.399999999999999], "#f0f8d8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ks3-hito", [0.0, 0, 10.4], { ...fig, cloth: "#050603", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ks3-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
