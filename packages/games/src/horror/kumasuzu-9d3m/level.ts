import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 夕暮れ後の山道（x=-3〜3, z=0〜44）。両脇は藪（高い箱）。道標 sign1〜sign4 と古い山小屋 hut（z=44）。
 * 藪の中に人影 shade1〜shade3 が立つ。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const dirt = b.mat("#3a3022");
  const bush = b.mat("#0c180c");
  b.box("trail", [5, 0.1, 48], [0, -0.05, 22], dirt);
  b.box("bush-l", [3, 3.2, 48], [-4.4, 1.6, 22], bush);
  b.box("bush-r", [3, 3.2, 48], [4.4, 1.6, 22], bush);
  b.box("end-s", [6, 3, 0.3], [0, 1.5, -2], bush);
  b.box("end-n", [6, 3, 0.3], [0, 1.5, 48.5], bush);
  for (let i = 0; i < 12; i++) b.cylinder(`tree-${i}`, 7, 0.5, [(i % 2 ? 1 : -1) * 2.9, 3.5, 2 + i * 3.7], b.mat("#241a12"), { collide: false });
  [["きのこ平", 1], ["見晴らし", 2], ["滝まで 0.4km", 3], ["小屋 あと100m", 4]].forEach(([t, i], k) => {
    b.sign(`sign${i}`, [String(t)], [0.8, 0.3], [(k % 2 ? 1 : -1) * 2.2, 1.1, 5 + k * 10], 0, { bg: "#6a4a2a", fg: "#f0e0c0", glow: 0.3 });
  });
  b.box("hut", [4, 2.8, 3], [0, 1.4, 46.5], b.mat("#2a2018"));
  b.sign("hut-door", ["山小屋", "ご自由にどうぞ"], [1.2, 0.5], [0, 1.7, 44.9], 0, { bg: "#403020", fg: "#e0d0a0", glow: 0.3 });
  b.lamp("hut", [0, 1.8, 43.5], "#ff7030", 0.8, 8, true).light.setEnabled(false);
  const st = { skin: "#9ea29a", cloth: "#2a3a2a", hair: "#050505", eyes: "#000000", height: 1.0, longHair: true };
  for (const [n, x, z] of [["shade1", -3.0, 14], ["shade2", 3.1, 24], ["shade3", -2.6, 34]] as Array<[string, number, number]>) {
    const f = b.figure(n, [x, 0, z], st, false);
    f.rotation.y = x < 0 ? Math.PI / 2 : -Math.PI / 2;
  }
  const h = b.figure("hut-man", [0, 0, 43.0], { ...st, cloth: "#c88020", longHair: false, height: 1.1 }, false);
  h.rotation.y = Math.PI;
  return {};
};
