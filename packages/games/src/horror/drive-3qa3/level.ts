import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * ハンバーガー店のドライブスルーレーン（x=-2.5〜2.5, z=0〜28）。注文スピーカー order（z=6）、窓口 window（z=22）。
 * 窓口の小部屋の店員 clerk は最初は非表示。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const road = b.mat("#2a2a2c");
  const wall = b.mat("#8a3a2a");
  const white = b.mat("#d8d4c8");
  b.box("lane", [5, 0.1, 30], [0, -0.05, 14], road);
  b.box("shop", [10, 4, 24], [-7.5, 2, 16], wall);
  b.box("shop-front", [0.1, 4, 8], [-2.5, 2, 4], b.mat("#444"));
  b.box("curb", [0.3, 0.2, 30], [2.7, 0.1, 14], white, { collide: true });
  b.box("far-wall", [5, 3, 0.3], [0, 1.5, 30], b.mat("#222"));
  b.box("near-wall", [5, 3, 0.3], [0, 1.5, -1.5], b.mat("#222"));
  b.box("east-wall", [0.3, 3, 32], [2.9, 1.5, 14], b.mat("#222"));
  b.box("order-post", [0.4, 1.8, 0.4], [1.7, 0.9, 6], b.mat("#6a6a6e"));
  b.sign("order", ["ご注文を", "どうぞ"], [0.5, 0.4], [1.48, 1.5, 6], -Math.PI / 2 * -1, { bg: "#c02020", fg: "#fff", glow: 0.6 });
  b.sign("menu", ["セット ¥690", "チキン　¥320", "ポテト　¥280", "あなた　¥０"], [1.0, 1.2], [1.48, 1.3, 9.5], -Math.PI / 2 * -1, { bg: "#202020", fg: "#ffd060", glow: 0.7 });
  b.box("window-wall", [4, 3, 0.2], [-0.5, 1.5, 24], white);
  b.box("window-hole", [1.4, 1.0, 0.3], [-1.6, 1.4, 24], b.mat("#080808"), { collide: false });
  b.sign("window", ["お受け取り口"], [1.2, 0.3], [-1.6, 2.2, 23.85], 0, { bg: "#c02020", fg: "#fff", glow: 0.6 });
  b.sign("bag", ["袋を受け取る"], [0.6, 0.2], [-1.6, 1.0, 23.8], 0, { bg: "#d8c8a0", fg: "#222", glow: 0.4 });
  b.lamp("lane", [0, 3.0, 5], "#ffe0a0", 0.6, 9, true);
  b.lamp("lane", [0, 3.0, 14], "#ffe0a0", 0.4, 9, true);
  b.lamp("window", [-1.6, 2.4, 22], "#fff8e0", 0.9, 6, true).light.setEnabled(false);
  const c = b.figure("clerk", [-1.6, 0, 25.0], { skin: "#c0c4bc", cloth: "#c82020", hair: "#050505", eyes: "#000000", height: 1.0 }, false);
  c.rotation.y = Math.PI;
  const d = b.figure("driver", [0.3, 0, 12], { skin: "#c0c4bc", cloth: "#1a1a22", hair: "#050505", eyes: "#000000", height: 0.9 }, false);
  d.rotation.y = 0;
  return {};
};
