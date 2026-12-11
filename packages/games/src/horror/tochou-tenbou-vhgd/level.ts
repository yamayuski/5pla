import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 高層庁舎の展望室（x=-3〜3, z=0〜10）。双眼鏡 sougankyou、窓 mado8、案内パネル panel2、お土産コーナー omiyage、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#30384a");
  const wall = b.mat("#48506a");
  const ceil = b.mat("#1c2234");
  b.room("tt", [0, 0, 5.0], 6, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080a12"), { locked: true, interactive: false });
  b.register("sougankyou", b.box("sougankyou", [0.3, 0.4, 0.3], [-2.4, 1.2, 3], b.mat("#404040")));
  b.register("mado8", b.box("mado8", [3.0, 1.6, 0.1], [0, 1.6, 9.8], b.mat("#101828")));
  b.register("panel2", b.box("panel2", [0.8, 0.6, 0.05], [2.9, 1.6, 5], b.mat("#e0e0d0")));
  b.register("omiyage", b.box("omiyage", [1.0, 1.0, 0.5], [2.3, 0.5, 7.5], b.mat("#a07040")));
  b.sign("tt-s", ["展望室", "閉館　午後十時"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#4060a0", fg: "#ffffff" });
  b.lamp("tt", [0, 2.5999999999999996, 3.0], "#a0b0e0", 0.09, 6, true);
  b.lamp("tt", [0, 2.5999999999999996, 7.0], "#a0b0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("keibi", [-1.2, 0, 8.2], { ...fig, cloth: "#202838", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("keibi2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
