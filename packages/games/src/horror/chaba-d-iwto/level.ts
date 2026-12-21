import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の茶畑の畝と作業小屋（x=-3〜3, z=0〜13）。防霜ファン fan, 茶摘みの籠 kago, 温度計 ondo, 作業小屋の戸 koya, 農道への出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5a44");
  const wall = b.mat("#344230");
  const ceil = b.mat("#0a120e");
  b.room("cb", [0, 0, 6.5], 6, 13, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000200"), { locked: true, interactive: false });
  b.register("fan", b.box("fan", [0.2, 3.6, 0.2], [-2.4, 1.8, 3.0], b.mat("#505058")));
  b.register("kago", b.box("kago", [0.6, 0.5, 0.5], [2.2, 0.25, 5.0], b.mat("#a08a50")));
  b.register("ondo", b.box("ondo", [0.3, 0.8, 0.1], [-2.0, 1.2, 8.0], b.mat("#a0a0a0")));
  b.register("koya", b.box("koya", [1.6, 1.8, 0.1], [2.0, 0.9, 10.6], b.mat("#6a5a40")));
  b.sign("cb-s", ["茶畑", "霜注意　零度で　ファン　作動"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#0a120e", fg: "#c8f0c8" });
  b.lamp("cb", [0, 3.8, 3.9], "#c8f0c8", 0.09, 6, true);
  b.lamp("cb", [0, 3.8, 9.1], "#c8f0c8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("cb-hito", [0.0, 0, 11.6], { ...fig, cloth: "#020502", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("cb-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
