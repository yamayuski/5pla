import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 換気機械室（x=-3〜3, z=0〜14）。送風機 fan, ダクト duct, 制御盤 seigyo, 点検口 tenken, 鉄扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5a5a");
  const wall = b.mat("#6a6a6a");
  const ceil = b.mat("#2a2a2a");
  b.room("ks", [0, 0, 7.0], 6, 14, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000000"), { locked: true, interactive: false });
  b.register("fan", b.box("fan", [1.6, 1.6, 0.8], [-1.5, 1.2, 5], b.mat("#808890")));
  b.register("duct", b.box("duct", [0.8, 0.8, 10.0], [2, 2.2, 7], b.mat("#a0a0a0")));
  b.register("seigyo", b.box("seigyo", [1.0, 1.6, 0.3], [-2.7, 0.8, 9], b.mat("#405040")));
  b.register("tenken", b.box("tenken", [0.6, 0.6, 0.1], [0.5, 1.2, 12.9], b.mat("#505050")));
  b.sign("ks-s", ["換気室", "点検中　（二名以上で　入室すること）"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#c0a020", fg: "#201800" });
  b.lamp("ks", [0, 2.8, 4.2], "#d0e0ff", 0.09, 6, true);
  b.lamp("ks", [0, 2.8, 9.799999999999999], "#d0e0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ks-hito", [0.0, 0, 12.4], { ...fig, cloth: "#04040a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ks-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
