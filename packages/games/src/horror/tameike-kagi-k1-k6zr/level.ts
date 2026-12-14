import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 農村のため池の堤（x=-3〜3, z=0〜14）。水位標 suii, 樋門 himon, 草刈り機 kusakari, 鳥居 torii, 帰り道の柵 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5a44");
  const wall = b.mat("#3a4a38");
  const ceil = b.mat("#2a3224");
  b.room("tk", [0, 0, 7.0], 6, 14, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020402"), { locked: true, interactive: false });
  b.register("suii", b.box("suii", [0.2, 2.0, 0.1], [-2.0, 1.0, 3], b.mat("#c0c0a0")));
  b.register("himon", b.box("himon", [1.2, 1.0, 0.6], [2.0, 0.5, 5.5], b.mat("#686c64")));
  b.register("kusakari", b.box("kusakari", [0.4, 0.3, 1.0], [-2.4, 0.15, 8], b.mat("#b04020")));
  b.register("torii", b.box("torii", [1.6, 2.0, 0.2], [1.0, 1.0, 11], b.mat("#8a2018")));
  b.sign("tk-s", ["ため池", "水抜き作業中　立入禁止　（深みあり）"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#304028", fg: "#e8f0c8" });
  b.lamp("tk", [0, 2.8, 4.2], "#d8e8c0", 0.09, 6, true);
  b.lamp("tk", [0, 2.8, 9.799999999999999], "#d8e8c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tk-hito", [0.0, 0, 12.5], { ...fig, cloth: "#06080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tk-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
