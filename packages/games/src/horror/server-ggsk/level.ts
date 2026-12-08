import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * データセンターのサーバー室（x=-4〜4, z=0〜18）。ラック列（x=±1.5）の間が通路。
 * 温度表示 t0〜t3 は切り替え表示。非常扉 exit は奥 z=18、警報ランプ group alarm は赤。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a3e44", { specular: 0.3 });
  const wall = b.mat("#8a9096");
  const ceil = b.mat("#5a6068");
  const rack = b.mat("#14161a", { specular: 0.4 });
  b.room("dc", [0, 0, 9], 8, 18, 3, { floor, wall, ceiling: ceil }, ["n"]);
  b.wallWithGap("exit-wall", "x", [0, 0, 18], 8, 3, [0, 1.0, 2.1], wall);
  b.door("exit", [-0.5, 0, 18], 1.0, 2.1, 0, b.mat("#8a8e92"), { locked: true, interactive: false });
  b.sign("exit-sign", ["非常口"], [0.6, 0.18], [0, 2.4, 17.95], 0, { bg: "#106030", fg: "#e0ffe0", glow: 0.9 });
  for (const sx of [-1, 1]) for (let i = 0; i < 6; i++) {
    b.box(`rack-${sx}-${i}`, [1.2, 2.3, 1.0], [sx * 2.2, 1.15, 2.5 + i * 2.4], rack);
    b.box(`led-${sx}-${i}`, [0.05, 0.05, 0.6], [sx * 1.6, 1.8, 2.5 + i * 2.4], b.mat("#30ff60", { emissive: "#10aa30" }), { collide: false });
  }
  const t = (n: string, v: string, col: string, vis_: boolean) => {
    const s = b.sign(n, ["室温", v], [0.7, 0.4], [0, 2.2, 3.0], 0, { bg: "#080808", fg: col, glow: 0.9 });
    s.setEnabled(vis_);
    return s;
  };
  t("t0", "24℃", "#40ff80", true);
  t("t1", "31℃", "#ffd040", false);
  t("t2", "47℃", "#ff8020", false);
  t("t3", "—— ℃", "#ff2020", false);
  b.sign("ctrl", ["冷却 再起動"], [0.5, 0.25], [3.9, 1.4, 14], -Math.PI / 2 * -1, { bg: "#101828", fg: "#80c0ff", glow: 0.6 });
  b.lamp("dc", [0, 2.8, 4], "#d8f0ff", 0.55, 9, true);
  b.lamp("dc", [0, 2.8, 12], "#d8f0ff", 0.55, 9, true);
  b.lamp("alarm", [0, 2.8, 8], "#ff2010", 0.9, 12, true).light.setEnabled(false);
  const f = b.figure("op", [0, 0, 15.5], { skin: "#b8bcb4", cloth: "#e8e8e8", hair: "#050505", eyes: "#000000", height: 1.0 }, false);
  f.rotation.y = Math.PI;
  const f2 = b.figure("op2", [-0.4, 0, 6.6], { skin: "#b8bcb4", cloth: "#e8e8e8", hair: "#050505", eyes: "#000000", height: 1.0 }, false);
  f2.rotation.y = 0;
  return {};
};
