import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 公民館の防災倉庫（x=-3〜3, z=0〜10）。非常食 hijoushoku、毛布の山 moufu、避難者名簿 meibo6、発電機 hatsudenki、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7c7868");
  const wall = b.mat("#a09c88");
  const ceil = b.mat("#5c5848");
  b.room("bs", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#201e18"), { locked: true, interactive: false });
  b.register("hijoushoku", b.box("hijoushoku", [1.6, 1.4, 0.6], [-2.2, 0.7, 3], b.mat("#c09040")));
  b.register("moufu", b.box("moufu", [1.4, 0.8, 1.0], [2.2, 0.4, 5], b.mat("#706080")));
  b.register("meibo6", b.box("meibo6", [0.4, 0.04, 0.3], [0.5, 0.95, 3.5], b.mat("#e8e4d0")));
  b.register("hatsudenki", b.box("hatsudenki", [0.8, 0.7, 0.6], [-2.2, 0.35, 8], b.mat("#c03030")));
  b.sign("bs-s", ["防災倉庫", "備蓄品　点検当番"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#2a7a4a", fg: "#ffffff" });
  b.lamp("bs", [0, 2.4, 3.0], "#e8e0b8", 0.09, 6, true);
  b.lamp("bs", [0, 2.4, 7.0], "#e8e0b8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hinansha", [1.4, 0, 8.6], { ...fig, cloth: "#706860", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hinansha2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
