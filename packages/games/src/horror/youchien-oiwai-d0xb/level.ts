import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 幼稚園の遊戯室（x=-3〜3, z=0〜11）。ピアノ piano4、卒園アルバム album5、お遊戯の面 menko、小さなロッカー lockerko、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b8a890");
  const wall = b.mat("#d8c8b0");
  const ceil = b.mat("#a09078");
  b.room("yo", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#483c30"), { locked: true, interactive: false });
  b.register("piano4", b.box("piano4", [1.4, 1.2, 0.6], [-2.2, 0.6, 5], b.mat("#201810")));
  b.register("album5", b.box("album5", [0.4, 0.06, 0.3], [0.5, 0.6, 3.5], b.mat("#c04040")));
  b.register("menko", b.box("menko", [0.4, 0.4, 0.05], [2.9, 1.3, 7], b.mat("#e8d8b8")));
  b.register("lockerko", b.box("lockerko", [1.6, 0.8, 0.4], [1.6, 0.4, 10.6], b.mat("#e0b040")));
  b.sign("yo-s", ["そつえん　おめでとう", "ひまわりぐみ"], [0.9, 0.5], [0, 2.1, 10.9], Math.PI, { bg: "#f8e8a0", fg: "#c05020" });
  b.lamp("yo", [0, 2.6, 4], "#f0e0c0", 0.1, 6, true);
  b.lamp("yo", [0, 2.6, 8], "#e8d8b8", 0.08, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("enji", [2.3, 0, 9.0], { ...fig, cloth: "#d8c8b8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("enji2", [0, 0, 10.2], { ...fig, cloth: "#d0c0b0", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
