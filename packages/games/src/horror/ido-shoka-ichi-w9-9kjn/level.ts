import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 大学図書館の地下書庫（x=-3.5〜3.5, z=0〜12）。移動書架 shoka, 操作ハンドル handoru, 貸出カウンター counter, 閲覧机 tsukue, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#605848");
  const wall = b.mat("#706858");
  const ceil = b.mat("#302a20");
  b.room("is", [0, 0, 6.0], 7, 12, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030302"), { locked: true, interactive: false });
  b.register("shoka", b.box("shoka", [2.4, 2.0, 0.8], [-2.0, 1.0, 3], b.mat("#5a4028")));
  b.register("handoru", b.box("handoru", [0.2, 0.2, 0.2], [0.6, 1.1, 4], b.mat("#a0a0a0")));
  b.register("counter", b.box("counter", [1.6, 1.0, 0.6], [2.4, 0.5, 6.5], b.mat("#6a5030")));
  b.register("tsukue", b.box("tsukue", [1.4, 0.8, 0.8], [-2.4, 0.4, 9], b.mat("#806040")));
  b.sign("is-s", ["地下書庫", "書架の　操作中は　通路に　立ち入らないでください"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#483820", fg: "#fff0c8" });
  b.lamp("is", [0, 2.4, 3.5999999999999996], "#f0e0b0", 0.09, 6, true);
  b.lamp("is", [0, 2.4, 8.399999999999999], "#f0e0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("is-hito", [0.0, 0, 10.4], { ...fig, cloth: "#0a0806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("is-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
