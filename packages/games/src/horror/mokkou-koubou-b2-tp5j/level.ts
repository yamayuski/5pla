import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 製函工場の裁断室（x=-3〜3, z=0〜11）。裁断機 saidan, 木箱の山 hako, 釘打ち機 kugi, 検寸台 kensun, 搬出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a40");
  const wall = b.mat("#7a6a50");
  const ceil = b.mat("#3a2a18");
  b.room("mk", [0, 0, 5.5], 6, 11, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020100"), { locked: true, interactive: false });
  b.register("saidan", b.box("saidan", [1.4, 1.0, 1.0], [-2.0, 0.5, 3], b.mat("#808080")));
  b.register("hako", b.box("hako", [1.0, 1.4, 1.0], [2.2, 0.7, 5], b.mat("#a08050")));
  b.register("kugi", b.box("kugi", [0.6, 0.9, 0.6], [-2.3, 0.45, 7.5], b.mat("#606060")));
  b.register("kensun", b.box("kensun", [1.6, 0.8, 0.5], [2.0, 0.4, 9.5], b.mat("#907040")));
  b.sign("mk-s", ["裁断室", "寸法は　必ず　測ること"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#604020", fg: "#ffe8b0" });
  b.lamp("mk", [0, 3.1999999999999997, 3.3], "#f0d890", 0.09, 6, true);
  b.lamp("mk", [0, 3.1999999999999997, 7.699999999999999], "#f0d890", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("mk-hito", [0.0, 0, 9.6], { ...fig, cloth: "#0a0804", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("mk-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
