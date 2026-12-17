import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 環状線の車両の中（x=-1.5〜1.5, z=0〜18）。座席 zaseki, つり革 tsurikawa, 路線図 rosen, 運転席 unten, 連結扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a8a6a");
  const wall = b.mat("#8a9a7a");
  const ceil = b.mat("#3a4a2a");
  b.room("kj2", [0, 0, 9.0], 3, 18, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010201"), { locked: true, interactive: false });
  b.register("zaseki", b.box("zaseki", [0.5, 0.5, 6.0], [-1.2, 0.25, 6], b.mat("#306030")));
  b.register("tsurikawa", b.box("tsurikawa", [0.1, 0.3, 0.1], [0.4, 2.0, 8], b.mat("#d0d0c0")));
  b.register("rosen", b.box("rosen", [1.2, 0.4, 0.05], [1.4, 1.8, 4], b.mat("#f0f0e0")));
  b.register("unten", b.box("unten", [1.2, 1.6, 0.2], [0, 0.8, 2], b.mat("#303030")));
  b.sign("kj2-s", ["車内", "次は　終点　（この電車は　環状線です）"], [0.9, 0.45], [0, 2.3, 17.9], Math.PI, { bg: "#206060", fg: "#f0ffff" });
  b.lamp("kj2", [0, 2.1999999999999997, 5.3999999999999995], "#f0f0c0", 0.09, 6, true);
  b.lamp("kj2", [0, 2.1999999999999997, 12.6], "#f0f0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kj2-hito", [0.0, 0, 16.4], { ...fig, cloth: "#06060a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kj2-hito2", [0, 0, 17.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
