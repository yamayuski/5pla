import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 住宅街の踏切（x=-6〜6, z=0〜20）。遮断機 shadanki, 警報灯 keihou, 線路 senro, 信号小屋 koya, 帰り道 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a3a38");
  const wall = b.mat("#4a4a48");
  const ceil = b.mat("#1a1a18");
  b.room("th", [0, 0, 10.0], 12, 20, 6.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 12, 6.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000000"), { locked: true, interactive: false });
  b.register("shadanki", b.box("shadanki", [0.2, 3.0, 0.2], [-2, 1.5, 8], b.mat("#d0d0d0")));
  b.register("keihou", b.box("keihou", [0.4, 0.6, 0.2], [3, 3.0, 10], b.mat("#c02020")));
  b.register("senro", b.box("senro", [6.0, 0.1, 0.6], [0, 0.05, 14], b.mat("#707070")));
  b.register("koya", b.box("koya", [1.6, 2.0, 1.6], [4.5, 1.0, 5], b.mat("#6a6a60")));
  b.sign("th-s", ["踏切", "危険　遮断機が　下りている時は　渡らない"], [0.9, 0.45], [0, 2.3, 19.9], Math.PI, { bg: "#c0a020", fg: "#201800" });
  b.lamp("th", [0, 5.8, 6.0], "#ff6060", 0.09, 6, true);
  b.lamp("th", [0, 5.8, 14.0], "#ff6060", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("th-hito", [0.0, 0, 18.4], { ...fig, cloth: "#05050a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("th-hito2", [0, 0, 19.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
