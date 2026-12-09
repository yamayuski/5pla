import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 古い町並みの夜回りの道（x=-3〜3, z=0〜46）。両側に町家の壁。辻ごとに火の用心の札 fire1〜fire4（interact）。
 * 突き当たりの木戸 gate の前に人影 caller が立つ。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const road = b.mat("#3a342c");
  const wall = b.mat("#4a3a2a");
  const roof = b.mat("#1c1816");
  b.box("road", [6, 0.1, 50], [0, -0.05, 22], road);
  for (const sx of [-1, 1]) {
    b.box(`house-${sx}`, [4, 4.5, 50], [sx * 5, 2.25, 22], wall);
    b.box(`eave-${sx}`, [1.2, 0.2, 50], [sx * 2.7, 3.2, 22], roof, { collide: false });
  }
  b.box("end", [6, 4, 0.4], [0, 2, 48], wall);
  b.box("gate", [2.6, 2.6, 0.3], [0, 1.3, 47.6], b.mat("#2a2018"));
  b.box("back", [6, 4, 0.4], [0, 2, -3], wall);
  [10, 20, 30, 40].forEach((z, i) => {
    const side = i % 2 ? 1 : -1;
    b.sign(`fire${i + 1}`, ["火の用心", ["マッチ一本", "戸締り", "火の元", "あなたの番"][i] ?? ""], [0.5, 0.5], [side * 2.95, 1.5, z], side > 0 ? -Math.PI / 2 : Math.PI / 2, { bg: "#d8c8a0", fg: "#331", glow: 0.35 });
    b.lamp("lane", [side * 2.2, 2.6, z], "#ffb060", 0.6, 8, true);
  });
  b.sign("hyoshigi", ["拍子木を打つ"], [0.6, 0.2], [0, 1.2, 1.4], 0, { bg: "#d8c8a0", fg: "#331", glow: 0.4 });
  b.lamp("gate", [0, 2.5, 46], "#ff6020", 0.7, 7, true).light.setEnabled(false);
  const st = { skin: "#a8a8a0", cloth: "#2a2420", hair: "#050505", eyes: "#000000", height: 1.0 };
  [[-1.8, 14], [1.8, 26], [-1.6, 36]].forEach(([x, z], i) => {
    const f = b.figure(`far${i + 1}`, [x ?? 0, 0, z ?? 0], st, false);
    f.rotation.y = Math.PI;
  });
  const c = b.figure("caller", [0, 0, 44.6], { ...st, cloth: "#c8c0a8", longHair: true, height: 1.1 }, false);
  c.rotation.y = Math.PI;
  return {};
};
