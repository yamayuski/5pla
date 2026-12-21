import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 映写室（x=-3〜3, z=0〜10）。映写機 projector（register）、リール reel（register）、小窓 port（register）、
 * フィルム缶の棚 cans（register）、出口 exit-door。人影 audience は小窓の外の客席、projectionist は映写機の陰。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#2a2a2e");
  const wall = b.mat("#3a3a40");
  const ceil = b.mat("#26262a");
  b.room("eisha", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#5a1a1a"), { locked: true, interactive: false });
  b.register("projector", b.box("projector", [0.9, 1.1, 0.6], [0, 0.55, 6], b.mat("#4a4a50")));
  b.register("reel", b.cylinder("reel", 0.3, 0.1, [-0.8, 1.4, 6], b.mat("#6a6a70")));
  b.register("port", b.box("port", [0.8, 0.5, 0.05], [0, 1.4, 9.9], b.mat("#101820")));
  b.register("cans", b.box("cans", [0.8, 1.6, 0.5], [-2.7, 0.8, 4], b.mat("#8a8a8a")));
  b.sign("last-show", ["最終回", "23:40"], [0.8, 0.5], [2.95, 1.7, 4], -Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.lamp("eisha", [0, 2.4, 3], "#ffb878", 0.2, 7, true);
  b.lamp("eisha", [0, 2.4, 7], "#e8a868", 0.18, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("audience", [0, 0, 9.4], { ...fig, cloth: "#101010", height: 1.0 }, false).rotation.y = Math.PI;
  b.figure("projectionist", [1.2, 0, 5.2], { ...fig, cloth: "#505058", height: 1.05 }, false).rotation.y = -Math.PI / 2;
  return {};
};
