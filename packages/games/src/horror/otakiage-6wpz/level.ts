import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 神社の境内（x=-6〜6, z=0〜26）。手前に鳥居 torii、中央に炉 furnace（z=16）、脇に供養品の台 offer1〜3。
 * 炉の炎 group fire。参道（炉の先）に人影 queue1〜queue4 が並ぶ。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const gravel = b.mat("#3a3a38");
  const wood = b.mat("#5a2a20");
  const stone = b.mat("#58585a");
  b.box("ground", [12, 0.1, 30], [0, -0.05, 12], gravel);
  for (const sx of [-1, 1]) {
    b.box(`wall-${sx}`, [0.4, 2.6, 30], [sx * 6, 1.3, 12], b.mat("#1c1c1e"));
    b.box(`pillar-${sx}`, [0.5, 4, 0.5], [sx * 1.6, 2, 2.5], wood);
    b.cylinder(`lantern-${sx}`, 1.6, 0.6, [sx * 3.4, 0.8, 8], stone);
  }
  b.box("torii-top", [4.2, 0.4, 0.5], [0, 3.8, 2.5], wood, { collide: false });
  b.box("end", [12, 3, 0.4], [0, 1.5, 27], b.mat("#1c1c1e"));
  b.box("back", [12, 3, 0.4], [0, 1.5, -3], b.mat("#1c1c1e"));
  b.box("furnace", [2.6, 1.0, 2.0], [0, 0.5, 16], stone);
  b.box("flame", [1.6, 1.0, 1.2], [0, 1.2, 16], b.mat("#ff6a10", { emissive: "#ff4400" }), { collide: false }).isPickable = false;
  for (let i = 1; i <= 3; i++) {
    const x = -2.4 + (i - 1) * 2.4;
    b.box(`dai${i}`, [0.9, 0.7, 0.7], [x, 0.35, 10], wood);
    b.sign(`offer${i}`, [["古い写真", "人形の髪", "名札"][i - 1] ?? ""], [0.7, 0.22], [x, 0.9, 9.6], 0, { bg: "#e8dcc0", fg: "#331", glow: 0.35 });
  }
  b.sign("rule", ["お焚き上げ", "燃やすのは　三つ"], [1.0, 0.45], [-3.0, 1.4, 4], 0, { bg: "#e8dcc0", fg: "#331", glow: 0.25 });
  b.lamp("fire", [0, 1.8, 16], "#ff7020", 0.4, 10, true).light.setEnabled(false);
  b.lamp("yard", [0, 3.2, 6], "#ffe0b0", 0.4, 10, true);
  const st = { skin: "#a8a8a2", cloth: "#e8e0d0", hair: "#050505", eyes: "#000000", height: 1.0 };
  [[-1.4, 21], [1.4, 23], [-0.6, 24.5], [0.9, 25.5]].forEach(([x, z], i) => {
    const f = b.figure(`queue${i + 1}`, [x ?? 0, 0, z ?? 0], { ...st, longHair: i % 2 === 0 }, false);
    f.rotation.y = Math.PI;
  });
  const p = b.figure("priest", [0, 0, 19.5], { ...st, cloth: "#222230", height: 1.1 }, false);
  p.rotation.y = Math.PI;
  return {};
};
