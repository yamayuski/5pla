import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 大学図書館の書庫（x=-2.5〜2.5, z=0〜13）。書架 shoka, 返却カート cart, 閲覧机 tsukue, 貸出機 kashidashi, 閉架の鉄扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8070");
  const wall = b.mat("#5a5040");
  const ceil = b.mat("#706858");
  b.room("ie", [0, 0, 6.5], 5, 13, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020201"), { locked: true, interactive: false });
  b.register("shoka", b.box("shoka", [0.5, 2.2, 2.4], [-2.0, 1.1, 4], b.mat("#4a3a28")));
  b.register("cart", b.box("cart", [0.6, 0.9, 0.9], [1.6, 0.45, 5.5], b.mat("#808080")));
  b.register("tsukue", b.box("tsukue", [1.2, 0.8, 0.7], [-1.5, 0.4, 8.5], b.mat("#7a6040")));
  b.register("kashidashi", b.box("kashidashi", [0.5, 1.0, 0.4], [2.0, 0.5, 10], b.mat("#303840")));
  b.sign("ie-s", ["書庫", "閉館後　書庫内　立入　禁止"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#504030", fg: "#fff0d0" });
  b.lamp("ie", [0, 2.8, 3.9], "#ffe8b0", 0.09, 6, true);
  b.lamp("ie", [0, 2.8, 9.1], "#ffe8b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ie-hito", [0.0, 0, 11.6], { ...fig, cloth: "#08060a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ie-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
