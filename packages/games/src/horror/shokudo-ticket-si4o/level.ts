import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 社員食堂（x=-5〜5, z=0〜14）。食券機 vending（register）、配膳口 hatch（register）、長テーブル tbl、
 * メニュー表 menu、出口 exit-door。人影 cook は配膳口の奥、diner は長テーブルの端。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a8a498");
  const wall = b.mat("#e0dcd0");
  const ceil = b.mat("#eeeae0");
  b.room("canteen", [0, 0, 7], 10, 14, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 10, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#5a6a7a"), { locked: true, interactive: false });
  b.register("vending", b.box("vending", [0.9, 1.7, 0.6], [-3, 0.85, 1.5], b.mat("#c82a2a")));
  b.sign("buttons", ["日替わり　売切", "カレー　　売切", "そば　　　売切", "？？？定食"], [0.8, 1.0], [-3, 1.5, 1.18], Math.PI, { bg: "#f4f0e0", fg: "#222" });
  b.register("hatch", b.box("hatch", [3, 0.2, 0.5], [0, 1.0, 13], b.mat("#8a8a88")));
  for (let i = 0; i < 3; i++) {
    b.box("tbl-" + i, [5, 0.75, 1.0], [0, 0.38, 4 + i * 3], b.mat("#d8d0b8"));
  }
  b.sign("menu", ["本日のメニュー", "営業時間　午後八時まで"], [1.6, 0.6], [-4.95, 1.8, 7], Math.PI / 2, { bg: "#f8f4e0", fg: "#222" });
  b.lamp("canteen", [-2, 2.8, 4], "#fff8e8", 0.5, 9, true);
  b.lamp("canteen", [2, 2.8, 10], "#fff8e8", 0.5, 9, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("cook", [0, 0, 13.7], { ...fig, cloth: "#f0f0f0", height: 1.1 }, false).rotation.y = Math.PI;
  b.figure("diner", [2, 0, 7.3], { ...fig, cloth: "#404858" }, false).rotation.y = Math.PI / 2;
  return {};
};
