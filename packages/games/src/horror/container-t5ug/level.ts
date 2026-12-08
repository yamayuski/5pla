import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 港のコンテナヤード（x=-8〜8, z=0〜40）。コンテナの壁（箱）で作る折れ曲がる通路。
 * 番号看板 cn1〜cn5（interact）。クレーンの警告灯 group beacon。人影 w1〜w3 は通路の陰。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const ground = b.mat("#383c3c");
  const cols = [b.mat("#a82828"), b.mat("#2858a8"), b.mat("#488a48"), b.mat("#c88820"), b.mat("#6a6a70")];
  const col = (i: number) => cols[i % cols.length] ?? ground;
  b.box("yard", [18, 0.1, 44], [0, -0.05, 18], ground);
  const stack = (n: string, x: number, z: number, w: number, d: number, h: number, i: number) => b.box(n, [w, h, d], [x, h / 2, z], col(i));
  stack("c-w", -8.2, 18, 1.6, 44, 5.2, 0);
  stack("c-e", 8.2, 18, 1.6, 44, 5.2, 1);
  stack("c-n", 0, 40, 18, 1.6, 5.2, 2);
  stack("c-s", 0, -3, 18, 1.6, 5.2, 3);
  stack("a1", -4, 6, 8, 2.4, 5.2, 4);
  stack("a2", 4, 12, 8, 2.4, 5.2, 1);
  stack("a3", -4, 18, 8, 2.4, 5.2, 2);
  stack("a4", 4, 24, 8, 2.4, 5.2, 0);
  stack("a5", -4, 30, 8, 2.4, 5.2, 3);
  [[6, 1], [12, 2], [18, 3], [24, 4], [30, 5]].forEach(([z, n]) => {
    const side = (n ?? 1) % 2 ? 1 : -1;
    b.sign(`cn${n}`, ["MSKU", ["204815-3", "204815-4", "204815-5", "204815-6", "19XX0412-0"][(n ?? 1) - 1] ?? ""], [0.9, 0.4], [side * 0.6, 1.4, (z ?? 0) + (side > 0 ? -1.25 : 1.25)], side > 0 ? 0 : Math.PI, { bg: "#202020", fg: "#f0f0f0", glow: 0.45 });
  });
  b.lamp("beacon", [0, 4.5, 20], "#ff8020", 1.0, 16, true).light.setEnabled(false);
  for (let i = 0; i < 4; i++) b.lamp("yard", [0, 5.0, 4 + i * 10], "#f0f0d8", 0.5, 12, true);
  b.lamp("last", [0, 3.0, 37.5], "#ffffff", 0.9, 6, true).light.setEnabled(false);
  const st = { skin: "#9ca09c", cloth: "#d8d020", hair: "#050505", eyes: "#000000", height: 1.0 };
  [[0, 9.5], [0, 15.5], [0, 27.5]].forEach(([x, z], i) => {
    b.figure(`w${i + 1}`, [x ?? 0, 0, z ?? 0], { ...st, longHair: i === 1 }, false).rotation.y = Math.PI;
  });
  b.figure("boss", [0, 0, 38.5], { ...st, cloth: "#202838", height: 1.15 }, false).rotation.y = Math.PI;
  return {};
};
