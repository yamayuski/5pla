import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 公園の東屋（x=-2.5〜2.5, z=0〜10）。ベンチ bench, 屋根の雨だれ amadare, 時計柱 tokei, 傘立て kasa, 外への出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#566068");
  const wall = b.mat("#404a52");
  const ceil = b.mat("#161c22");
  b.room("am", [0, 0, 5.0], 5, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010102"), { locked: true, interactive: false });
  b.register("bench", b.box("bench", [2.0, 0.5, 0.5], [0, 0.25, 3], b.mat("#6a5a40")));
  b.register("amadare", b.box("amadare", [0.2, 0.2, 0.2], [-2.2, 2.2, 6], b.mat("#808888")));
  b.register("tokei", b.box("tokei", [0.4, 2.6, 0.4], [2.2, 1.3, 6.5], b.mat("#505858")));
  b.register("kasa", b.box("kasa", [0.5, 0.9, 0.5], [-1.8, 0.45, 8.5], b.mat("#304868")));
  b.sign("am-s", ["東屋", "雨が　止むまで　出ないでください"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#161c22", fg: "#b0c8e0" });
  b.lamp("am", [0, 2.5999999999999996, 3.0], "#b0c8e0", 0.09, 6, true);
  b.lamp("am", [0, 2.5999999999999996, 7.0], "#b0c8e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("am-hito", [0.0, 0, 8.4], { ...fig, cloth: "#030406", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("am-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
