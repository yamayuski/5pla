import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 結婚式場の控室（x=-3〜3, z=0〜10）。ドレス dress、鏡台 mirror、予約表 plan、祝電 telegram、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a5a60");
  const wall = b.mat("#e8d8d0");
  const ceil = b.mat("#f0e8e0");
  b.room("wed", [0, 0, 5.0], 6, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#604048"), { locked: true, interactive: false });
  b.register("dress", b.box("dress", [0.7, 1.7, 0.5], [-2.5, 0.9, 4], b.mat("#f4f0f0")));
  b.register("mirror", b.box("mirror", [1.2, 1.4, 0.05], [0, 1.4, 9.9], b.mat("#a0b0b8")));
  b.register("plan", b.box("plan", [0.7, 0.5, 0.05], [2.95, 1.5, 5], b.mat("#d0c0a8")));
  b.register("telegram", b.box("telegram", [0.5, 0.05, 0.4], [2.4, 0.8, 8], b.mat("#c8a0a8")));
  b.sign("wed-s", ["本日の挙式", "新郎　新婦　　様"], [0.8, 0.4], [-2.95, 2.0, 7], Math.PI / 2, { bg: "#201018", fg: "#ffd0e0" });
  b.lamp("wed", [0, 2.6, 3.5], "#fff0e8", 0.25, 7, true);
  b.lamp("wed", [0, 2.6, 7.5], "#ffe8e0", 0.2, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("bride", [-2.5, 0, 6], { ...fig, cloth: "#f0e8e8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("groom", [0, 0, 9.4], { ...fig, cloth: "#181820", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
