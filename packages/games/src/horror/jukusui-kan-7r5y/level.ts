import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山頂気象観測所の観測室（x=-3〜3, z=0〜10）。百葉箱 shelter、記録簿 logbook、風速計 anemo、無線 radio2、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5058");
  const wall = b.mat("#707880");
  const ceil = b.mat("#586068");
  b.room("obs", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#203040"), { locked: true, interactive: false });
  b.register("shelter", b.box("shelter", [0.8, 0.9, 0.6], [-2.4, 0.9, 3], b.mat("#e0e0d8")));
  b.register("logbook", b.box("logbook", [0.6, 0.05, 0.4], [2.4, 0.95, 4], b.mat("#304860")));
  b.register("anemo", b.cylinder("anemo", 0.15, 1.8, [-2.6, 0.9, 7], b.mat("#909898")));
  b.register("radio2", b.box("radio2", [0.5, 0.3, 0.3], [2.6, 1.0, 8], b.mat("#384038")));
  b.sign("wind", ["風速", "０．０ m/s"], [0.8, 0.4], [0, 2.0, 9.9], Math.PI, { bg: "#081018", fg: "#80e0ff" });
  b.lamp("obs", [0, 2.5, 3.5], "#d8e8ff", 0.25, 7, true);
  b.lamp("obs", [0, 2.5, 7.5], "#c8d8f0", 0.2, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("observer", [-2.4, 0, 4.5], { ...fig, cloth: "#506070", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("fog", [0, 0, 9.4], { ...fig, cloth: "#c8d0d8", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
