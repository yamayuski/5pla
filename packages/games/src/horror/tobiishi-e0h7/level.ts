import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 山あいの川の飛び石渡り（川幅20m, z=0〜22）。手前の河原 z<2、対岸 z>20。
 * 飛び石 st1〜st12 は一本道に並ぶ。石番号の看板 n3 / n6 / n9 / n12 を interact で数える。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const rock = b.mat("#3a3c3e");
  const water = b.mat("#050c14", { specular: 0.9 });
  const grass = b.mat("#1a2418");
  b.box("bank-s", [14, 0.3, 6], [0, -0.15, -1], grass);
  b.box("bank-n", [14, 0.3, 8], [0, -0.15, 25], grass);
  b.box("river", [40, 0.1, 22], [0, -0.45, 11], water, { collide: false }).isPickable = false;
  b.box("wall-l", [0.3, 3, 40], [-6, 1.2, 12], b.mat("#222"));
  b.box("wall-r", [0.3, 3, 40], [6, 1.2, 12], b.mat("#222"));
  b.box("wall-s", [12, 3, 0.3], [0, 1.2, -3.8], b.mat("#222"));
  b.box("wall-n", [12, 3, 0.3], [0, 1.2, 29], b.mat("#222"));
  for (let i = 1; i <= 12; i++) {
    const x = Math.sin(i * 1.7) * 0.5;
    b.box(`st${i}`, [1.3, 0.12, 1.1], [x, -0.06, 1.2 + i * 1.7], rock);
  }
  for (const n of [3, 6, 9, 12]) b.sign(`n${n}`, [`${n}`], [0.3, 0.2], [Math.sin(n * 1.7) * 0.5, 0.6, 1.2 + n * 1.7 + 0.2], 0, { bg: "#c8c0a0", fg: "#222", glow: 0.45 });
  b.sign("warn", ["増水注意", "石は十二個"], [1.0, 0.45], [-1.6, 1.0, 1.0], 0, { bg: "#f0c820", fg: "#222", glow: 0.35 });
  b.lamp("bank", [0, 2.5, 0], "#ffe0a0", 0.5, 8, true);
  b.lamp("far", [0, 2.5, 25], "#ffe0a0", 0.6, 8, true).light.setEnabled(false);
  const st = { skin: "#9ea4a4", cloth: "#d8d0b8", hair: "#050505", eyes: "#000000", height: 1.0, longHair: true };
  for (const [n, z] of [["w1", 28], ["w2", 14], ["w3", 9]] as Array<[string, number]>) {
    const f = b.figure(n, [0.4, -0.1, z], st, false);
    f.rotation.y = Math.PI;
  }
  return {};
};
