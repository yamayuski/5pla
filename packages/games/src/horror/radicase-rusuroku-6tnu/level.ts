import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 祖父の六畳間（x=-3〜3, z=0〜9）。ラジカセ radio（register）、テープ棚 tapes（register）、卓袱台 chabudai、
 * 柱時計 clock（register）、出口 exit-door。人影 grandpa は座布団、voice は押入れの前。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b09868");
  const wall = b.mat("#d0c4a0");
  const ceil = b.mat("#c0b490");
  b.room("rokujo", [0, 0, 4.5], 6, 9, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#5a4a3a"), { locked: true, interactive: false });
  b.register("radio", b.box("radio", [0.6, 0.3, 0.25], [0, 0.55, 7.5], b.mat("#2a2a2e")));
  b.box("chabudai", [1.0, 0.4, 1.0], [0, 0.2, 7.5], b.mat("#8a6a3a"));
  b.register("tapes", b.box("tapes", [0.5, 1.2, 0.3], [-2.8, 0.6, 5], b.mat("#6a4a2a")));
  b.register("clock", b.box("clock", [0.4, 0.8, 0.15], [2.9, 1.8, 4], b.mat("#3a2210")));
  b.sign("tape-label", ["留守録", "最後"], [0.4, 0.3], [-2.75, 1.4, 5], Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.lamp("rokujo", [0, 2.5, 4], "#ffe0a0", 0.3, 7, true);
  b.lamp("rokujo", [0, 2.5, 7], "#ffd890", 0.25, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("grandpa", [0, 0, 8.5], { ...fig, cloth: "#6a6a7a", height: 0.9 }, false).rotation.y = Math.PI;
  b.figure("voice", [-2.0, 0, 8.6], { ...fig, cloth: "#101010", height: 1.1 }, false).rotation.y = Math.PI / 2;
  return {};
};
