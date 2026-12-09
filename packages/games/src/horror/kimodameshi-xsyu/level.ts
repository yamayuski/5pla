import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 林間学校の裏山の小道（x=-3〜3, z=0〜40）。道の両脇に杉の木、チェックポイントの机 cp1〜cp5 に名札。
 * 終点の祠 shrine の脇に人影 kid6（六人目）が立つ。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const dirt = b.mat("#3a3226");
  const bark = b.mat("#2a2018");
  const leaf = b.mat("#0e1a10");
  b.box("path", [6, 0.1, 44], [0, -0.05, 20], dirt);
  b.box("hedge-l", [1, 4, 44], [-3.6, 2, 20], leaf);
  b.box("hedge-r", [1, 4, 44], [3.6, 2, 20], leaf);
  b.box("hedge-s", [8, 4, 1], [0, 2, -2.2], leaf);
  b.box("hedge-n", [8, 4, 1], [0, 2, 43], leaf);
  const rng = (i: number) => ((i * 7919) % 100) / 100;
  for (let i = 0; i < 16; i++) {
    const side = i % 2 ? 1 : -1;
    b.cylinder(`cedar-${i}`, 6, 0.5, [side * (2.2 + rng(i) * 0.8), 3, 2 + i * 2.6], bark, { collide: false });
  }
  const names = ["あおい", "けんた", "ひなた", "りく", "ゆうと"];
  names.forEach((n, i) => {
    const z = 6 + i * 7;
    const side = i % 2 ? 1 : -1;
    b.box(`desk-${i + 1}`, [0.8, 0.8, 0.5], [side * 1.7, 0.4, z], b.mat("#6a5030"));
    b.sign(`cp${i + 1}`, ["名札", n], [0.5, 0.3], [side * 1.7, 1.0, z - 0.27], 0, { bg: "#f0e8c8", fg: "#222", glow: 0.3 });
    b.lamp("path", [side * 1.7, 1.2, z], "#ffcc80", 0.35, 5, true);
  });
  b.sign("last", ["名札", "あなた"], [0.5, 0.3], [0, 1.0, 40.9], 0, { bg: "#f0e8c8", fg: "#222", glow: 0.3 });
  b.box("shrine", [1.6, 1.4, 1.2], [0, 0.7, 41.8], b.mat("#4a3a2c"));
  b.lamp("shrine", [0, 1.5, 40.5], "#ff6020", 0.8, 7, true).light.setEnabled(false);
  const f = b.figure("kid6", [1.4, 0, 39.6], { skin: "#c4c6c0", cloth: "#e8e0d0", hair: "#060606", eyes: "#000000", height: 0.8 }, false);
  f.rotation.y = Math.PI;
  b.figure("kid-a", [0.6, 0, 14], { skin: "#c4c6c0", cloth: "#d8d8c8", hair: "#060606", eyes: "#000000", height: 0.8 }, false).rotation.y = 0;
  return {};
};
