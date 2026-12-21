import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 霊園の管理事務所（x=-2.5〜2.5, z=0〜10）。区画図 kukaku、埋葬台帳 maisou、シャベル shabel、窓の墓標 bohyou、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#403c38");
  const wall = b.mat("#5a5650");
  const ceil = b.mat("#2c2824");
  b.room("dh2", [0, 0, 5.0], 5, 10, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0e0c0a"), { locked: true, interactive: false });
  b.register("kukaku", b.box("kukaku", [1.2, 0.9, 0.04], [-2.45, 1.5, 4], b.mat("#d8d0b8")));
  b.register("maisou", b.box("maisou", [0.5, 0.04, 0.4], [0.6, 0.9, 3.5], b.mat("#e0d8c0")));
  b.register("shabel", b.box("shabel", [0.1, 1.4, 0.2], [2.3, 0.7, 5.5], b.mat("#584830")));
  b.register("bohyou", b.box("bohyou", [2.0, 1.0, 0.05], [0, 1.5, 9.85], b.mat("#101414")));
  b.sign("dh2-s", ["霊園管理事務所", "夜間　施錠"], [0.8, 0.4], [0, 2.1, 9.9], Math.PI, { bg: "#d8d4c8", fg: "#302c24" });
  b.lamp("dh2", [0, 2.3, 3], "#d0c8a8", 0.08, 5, true);
  b.lamp("dh2", [0, 2.3, 7], "#c8c0a0", 0.06, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sankeisha", [1.8, 0, 8.6], { ...fig, cloth: "#202020", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sankeisha2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
