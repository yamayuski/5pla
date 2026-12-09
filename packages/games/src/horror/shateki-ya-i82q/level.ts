import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 射的場（x=-5〜5, z=0〜12）。カウンター counter（register）、コルク銃 gun（register）、景品棚 shelf-a/b/c（register）、
 * 提灯 lamp、出口 exit-door。人影 owner は奥の障子、customer は軒先。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a4a2a");
  const wall = b.mat("#8a6a4a");
  const ceil = b.mat("#4a3420");
  b.room("gallery", [0, 0, 6], 10, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 10, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#4a3a2a"), { locked: true, interactive: false });
  b.register("counter", b.box("counter", [4.0, 1.0, 0.6], [0, 0.5, 3], b.mat("#8a6a3a")));
  b.register("gun", b.box("gun", [0.1, 0.1, 0.8], [0.4, 1.05, 3], b.mat("#5a3a1a")));
  const names = ["a", "b", "c"];
  for (let i = 0; i < 3; i++) {
    b.register("shelf-" + names[i], b.box("shelf-" + names[i], [3.2, 0.1, 0.8], [0, 0.8 + i * 0.5, 9 + i * 0.8], b.mat("#6a4a2a")));
    b.sign("prize-" + i, ["景品　" + (i + 1) + "段目"], [0.7, 0.3], [-1.4 + i * 1.4, 1.1 + i * 0.5, 8.6 + i * 0.8], Math.PI, { bg: "#f4f0d8", fg: "#222" });
  }
  b.sign("price", ["一回　五発", "三百円"], [1.0, 0.5], [-4.95, 1.8, 5], Math.PI / 2, { bg: "#f4f0d8", fg: "#c02020" });
  b.lamp("gallery", [-2, 2.8, 4], "#ff8040", 0.45, 8, true);
  b.lamp("gallery", [2, 2.8, 8], "#ff8040", 0.4, 8, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("owner", [0, 0, 11.6], { ...fig, cloth: "#4a3a2a", height: 0.9 }, false).rotation.y = Math.PI;
  b.figure("customer", [-4.2, 0, 8], { ...fig, cloth: "#506a8a" }, false).rotation.y = Math.PI / 2;
  return {};
};
