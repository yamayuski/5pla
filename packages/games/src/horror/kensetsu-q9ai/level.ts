import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 建設中ビルの10階（x=-6〜6, z=0〜40）。壁のない鉄骨フロア、コンクリ床。資材の山、足場、仮設のエレベーター。
 * 点検札 tag1〜tag4（interact）。人影 w1〜w4（資材の陰）、foreman（フロアの端）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const slab = b.mat("#6a6a68");
  const steel = b.mat("#6a3a2a");
  b.box("slab", [12, 0.4, 42], [0, -0.2, 20], slab);
  for (const sx of [-1, 1]) {
    b.box(`rail-${sx}`, [0.1, 1.1, 42], [sx * 6, 0.55, 20], b.mat("#e8a020"));
    for (let i = 0; i < 8; i++) {
      b.box(`col-${sx}-${i}`, [0.5, 3.4, 0.5], [sx * 5.6, 1.7, 3 + i * 5], steel);
    }
  }
  b.box("rail-n", [12, 1.1, 0.1], [0, 0.55, 41], b.mat("#e8a020"));
  b.box("rail-s", [12, 1.1, 0.1], [0, 0.55, -1], b.mat("#e8a020"));
  b.box("roof", [12, 0.3, 42], [0, 3.6, 20], b.mat("#4a4a48"), { collide: false });
  for (let i = 0; i < 6; i++) b.box(`mat-${i}`, [1.6, 0.9, 1.2], [(i % 2 ? 2.4 : -2.4), 0.45, 6 + i * 6], b.mat(["#a88a50", "#5a6a7a", "#7a6a5a"][i % 3] ?? "#555"));
  b.box("lift", [2.0, 2.4, 2.0], [-4.4, 1.2, 37], b.mat("#d8b030"));
  [6, 14, 22, 30].forEach((z, i) => {
    b.sign(`tag${i + 1}`, ["点検札", `${i + 1} / 4`], [0.5, 0.3], [(i % 2 ? 1 : -1) * 1.6, 1.0, z], Math.PI, { bg: "#f8f0c0", fg: "#222", glow: 0.55 });
  });
  b.sign("sky", ["10F"], [0.5, 0.3], [0, 2.4, 0.2], Math.PI, { bg: "#101010", fg: "#ffb040", glow: 0.8 });
  b.box("city", [200, 1, 1], [0, -30, 90], b.mat("#ffd890", { emissive: "#806830" }), { collide: false }).isPickable = false;
  for (let i = 0; i < 3; i++) b.lamp("work", [0, 3.0, 6 + i * 14], "#fff0c8", 0.55, 12, true);
  b.lamp("end", [0, 3.0, 38], "#ff4020", 0.9, 8, true).light.setEnabled(false);
  const st = { skin: "#9ea29e", cloth: "#d8d020", hair: "#050505", eyes: "#000000", height: 1.0 };
  [[-3.4, 7.2], [3.4, 13.2], [-3.4, 19.2], [3.4, 25.2]].forEach(([x, z], i) => {
    b.figure(`w${i + 1}`, [x ?? 0, 0, z ?? 0], { ...st, cloth: i % 2 ? "#e8e8e0" : "#d8d020" }, false).rotation.y = Math.PI;
  });
  b.figure("foreman", [0, 0, 36.5], { ...st, cloth: "#2a3040", height: 1.15 }, false).rotation.y = Math.PI;
  return {};
};
