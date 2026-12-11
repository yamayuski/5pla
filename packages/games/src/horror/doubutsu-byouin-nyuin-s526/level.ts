import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 動物病院の入院室（x=-3〜3, z=0〜11）。ケージの列 cage、カルテ karute2、点滴台 tenteki、診察台 shinsatsu、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#d8e0d8");
  const wall = b.mat("#f0f4ee");
  const ceil = b.mat("#a8b4a8");
  b.room("db", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#2c342c"), { locked: true, interactive: false });
  b.register("cage", b.box("cage", [1.2, 1.6, 0.8], [-2.3, 0.8, 3.5], b.mat("#b0b8b8")));
  b.register("karute2", b.box("karute2", [0.4, 0.05, 0.3], [2.4, 0.95, 4], b.mat("#f0f0e0")));
  b.register("tenteki", b.box("tenteki", [0.2, 1.8, 0.2], [2.4, 0.9, 7], b.mat("#c0c8c8")));
  b.register("shinsatsu", b.box("shinsatsu", [1.2, 0.8, 0.6], [-2.0, 0.4, 8.5], b.mat("#90a090")));
  b.sign("db-s", ["入院室", "面会時間は終了しました"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#408060", fg: "#ffffff" });
  b.lamp("db", [0, 2.5999999999999996, 3.3], "#f0fff0", 0.09, 6, true);
  b.lamp("db", [0, 2.5999999999999996, 7.699999999999999], "#f0fff0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("jui", [1.2, 0, 9.2], { ...fig, cloth: "#e8f0e8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("jui2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
