import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 寝台個室（x=-1.6〜1.6, z=0〜6）と通路（z=6〜14）。曇りガラスの窓 pane に影 shadow。
 * 通路の突き当たりに車掌 conductor。車内放送の看板 pa。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  b.room("cabin", [0, 0, 3], 3.2, 6, 2.2, { floor: b.mat("#4a3a3a"), wall: b.mat("#8a7a6a"), ceiling: b.mat("#a89a8a") }, ["n"]);
  b.room("aisle", [0, 0, 10.5], 3.2, 9, 2.2, { floor: b.mat("#3a3030"), wall: b.mat("#6a5e52"), ceiling: b.mat("#8a7e72") }, ["s"]);
  b.box("bunk", [1.0, 0.5, 2.0], [-1.0, 0.5, 2.0], b.mat("#d8d0c0"));
  b.box("door-frame-l", [1.2, 2.2, 0.15], [-1.0, 1.1, 6], b.mat("#6a5e52"));
  b.box("door-frame-r", [1.2, 2.2, 0.15], [1.0, 1.1, 6], b.mat("#6a5e52"));
  b.box("door-top", [3.2, 0.2, 0.15], [0, 2.1, 6], b.mat("#6a5e52"), { collide: false });
  b.sign("pane", ["曇りガラス"], [0.8, 0.8], [1.55, 1.3, 9.0], -Math.PI / 2, { bg: "#6a7a80", fg: "#9ab0b8", glow: 0.25 });
  b.sign("pa", ["次は　停車", "あなたの駅"], [0.8, 0.25], [0, 2.0, 13.9], Math.PI, { bg: "#101010", fg: "#ff9030", glow: 0.9 });
  b.sign("ticket", ["寝台券　B-3", "乗車区間　終点まで"], [0.7, 0.3], [0, 1.4, 0.15], Math.PI, { bg: "#e8e0c8", fg: "#221", glow: 0.3 });
  b.lamp("cabin", [0, 2.0, 3], "#ffd090", 0.5, 6, true);
  b.lamp("aisle", [0, 2.0, 10], "#c0d0a0", 0.4, 7, true);
  b.lamp("end", [0, 2.0, 13], "#ff3010", 0.9, 5, true).light.setEnabled(false);
  const st = { skin: "#9ea29a", cloth: "#2a2a30", hair: "#050505", eyes: "#000000", height: 1.0, longHair: true };
  b.figure("shadow", [1.3, 0, 9.0], st, false).rotation.y = -Math.PI / 2;
  b.figure("conductor", [0, 0, 13.0], { ...st, cloth: "#1a2a4a", height: 1.05, longHair: false }, false).rotation.y = Math.PI;
  return {};
};
