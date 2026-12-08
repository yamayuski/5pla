import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 企業の面接待合室（x=-3〜3, z=0〜10）と面接室の扉 door-in（z=10）。待合の椅子 chair1〜5。
 * 呼び出しボード call0〜call3（切り替え）。人影 cand1〜cand3 は椅子に座る。面接官 panel は面接室の中。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6a70");
  const wall = b.mat("#d8d8d4");
  const ceil = b.mat("#e8e8e4");
  b.room("wait", [0, 0, 5], 6, 10, 2.7, { floor, wall, ceiling: ceil }, ["n"]);
  b.wallWithGap("inner", "x", [0, 0, 10], 6, 2.7, [0, 1.0, 2.1], wall);
  b.door("door-in", [-0.5, 0, 10], 1.0, 2.1, 0, b.mat("#4a4038"), { locked: true, interactive: false });
  b.sign("door-sign", ["面接室", "お呼びするまでお待ちください"], [1.0, 0.35], [0, 2.3, 9.95], Math.PI * 0, { bg: "#202028", fg: "#e0e0f0", glow: 0.4 });
  for (let i = 0; i < 5; i++) b.box(`chair${i + 1}`, [0.5, 0.45, 0.5], [-2 + i * 1, 0.23, 3.0], b.mat("#38404a"));
  const bd = (n: string, lines: string[], on: boolean) => { const s = b.sign(n, lines, [1.4, 0.8], [0, 1.7, 0.15], Math.PI, { bg: "#101418", fg: "#ffd060", glow: 0.9 }); s.setEnabled(on); };
  bd("call0", ["ただいまの番号", "０４１"], true);
  bd("call1", ["ただいまの番号", "０４２"], false);
  bd("call2", ["ただいまの番号", "０４３"], false);
  bd("call3", ["ただいまの番号", "０４４　あなた"], false);
  b.sign("ticket", ["あなたの受験番号", "０４４"], [0.6, 0.4], [-2.9, 1.3, 5], Math.PI / 2 * -1 + Math.PI, { bg: "#f4f4ec", fg: "#222", glow: 0.35 });
  b.sign("knock", ["入室する"], [0.5, 0.2], [0, 1.1, 9.9], 0, { bg: "#204030", fg: "#c0ffd0", glow: 0.5 });
  b.lamp("wait", [0, 2.5, 3], "#f4f8ff", 0.55, 9, true);
  b.lamp("wait", [0, 2.5, 8], "#f4f8ff", 0.5, 9, true);
  b.lamp("inner", [0, 2.5, 11.5], "#fff0d0", 0.9, 5, true).light.setEnabled(false);
  const st = { skin: "#a8aaa8", cloth: "#202430", hair: "#050505", eyes: "#000000", height: 1.0 };
  [[-1.0, 3.0], [0, 3.0], [1.0, 3.0]].forEach(([x, z], i) => {
    b.figure(`cand${i + 1}`, [x ?? 0, 0.23, z ?? 0], { ...st, longHair: i === 1 }, false).rotation.y = Math.PI;
  });
  b.figure("panel", [0, 0, 11.8], { ...st, cloth: "#38303a", height: 1.15, longHair: true }, false).rotation.y = Math.PI;
  return {};
};
