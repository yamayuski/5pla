import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 山の峠道（幅5m, z=0〜50）。左側がガードレール(x=-2.8)の外は崖、右は岩肌。
 * ヘッドライトの光 group beam が、時々、道を横切る。人影 g1〜g4 はガードレールの外から内側へ移る。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const road = b.mat("#26282a");
  const rock = b.mat("#1c1e20");
  const rail = b.mat("#a8aaa8", { specular: 0.5 });
  b.box("road", [5.4, 0.1, 54], [0, -0.05, 24], road);
  b.box("rock", [3, 6, 54], [4.8, 3, 24], rock);
  b.box("cliff", [3, 0.2, 54], [-5.2, -2.0, 24], rock, { collide: false });
  b.box("rail", [0.12, 0.7, 54], [-2.7, 0.7, 24], rail);
  for (let i = 0; i < 18; i++) b.box(`rpost-${i}`, [0.12, 0.9, 0.12], [-2.7, 0.45, 1 + i * 3], rail, { collide: false });
  b.box("end-n", [6, 3, 0.3], [0, 1.5, 51.5], rock);
  b.box("end-s", [6, 3, 0.3], [0, 1.5, -3], rock);
  b.box("wall-out", [0.3, 3, 54], [-3.2, 1.5, 24], b.mat("#101010"), { collide: true });
  b.sign("curve", ["急カーブ", "落石注意"], [0.9, 0.5], [2.3, 1.4, 6], 0, { bg: "#f0c820", fg: "#222", glow: 0.3 });
  b.sign("mirror", ["カーブミラー"], [0.6, 0.3], [2.3, 2.2, 28], 0, { bg: "#c8d8e0", fg: "#222", glow: 0.4 });
  b.sign("km", ["麓まで 4 km"], [0.7, 0.25], [2.3, 1.0, 40], 0, { bg: "#106030", fg: "#fff", glow: 0.4 });
  b.lamp("beam", [0, 1.3, 20], "#fff8e0", 1.6, 24, true).light.setEnabled(false);
  b.lamp("beam", [0, 1.3, 36], "#fff8e0", 1.6, 24, true).light.setEnabled(false);
  b.lamp("end", [0, 2.5, 48], "#ff6020", 0.6, 8, true).light.setEnabled(false);
  const st = { skin: "#a8aca8", cloth: "#d8d4c8", hair: "#050505", eyes: "#000000", height: 1.0, longHair: true };
  const mk = (n: string, x: number, z: number, ry: number) => { const f = b.figure(n, [x, 0, z], st, false); f.rotation.y = ry; };
  mk("g1", -3.4, 14, Math.PI / 2);
  mk("g2", -2.2, 22, Math.PI / 2);
  mk("g3", -2.0, 30, Math.PI / 2);
  mk("g4", 0.0, 44, Math.PI);
  return {};
};
