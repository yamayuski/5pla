import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 配水池の点検室と通路（x=-2.5〜2.5, z=0〜13）。水位計 suiikei, 点検ハッチ hatch, 薬注タンク tank, 梯子 hashigo, 点検室の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#788078");
  const wall = b.mat("#485048");
  const ceil = b.mat("#04060a");
  b.room("jh", [0, 0, 6.5], 5, 13, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000203"), { locked: true, interactive: false });
  b.register("suiikei", b.box("suiikei", [0.5, 1.6, 0.3], [-1.9, 0.8, 2.8], b.mat("#c0c8b8")));
  b.register("hatch", b.box("hatch", [1.2, 0.1, 1.2], [1.4, 0.05, 5.0], b.mat("#505860")));
  b.register("tank", b.box("tank", [1.0, 1.6, 1.0], [-1.7, 0.8, 8.0], b.mat("#608080")));
  b.register("hashigo", b.box("hashigo", [0.5, 2.4, 0.2], [1.9, 1.2, 9.8], b.mat("#909090")));
  b.sign("jh-s", ["点検室", "配水池　内　立入　禁止　水位　低下　中"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#04060a", fg: "#a8e8d8" });
  b.lamp("jh", [0, 2.8, 3.9], "#a8e8d8", 0.09, 6, true);
  b.lamp("jh", [0, 2.8, 9.1], "#a8e8d8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("jh-hito", [0.0, 0, 11.4], { ...fig, cloth: "#000203", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("jh-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
