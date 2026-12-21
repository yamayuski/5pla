import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 定時制高校の教室（x=-3〜3, z=0〜11）。教卓 kyotaku, 出席簿 shusseki, 黒板 kokuban, 座席 seki, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8878");
  const wall = b.mat("#a8a490");
  const ceil = b.mat("#5a584a");
  b.room("tj", [0, 0, 5.5], 6, 11, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#14130e"), { locked: true, interactive: false });
  b.register("kyotaku", b.box("kyotaku", [1.2, 0.9, 0.6], [0, 0.45, 2.5], b.mat("#8a6a40")));
  b.register("shusseki", b.box("shusseki", [0.4, 0.05, 0.3], [0.4, 0.95, 2.5], b.mat("#f0e8d0")));
  b.register("kokuban", b.box("kokuban", [2.4, 1.2, 0.1], [0, 1.6, 0.3], b.mat("#2a4a3a")));
  b.register("seki", b.box("seki", [0.6, 0.7, 0.6], [-1.8, 0.35, 7], b.mat("#b09870")));
  b.sign("tj-s", ["教室", "二年B組　夜間部"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#4a6a4a", fg: "#ffffff" });
  b.lamp("tj", [0, 2.8, 3.3], "#fff4d0", 0.09, 6, true);
  b.lamp("tj", [0, 2.8, 7.699999999999999], "#fff4d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("seito", [1.6, 0, 8.4], { ...fig, cloth: "#383a40", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("seito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
