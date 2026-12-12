import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の畑と農具小屋（x=-3〜3, z=0〜12）。案山子 kakashi, 収穫かご kago2, 農具小屋 koya, 井戸 ido, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a4028");
  const wall = b.mat("#4a5030");
  const ceil = b.mat("#2a3020");
  b.room("hk2", [0, 0, 6.0], 6, 12, 5.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 5.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030402"), { locked: true, interactive: false });
  b.register("kakashi", b.box("kakashi", [0.3, 1.8, 0.3], [-2.0, 0.9, 4], b.mat("#8a7a50")));
  b.register("kago2", b.box("kago2", [0.8, 0.5, 0.8], [2.2, 0.25, 5], b.mat("#a08050")));
  b.register("koya", b.box("koya", [1.6, 2.0, 1.2], [2.2, 1.0, 8.5], b.mat("#5a4a30")));
  b.register("ido", b.box("ido", [1.0, 0.8, 1.0], [-2.2, 0.4, 8], b.mat("#6a6a60")));
  b.sign("hk2-s", ["畑", "収穫期　夜間見回り"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#6a7a4a", fg: "#ffffff" });
  b.lamp("hk2", [0, 4.8, 3.5999999999999996], "#b0c0a0", 0.09, 6, true);
  b.lamp("hk2", [0, 4.8, 8.399999999999999], "#b0c0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kakashi2", [0.5, 0, 9.8], { ...fig, cloth: "#8a7a50", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kakashi3", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
