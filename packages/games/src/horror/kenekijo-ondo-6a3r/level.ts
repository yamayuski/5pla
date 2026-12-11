import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 空港の検疫所（x=-3〜3, z=0〜11）。サーモ画面 thermo、検温ゲート gate3、問診票 monshin、隔離室の扉 kakuri、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8d0d8");
  const wall = b.mat("#e8eef0");
  const ceil = b.mat("#a0a8b0");
  b.room("kq", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#2c3438"), { locked: true, interactive: false });
  b.register("thermo", b.box("thermo", [0.9, 0.6, 0.1], [-2.7, 1.4, 3], b.mat("#202830")));
  b.register("gate3", b.box("gate3", [1.6, 2.2, 0.2], [0, 1.1, 5], b.mat("#8898a8")));
  b.register("monshin", b.box("monshin", [0.4, 0.05, 0.3], [2.4, 0.95, 4], b.mat("#f0f0e0")));
  b.register("kakuri", b.box("kakuri", [0.1, 2.0, 1.0], [2.9, 1.0, 8], b.mat("#d8d8d0")));
  b.sign("kq-s", ["検疫", "体調不良の方は申し出てください"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#2070a0", fg: "#ffffff" });
  b.lamp("kq", [0, 2.5999999999999996, 3.3], "#e0f0ff", 0.09, 6, true);
  b.lamp("kq", [0, 2.5999999999999996, 7.699999999999999], "#e0f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kyaku3", [-1.6, 0, 9.0], { ...fig, cloth: "#a0a0a8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kyaku4", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
