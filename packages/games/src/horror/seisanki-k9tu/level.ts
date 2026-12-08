import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 住宅街のコインパーキング（x=-6〜6, z=0〜20）。車止め付きの駐車枠が五つ（1〜5）。
 * 精算機 pay（interact）と料金表示 fee0〜fee3。人影 d1〜d3 は車内、dead は精算機の脇。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const asphalt = b.mat("#303236");
  const line = b.mat("#e0e0d8");
  b.box("lot", [14, 0.1, 24], [0, -0.05, 10], asphalt);
  for (const sx of [-1, 1]) b.box(`wall-${sx}`, [0.3, 2.6, 24], [sx * 7, 1.3, 10], b.mat("#1e2024"));
  b.box("wall-n", [14, 2.6, 0.3], [0, 1.3, 22], b.mat("#1e2024"));
  b.box("wall-s", [14, 2.6, 0.3], [0, 1.3, -2], b.mat("#1e2024"));
  for (let i = 0; i < 5; i++) {
    const x = -5 + i * 2.5;
    b.box(`slot-${i}`, [0.08, 0.02, 4.5], [x - 1.25, 0.01, 17], line, { collide: false });
    b.box(`stop-${i}`, [1.6, 0.14, 0.2], [x, 0.07, 19.2], b.mat("#c8c820"), { collide: false });
    b.sign(`no${i + 1}`, [`${i + 1}`], [0.3, 0.3], [x, 0.7, 19.4], Math.PI * 0, { bg: "#f0f0e0", fg: "#222", glow: 0.45 });
  }
  [1, 3].forEach((i) => {
    const x = -5 + i * 2.5;
    b.box(`car-${i}`, [1.7, 1.1, 3.8], [x, 0.65, 16.6], b.mat("#2a3a52", { specular: 0.6 }));
    b.box(`cabin-${i}`, [1.5, 0.5, 1.8], [x, 1.45, 16.4], b.mat("#2a3a52", { specular: 0.6 }), { collide: false });
  });
  b.box("pay-body", [0.8, 1.6, 0.5], [3.8, 0.8, 3], b.mat("#68707a"));
  const fee = (n: string, lines: string[], col: string, on: boolean) => { const s = b.sign(n, lines, [0.62, 0.4], [3.8, 1.3, 2.74], 0, { bg: "#080c0c", fg: col, glow: 0.9 }); s.setEnabled(on); };
  fee("fee0", ["駐車料金", "０円"], "#80ff90", true);
  fee("fee1", ["駐車日数 ３日", "２,４００円"], "#ffd060", false);
  fee("fee2", ["駐車日数 ４０日", "３２,０００円"], "#ff9040", false);
  fee("fee3", ["駐車日数 ―――", "お支払いは、あなた"], "#ff3030", false);
  b.sign("pay", ["精算する"], [0.4, 0.15], [3.8, 0.95, 2.74], Math.PI * 0, { bg: "#204030", fg: "#c0ffd0", glow: 0.5 });
  b.sign("notice", ["コインパーキング", "24時間　最大料金なし"], [1.3, 0.5], [-3, 1.4, 0.4], Math.PI, { bg: "#d8e0d0", fg: "#223", glow: 0.25 });
  b.lamp("lot", [0, 3.5, 4], "#d8f0e0", 0.5, 12, true);
  b.lamp("lot", [0, 3.5, 14], "#d8f0e0", 0.45, 12, true);
  const st = { skin: "#a6a8a2", cloth: "#202228", hair: "#050505", eyes: "#000000", height: 0.8, longHair: true };
  b.figure("d1", [-2.5, 0.2, 16.4], st, false).rotation.y = Math.PI;
  b.figure("d2", [2.5, 0.2, 16.4], { ...st, longHair: false }, false).rotation.y = Math.PI;
  b.figure("d3", [0, 0, 9.0], { ...st, height: 1.0 }, false).rotation.y = 0;
  b.figure("dead", [4.8, 0, 3.8], { ...st, cloth: "#d8d8d0", height: 1.1 }, false).rotation.y = Math.PI / 2 * -1 - Math.PI / 2;
  return {};
};
