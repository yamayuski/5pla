import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 朝霧の通学路（x=-3〜3, z=0〜46）。両側に塀と電柱。列の児童 k1〜k6 は前方に並ぶ。
 * 曲がり角の看板 corner1〜corner3（interact：曲がる）。校門 gate は最奥。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const road = b.mat("#5a5a58");
  const wall = b.mat("#8a8a80");
  b.box("road", [6, 0.1, 50], [0, -0.05, 22], road);
  for (const sx of [-1, 1]) {
    b.box(`fence-${sx}`, [0.4, 1.8, 50], [sx * 3, 0.9, 22], wall);
    b.box(`houses-${sx}`, [4, 5, 50], [sx * 5.4, 2.5, 22], b.mat("#b0aca0"));
  }
  b.box("end", [6, 3, 0.4], [0, 1.5, 47], wall);
  b.box("start", [6, 3, 0.4], [0, 1.5, -2], wall);
  b.box("gate-l", [0.5, 2.4, 0.5], [-1.5, 1.2, 46], b.mat("#6a6a68"));
  b.box("gate-r", [0.5, 2.4, 0.5], [1.5, 1.2, 46], b.mat("#6a6a68"));
  b.sign("gate", ["小学校"], [1.4, 0.3], [0, 2.6, 46], Math.PI, { bg: "#d8d4c8", fg: "#223", glow: 0.35 });
  [10, 22, 34].forEach((z, i) => {
    b.sign(`corner${i + 1}`, ["曲がり角", "ここを　まっすぐ"], [0.7, 0.3], [(i % 2 ? 1 : -1) * 2.9, 1.3, z], i % 2 ? -Math.PI / 2 : Math.PI / 2, { bg: "#f0d020", fg: "#222", glow: 0.35 });
    b.cylinder(`pole${i}`, 5, 0.3, [(i % 2 ? -1 : 1) * 2.8, 2.5, z + 4], b.mat("#5a5a58"), { collide: false });
  });
  b.sign("count", ["今日の班", "7人"], [0.7, 0.4], [2.9, 1.4, 2], -Math.PI / 2, { bg: "#f4f0d8", fg: "#223", glow: 0.35 });
  b.lamp("mist", [0, 3.0, 8], "#d8e0e8", 0.5, 10, true);
  b.lamp("mist", [0, 3.0, 26], "#d8e0e8", 0.5, 10, true);
  b.lamp("gate", [0, 2.6, 45], "#fff0c0", 0.9, 7, true).light.setEnabled(false);
  const st = { skin: "#b0b0aa", cloth: "#e8d040", hair: "#050505", eyes: "#000000", height: 0.65 };
  [[-0.8, 9], [0.4, 10.4], [-0.4, 12], [0.8, 14], [-0.2, 16], [0.6, 18]].forEach(([x, z], i) => {
    b.figure(`k${i + 1}`, [x ?? 0, 0, z ?? 0], { ...st, longHair: i % 2 === 0 }, false).rotation.y = 0;
  });
  b.figure("teacher", [0, 0, 44.0], { ...st, cloth: "#202838", height: 1.15 }, false).rotation.y = Math.PI;
  return {};
};
