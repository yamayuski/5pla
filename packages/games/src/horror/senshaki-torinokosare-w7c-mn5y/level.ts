import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜のコイン洗車場の洗車機レーン内（x=-2〜2, z=0〜12）。ブラシ burashi, 料金機 ryoukin, 操作パネル panel, 水の壁 kabe, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#505860");
  const wall = b.mat("#687078");
  const ceil = b.mat("#202830");
  b.room("sc", [0, 0, 6.0], 4, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#04060a"), { locked: true, interactive: false });
  b.register("burashi", b.box("burashi", [0.4, 2.4, 0.4], [-1.4, 1.2, 5], b.mat("#4060d0")));
  b.register("ryoukin", b.box("ryoukin", [0.5, 1.0, 0.3], [1.7, 0.5, 2], b.mat("#a0a0a8")));
  b.register("panel", b.box("panel", [0.4, 0.3, 0.1], [1.7, 1.2, 6], b.mat("#202830")));
  b.register("kabe", b.box("kabe", [0.1, 2.0, 1.6], [1.9, 1.0, 9], b.mat("#90c0e0")));
  b.sign("sc-s", ["洗車レーン", "洗車中　車内待機　残り　五分"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#303840", fg: "#d8f0ff" });
  b.lamp("sc", [0, 3.0, 3.5999999999999996], "#c0e0ff", 0.09, 6, true);
  b.lamp("sc", [0, 3.0, 8.399999999999999], "#c0e0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sc-hito", [-1.0, 0, 9.0], { ...fig, cloth: "#080c10", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sc-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
