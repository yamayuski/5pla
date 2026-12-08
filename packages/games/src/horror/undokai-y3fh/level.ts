import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 小学校の校庭（x=-8〜8, z=0〜56）。五十メートル走のコース（5レーン）を中心に、テントや万国旗。
 * ゴールテープ tape（z=50）。号砲の看板 gun（interact）。走者の人影 r1〜r4 は隣のレーン。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const ground = b.mat("#6a5c46");
  const line = b.mat("#e8e8e0");
  b.box("ground", [18, 0.1, 60], [0, -0.05, 28], ground);
  for (let i = -3; i <= 3; i++) b.box(`lane-${i}`, [0.06, 0.02, 50], [i * 1.2, 0.01, 27], line, { collide: false });
  b.box("start-line", [8, 0.02, 0.15], [0, 0.01, 2], line, { collide: false });
  b.box("goal-line", [8, 0.02, 0.15], [0, 0.01, 52], line, { collide: false });
  for (const sx of [-1, 1]) {
    b.box(`wall-${sx}`, [0.3, 3, 60], [sx * 9, 1.5, 28], b.mat("#222428"));
    b.box(`tent-${sx}`, [3, 2.4, 6], [sx * 7, 1.2, 20], b.mat("#d8d8d0"));
  }
  b.box("wall-n", [18, 3, 0.3], [0, 1.5, 58], b.mat("#222428"));
  b.box("wall-s", [18, 3, 0.3], [0, 1.5, -2], b.mat("#222428"));
  b.box("tape", [4.4, 0.06, 0.06], [0, 1.0, 52], b.mat("#d82828"), { collide: false });
  b.sign("gun", ["号砲を鳴らす"], [0.6, 0.2], [-1.0, 1.3, 1.5], Math.PI, { bg: "#d8d8c8", fg: "#222", glow: 0.45 });
  b.sign("board", ["運動会　明日", "徒競走　50m"], [1.4, 0.5], [3.6, 1.6, 4], 0, { bg: "#f4f0e0", fg: "#223", glow: 0.35 });
  b.sign("finish", ["ゴール"], [0.8, 0.3], [0, 2.4, 51.8], Math.PI, { bg: "#d82828", fg: "#fff", glow: 0.4 });
  for (let i = 0; i < 4; i++) b.lamp("ground", [-4 + (i % 2) * 8, 5, 6 + i * 14], "#fff4d8", 0.5, 14, true);
  b.lamp("goal", [0, 3, 53], "#ff4030", 0.9, 8, true).light.setEnabled(false);
  const st = { skin: "#a8a8a2", cloth: "#e0e0e0", hair: "#050505", eyes: "#000000", height: 0.75 };
  [[-2.4, 14], [2.4, 26], [-1.2, 36], [1.2, 44]].forEach(([x, z], i) => {
    b.figure(`r${i + 1}`, [x ?? 0, 0, z ?? 0], st, false).rotation.y = Math.PI;
  });
  b.figure("tapeman", [0, 0, 53.2], { ...st, cloth: "#d82828", height: 1.1, longHair: true }, false).rotation.y = Math.PI;
  return {};
};
