import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 川の渡し船の船着き（x=-2.5〜2.5, z=0〜11）。船 fune, 舫い綱 moyai, 運賃箱 unchin, 時刻の札 fuda, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#283038");
  const wall = b.mat("#384048");
  const ceil = b.mat("#141a20");
  b.room("wt", [0, 0, 5.5], 5, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010203"), { locked: true, interactive: false });
  b.register("fune", b.box("fune", [1.4, 0.5, 3.0], [0, 0.25, 4], b.mat("#604830")));
  b.register("moyai", b.box("moyai", [0.1, 0.1, 2.0], [-1.8, 0.3, 6], b.mat("#a08060")));
  b.register("unchin", b.box("unchin", [0.4, 0.4, 0.3], [1.8, 1.0, 7.5], b.mat("#806040")));
  b.register("fuda", b.box("fuda", [0.6, 0.4, 0.05], [-2.4, 1.5, 9.2], b.mat("#d8d0b0")));
  b.sign("wt-s", ["渡し船", "最終便　（定員　二名）　運賃　無料"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#202830", fg: "#d8ecff" });
  b.lamp("wt", [0, 2.4, 3.3], "#b8d8f0", 0.09, 6, true);
  b.lamp("wt", [0, 2.4, 7.699999999999999], "#b8d8f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("wt-hito", [0.0, 0, 9.6], { ...fig, cloth: "#04060a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("wt-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
