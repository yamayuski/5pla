import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 大学の試験会場（階段教室ふうの平らな大教室, x=-6〜6, z=0〜20）。机が整然と並ぶ。
 * 黒板の残り時間 tm0〜tm3（切り替え）。試験監督 proctor は教壇。空席の受験生 s1〜s4。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a6e5a");
  const wall = b.mat("#c8c4b4");
  const ceil = b.mat("#d8d4c4");
  const desk = b.mat("#8a7048");
  b.room("hall", [0, 0, 10], 12, 20, 3.6, { floor, wall, ceiling: ceil }, []);
  for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) {
    b.box(`desk-${r}-${c}`, [1.0, 0.75, 0.55], [-4 + c * 2, 0.38, 3 + r * 2.4], desk, { collide: c !== 2 || r !== 0 });
  }
  b.box("dais", [4, 0.2, 2], [0, 0.1, 18.2], b.mat("#6a5a3a"));
  const tm = (n: string, lines: string[], on: boolean) => { const s = b.sign(n, lines, [3.4, 1.2], [0, 2.1, 19.9], Math.PI * 0, { bg: "#18382a", fg: "#f0f0e0", glow: 0.35 }); s.setEnabled(on); };
  tm("tm0", ["試験時間　残り 40 分", "私語・退室　禁止"], true);
  tm("tm1", ["試験時間　残り 12 分", "筆記用具を置いてはいけません"], false);
  tm("tm2", ["試験時間　残り 3 分", "全員　こちらを見てください"], false);
  tm("tm3", ["試験時間　残り ―― 分", "終了です。　ペンを置いて"], false);
  b.sign("seat", ["受験番号 0000", "あなたの席"], [0.5, 0.25], [0, 0.9, 3.0], 0, { bg: "#f4f0e0", fg: "#222", glow: 0.35 });
  b.sign("paper", ["答案を見る"], [0.4, 0.15], [0, 0.82, 3.35], 0, { bg: "#d8d4c0", fg: "#222", glow: 0.35 });
  b.lamp("hall", [-3, 3.4, 5], "#fff8e0", 0.55, 10, true);
  b.lamp("hall", [3, 3.4, 5], "#fff8e0", 0.55, 10, true);
  b.lamp("hall", [0, 3.4, 14], "#fff8e0", 0.5, 10, true);
  const st = { skin: "#a8aaa4", cloth: "#202430", hair: "#050505", eyes: "#000000", height: 1.0 };
  [[-2, 5.4], [2, 7.8], [-4, 10.2], [4, 12.6]].forEach(([x, z], i) => {
    b.figure(`s${i + 1}`, [x ?? 0, 0, z ?? 0], { ...st, longHair: i % 2 === 0 }, false).rotation.y = 0;
  });
  b.figure("proctor", [0, 0.2, 18.4], { ...st, cloth: "#48404a", height: 1.15, longHair: true }, true).rotation.y = Math.PI;
  return {};
};
