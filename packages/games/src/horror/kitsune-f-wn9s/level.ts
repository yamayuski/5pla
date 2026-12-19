import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山道の途中の鳥居と石段（x=-2.5〜2.5, z=0〜14）。提灯 chochin, 狐の石像 kitsune, 道標 michishirube, 古い傘 kasa, 山道の出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4050");
  const wall = b.mat("#342c3a");
  const ceil = b.mat("#0c0814");
  b.room("kf", [0, 0, 7.0], 5, 14, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#01000a"), { locked: true, interactive: false });
  b.register("chochin", b.box("chochin", [0.4, 0.6, 0.4], [-2.0, 1.4, 3.5], b.mat("#c04020")));
  b.register("kitsune", b.box("kitsune", [0.6, 0.9, 0.5], [2.0, 0.45, 5.5], b.mat("#808078")));
  b.register("michishirube", b.box("michishirube", [0.3, 1.2, 0.2], [-2.0, 0.6, 8.5], b.mat("#8a7a58")));
  b.register("kasa", b.box("kasa", [0.9, 0.2, 0.9], [2.0, 0.1, 11.0], b.mat("#a04030")));
  b.sign("kf-s", ["山道", "狐の嫁入り　行列を　見てはならない"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#0c0814", fg: "#ffd0a0" });
  b.lamp("kf", [0, 3.4, 4.2], "#ffd0a0", 0.09, 6, true);
  b.lamp("kf", [0, 3.4, 9.799999999999999], "#ffd0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kf-hito", [0.0, 0, 12.4], { ...fig, cloth: "#03010a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kf-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
