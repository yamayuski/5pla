import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 片側通行規制中の夜の道路（x=-4〜4, z=0〜36）。路肩の工事フェンス、中央付近に穴（ライトスタンド付き）。
 * 誘導員 guard は進行方向の先（z=34）に立つ。赤灯 group red / 青灯 group green。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const road = b.mat("#2a2a2c");
  const fence = b.mat("#d86a10");
  const white = b.mat("#e8e8e0");
  const dirt = b.mat("#3a2e24");
  b.box("road", [8, 0.1, 40], [0, -0.05, 18], road);
  b.box("hole", [3.2, 0.02, 4], [-1.6, 0.01, 18], dirt, { collide: false });
  b.box("hole-ring", [3.4, 0.6, 0.1], [-1.6, 0.3, 16], fence);
  b.box("hole-ring2", [3.4, 0.6, 0.1], [-1.6, 0.3, 20], fence);
  for (const sx of [-1, 1]) {
    b.box(`wall-${sx}`, [0.3, 2.4, 40], [sx * 4.2, 1.2, 18], b.mat("#444448"));
    for (let i = 0; i < 8; i++) b.box(`cone-${sx}-${i}`, [0.3, 0.7, 0.3], [sx * 3.5, 0.35, 2 + i * 4.5], fence, { collide: false });
  }
  b.box("end-wall", [8, 2.4, 0.3], [0, 1.2, 38], b.mat("#444448"));
  b.box("start-wall", [8, 2.4, 0.3], [0, 1.2, -1.5], b.mat("#444448"));
  b.sign("rule", ["片側交互通行", "赤：止まれ　青：進め"], [1.6, 0.6], [2.4, 1.1, 3], 0, { bg: "#f0c820", fg: "#222", glow: 0.35 });
  b.sign("rule2", ["工事中", "ご迷惑をおかけします"], [1.6, 0.5], [-2.6, 1.0, 12], 0, { bg: "#f0c820", fg: "#222", glow: 0.35 });
  b.lamp("red", [0, 1.8, 30], "#ff2010", 1.4, 14, true).light.setEnabled(false);
  b.lamp("green", [0, 1.8, 30], "#30ff60", 1.0, 14, true).light.setEnabled(false);
  b.lamp("work", [-1.6, 2.5, 18], "#fff4d8", 1.2, 12, true);
  b.lamp("work", [0, 2.5, 4], "#fff4d8", 0.4, 8, true);
  const g = { skin: "#c0bcb0", cloth: "#d8e020", hair: "#050505", eyes: "#000000", height: 1.0 };
  for (const [n, x, z] of [["guard", 0, 33], ["g2", 2.2, 28], ["g3", -2.4, 24], ["g4", 1.2, 20]] as Array<[string, number, number]>) {
    const f = b.figure(n, [x, 0, z], g, n === "guard");
    f.rotation.y = Math.PI;
  }
  return {};
};
