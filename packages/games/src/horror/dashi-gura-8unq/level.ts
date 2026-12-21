import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山車蔵（x=-3.5〜3.5, z=0〜13）。山車 dashi、人形 ningyo2、太鼓 taiko、提灯の箱 chochin、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a3028");
  const wall = b.mat("#6a5a44");
  const ceil = b.mat("#4a3c2a");
  b.room("dg2", [0, 0, 6.5], 7, 13, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#201408"), { locked: true, interactive: false });
  b.register("dashi", b.box("dashi", [2.6, 2.4, 3.0], [-1.5, 1.2, 6.5], b.mat("#7a2820")));
  b.register("ningyo2", b.box("ningyo2", [0.5, 1.0, 0.4], [-1.5, 2.9, 6.5], b.mat("#e8d8c0")));
  b.register("taiko", b.cylinder("taiko", 0.7, 0.9, [2.6, 0.45, 4], b.mat("#a07040")));
  b.register("chochin", b.box("chochin", [1.0, 0.6, 0.8], [2.8, 0.3, 9], b.mat("#c8b890")));
  b.sign("dg2-s", ["祭礼　三日前", "山車　点検"], [0.8, 0.4], [0, 2.8, 12.9], Math.PI, { bg: "#c02020", fg: "#fff0c0" });
  b.lamp("dg2", [0, 3.4, 4], "#ffc890", 0.14, 8, true);
  b.lamp("dg2", [0, 3.4, 10], "#ffb880", 0.12, 8, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hanten", [2.4, 0, 7.5], { ...fig, cloth: "#a02020", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ningyo3", [0, 0, 12.2], { ...fig, cloth: "#c8b8a0", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
