import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 樹海の遊歩道（x=-4〜4, z=0〜52）。木々の間にテープ tape1〜tape5（interact）。
 * 終点の道標 post に人影 hanger が立つ。木の幹は cylinder。人影 f1〜f3 は木陰。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const moss = b.mat("#18241a");
  const trunk = b.mat("#2a2018");
  b.box("trail", [6, 0.1, 56], [0, -0.05, 26], moss);
  b.box("bush-l", [3, 4, 56], [-5, 2, 26], b.mat("#0a1409"));
  b.box("bush-r", [3, 4, 56], [5, 2, 26], b.mat("#0a1409"));
  b.box("end-n", [8, 4, 0.4], [0, 2, 55], b.mat("#0a1409"));
  b.box("end-s", [8, 4, 0.4], [0, 2, -2], b.mat("#0a1409"));
  for (let i = 0; i < 20; i++) b.cylinder(`tree-${i}`, 8, 0.7, [(i % 2 ? 1 : -1) * (2.1 + (i % 3) * 0.3), 4, 1 + i * 2.7], trunk, { collide: true });
  [
    ["tape1", "#e8e020", 6], ["tape2", "#e03030", 16], ["tape3", "#2060e0", 27], ["tape4", "#ffffff", 38], ["tape5", "#101010", 48],
  ].forEach(([n, col, z], i) => {
    b.sign(String(n), ["テープ"], [0.5, 0.22], [(i % 2 ? 1 : -1) * 1.6, 1.4, Number(z)], 0, { bg: String(col), fg: String(col), glow: 0.9 });
    b.lamp("path", [(i % 2 ? 1 : -1) * 1.0, 2.0, Number(z)], String(col), 0.2, 4, true);
  });
  b.sign("post", ["遊歩道", "出口 ←"], [0.7, 0.4], [0, 1.5, 54.6], Math.PI, { bg: "#6a4a2a", fg: "#f0e0c0", glow: 0.3 });
  b.lamp("end", [0, 2.5, 52], "#ffffff", 0.7, 6, true).light.setEnabled(false);
  const st = { skin: "#9aa098", cloth: "#2a3a2a", hair: "#050505", eyes: "#000000", height: 1.0, longHair: true };
  [[-2.4, 14], [2.6, 25], [-2.2, 36]].forEach(([x, z], i) => {
    b.figure(`f${i + 1}`, [x ?? 0, 0, z ?? 0], st, false).rotation.y = (x ?? 0) < 0 ? Math.PI / 2 : -Math.PI / 2;
  });
  b.figure("hanger", [0, 0, 51], { ...st, cloth: "#c8c0b0", height: 1.15 }, false).rotation.y = Math.PI;
  return {};
};
