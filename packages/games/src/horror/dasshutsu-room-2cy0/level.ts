import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 脱出ゲーム部屋（x=-5〜5, z=0〜12）。謎のパネル panel-a/b/c（register）、掲示板 hint（sign）、
 * 時計 timer（sign）、出口 exit-door。人影 player1 は壁際、host は奥のモニター前。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a3a44");
  const wall = b.mat("#5a4a6a");
  const ceil = b.mat("#1a1a22");
  b.room("escape", [0, 0, 6], 10, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 10, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#8a2a2a"), { locked: true, interactive: false });
  const names = ["a", "b", "c"];
  for (let i = 0; i < 3; i++) {
    b.register("panel-" + names[i], b.box("panel-" + names[i], [0.8, 0.8, 0.1], [-3 + i * 3, 1.5, 11.9], b.mat("#2a4a6a")));
    b.sign("panel-label-" + i, ["謎 " + (i + 1)], [0.6, 0.3], [-3 + i * 3, 2.1, 11.84], Math.PI, { bg: "#101018", fg: "#58e0a8", glow: 0.7 });
  }
  b.sign("hint", ["脱出条件", "参加者 全員で 脱出"], [1.4, 0.5], [-4.95, 1.8, 6], Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.sign("timer", ["残り時間", "∞"], [0.8, 0.4], [0, 2.6, 11.84], Math.PI, { bg: "#101010", fg: "#ff5030", glow: 0.9 });
  b.box("table", [1.6, 0.75, 0.8], [0, 0.38, 6], b.mat("#6a5a4a"));
  b.lamp("escape", [0, 2.9, 4], "#a080ff", 0.4, 9, true);
  b.lamp("escape", [0, 2.9, 9], "#ff8080", 0.3, 9, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("player1", [-4.2, 0, 8], { ...fig, cloth: "#4a6aa0" }, false).rotation.y = Math.PI / 2;
  b.figure("host", [0, 0, 11.2], { ...fig, cloth: "#101010", height: 1.1 }, false).rotation.y = Math.PI;
  return {};
};
