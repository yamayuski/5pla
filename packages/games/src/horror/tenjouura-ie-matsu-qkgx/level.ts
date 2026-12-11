import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古民家の居間（x=-3〜3, z=0〜10）。天井の点検口 tenken9、仏壇 butsudan、囲炉裏 irori、梯子 hashigo, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5c4830");
  const wall = b.mat("#7c6444");
  const ceil = b.mat("#443420");
  b.room("ko", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#1c1408"), { locked: true, interactive: false });
  b.register("tenken9", b.box("tenken9", [0.8, 0.05, 0.8], [0, 2.55, 5], b.mat("#302418")));
  b.register("butsudan", b.box("butsudan", [1.0, 1.6, 0.6], [-2.4, 0.8, 8], b.mat("#201008")));
  b.register("irori", b.box("irori", [1.2, 0.2, 1.2], [1.5, 0.1, 6], b.mat("#383028")));
  b.register("hashigo", b.box("hashigo", [0.5, 2.4, 0.1], [0.6, 1.2, 4.2], b.mat("#907850")));
  b.sign("ko-s", ["相続", "立入前に御清め"], [0.7, 0.35], [0, 2.2, 9.9], Math.PI, { bg: "#301c10", fg: "#f0d8a8" });
  b.lamp("ko", [0, 2.3, 3], "#e8c088", 0.1, 5, true);
  b.lamp("ko", [0, 2.3, 7], "#d8b078", 0.08, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("obaa", [2.2, 0, 8.4], { ...fig, cloth: "#383028", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("obaa2", [0, 0, 9.2], { ...fig, cloth: "#0c0804", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
