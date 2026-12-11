import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 動物病院の入院室（x=-2.5〜2.5, z=0〜10）。ケージ列 cage3、点滴スタンド tenteki、カルテ karute4、診察台 shinsatsu、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8d0c8");
  const wall = b.mat("#e0e8e0");
  const ceil = b.mat("#b8c0b8");
  b.room("ph", [0, 0, 5.0], 5, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#506058"), { locked: true, interactive: false });
  b.register("cage3", b.box("cage3", [0.1, 1.2, 3.0], [-2.4, 0.9, 5], b.mat("#a0a8a8")));
  b.register("tenteki", b.cylinder("tenteki", 0.04, 1.8, [1.5, 0.9, 4], b.mat("#c0c0c0")));
  b.register("karute4", b.box("karute4", [0.5, 0.04, 0.4], [0.5, 0.9, 3], b.mat("#f0e8d0")));
  b.register("shinsatsu", b.box("shinsatsu", [1.0, 0.9, 0.6], [1.5, 0.45, 8], b.mat("#b0b8b8")));
  b.sign("ph-s", ["入院室", "夜間　面会不可"], [0.8, 0.4], [0, 2.2, 9.9], Math.PI, { bg: "#e0f0e8", fg: "#206040" });
  b.lamp("ph", [0, 2.4, 3], "#f0f4ec", 0.1, 5, true);
  b.lamp("ph", [0, 2.4, 7], "#e8f0e8", 0.08, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kainushi", [1.9, 0, 6.4], { ...fig, cloth: "#e0d8d0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("pet-kage", [0, 0, 9.2], { ...fig, cloth: "#0c0808", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
