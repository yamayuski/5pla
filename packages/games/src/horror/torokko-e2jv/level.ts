import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 廃坑のトロッコ軌道（x=-2〜2, z=0〜50）。両側に岩壁、木枠の支保。待避所 niche1〜niche4（interact：点検）。
 * 人影 m1〜m4 は待避所の中。突き当たりに行き止まりの崩落、落盤の向こうに foreman。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const rock = b.mat("#2a2622");
  const wood = b.mat("#4a3822");
  const rail = b.mat("#6a6a6a", { specular: 0.6 });
  b.room("tunnel", [0, 0, 25], 4, 50, 2.8, { floor: b.mat("#3a342c"), wall: rock, ceiling: rock }, ["n"]);
  b.box("cave-in", [4, 2.8, 1.5], [0, 1.4, 51], rock);
  b.box("rail-l", [0.08, 0.1, 50], [-0.7, 0.05, 25], rail, { collide: false });
  b.box("rail-r", [0.08, 0.1, 50], [0.7, 0.05, 25], rail, { collide: false });
  for (let i = 0; i < 25; i++) b.box(`tie-${i}`, [1.8, 0.06, 0.15], [0, 0.03, 1 + i * 2], wood, { collide: false });
  for (let i = 0; i < 12; i++) {
    b.box(`prop-l-${i}`, [0.2, 2.6, 0.2], [-1.85, 1.3, 3 + i * 4], wood, { collide: false });
    b.box(`prop-r-${i}`, [0.2, 2.6, 0.2], [1.85, 1.3, 3 + i * 4], wood, { collide: false });
    b.box(`beam-${i}`, [4, 0.2, 0.2], [0, 2.7, 3 + i * 4], wood, { collide: false });
  }
  [8, 20, 32, 44].forEach((z, i) => {
    const side = i % 2 ? 1 : -1;
    b.sign(`niche${i + 1}`, ["待避所", `No.${i + 1}`], [0.5, 0.3], [side * 1.82, 1.5, z], side > 0 ? -Math.PI / 2 : Math.PI / 2, { bg: "#d8c880", fg: "#221", glow: 0.55 });
  });
  b.sign("map", ["坑内　案内", "全長 50m　待避所 4"], [1.0, 0.5], [0, 1.6, 0.2], Math.PI, { bg: "#e8e0c0", fg: "#221", glow: 0.25 });
  for (let i = 0; i < 6; i++) b.lamp("mine", [0, 2.4, 4 + i * 8], "#ffcc70", 0.3, 7, true);
  b.lamp("end", [0, 2.0, 48], "#ff5020", 0.9, 7, true).light.setEnabled(false);
  const st = { skin: "#9ca09a", cloth: "#3a3a30", hair: "#050505", eyes: "#000000", height: 1.0 };
  [[-1.5, 8], [1.5, 20], [-1.5, 32], [1.5, 44]].forEach(([x, z], i) => {
    b.figure(`m${i + 1}`, [x ?? 0, 0, z ?? 0], { ...st, cloth: i % 2 ? "#c8a020" : "#3a3a30" }, false).rotation.y = (x ?? 0) < 0 ? Math.PI / 2 : -Math.PI / 2;
  });
  b.figure("foreman", [0, 0, 49.6], { ...st, cloth: "#d8a020", height: 1.15, longHair: false }, false).rotation.y = Math.PI;
  return {};
};
