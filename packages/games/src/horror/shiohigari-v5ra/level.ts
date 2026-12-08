import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 干潟（x=-8〜8, z=0〜36）。岸（z<2）から沖へ向かって砂地が続く。水面 tide は高さが変わる（custom raise）。
 * 砂地に立つ人影 w1〜w5。岸の階段 stairs（z=-1）は閉ざされる。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const sand = b.mat("#3a3830");
  const water = b.mat("#06101c", { alpha: 0.85, specular: 0.9 });
  b.box("flat", [16, 0.2, 38], [0, -0.1, 17], sand);
  b.box("wall-l", [0.3, 3, 38], [-8, 1.5, 17], b.mat("#181818"));
  b.box("wall-r", [0.3, 3, 38], [8, 1.5, 17], b.mat("#181818"));
  b.box("wall-n", [16, 3, 0.3], [0, 1.5, 36], b.mat("#181818"));
  b.box("seawall", [16, 1.6, 0.6], [0, 0.8, -2], b.mat("#5a5a5a"));
  b.sign("tide", ["潮見表", "満潮 23:40"], [0.9, 0.5], [-1.5, 1.2, -1.65], Math.PI, { bg: "#d8d8c8", fg: "#223", glow: 0.3 });
  const tide = b.box("tide-water", [16, 0.1, 38], [0, -0.35, 17], water, { collide: false });
  tide.isPickable = false;
  for (let i = 0; i < 9; i++) b.box(`shell-${i}`, [0.3, 0.1, 0.2], [Math.sin(i * 3.1) * 5, 0.03, 4 + i * 3.3], b.mat("#a8a090"), { collide: false });
  b.lamp("shore", [0, 3, 2], "#ffe0b0", 0.6, 10, true);
  b.lamp("far", [0, 2.5, 32], "#a0c0ff", 0.5, 10, true).light.setEnabled(false);
  const st = { skin: "#98a09e", cloth: "#202830", hair: "#050505", eyes: "#000000", height: 1.0 };
  ([[-5, 14], [4, 18], [-2, 24], [6, 28], [0, 33]] as Array<[number, number]>).forEach(([x, z], i) => {
    const f = b.figure(`w${i + 1}`, [x, 0, z], st, false);
    f.rotation.y = Math.PI * (x > 0 ? 1.2 : 0.8);
  });
  const g = b.figure("big", [0, 0, 32.5], { ...st, height: 1.35, longHair: true }, false);
  g.rotation.y = Math.PI;
  return { custom: { raise: () => { tide.position.y = Math.min(tide.position.y + 0.3, 0.05); } } };
};
