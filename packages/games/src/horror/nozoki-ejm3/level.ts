import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 築古マンション5階の外廊下（x=-1.1〜1.1, z=0〜20）。東側の壁に501〜505の扉。突き当たりは非常扉。
 * 各扉の看板 d501〜d505 を interact で「のぞく」。人影 behind は廊下の手前に立つ。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a665e");
  const wall = b.mat("#bdb8a8");
  const ceil = b.mat("#d0ccc0");
  const doorM = b.mat("#6a7a6a");
  b.room("corr", [0, 0, 10], 2.2, 20, 2.5, { floor, wall, ceiling: ceil }, ["n"]);
  b.wallWithGap("fire", "x", [0, 0, 20], 2.2, 2.5, [0, 1.0, 2.1], wall);
  b.door("fire-door", [-0.5, 0, 20], 1.0, 2.1, 0, b.mat("#8a3030"), { locked: true, interactive: false });
  b.sign("fire-sign", ["非常口"], [0.6, 0.2], [0, 2.3, 19.95], 0, { bg: "#106030", fg: "#e0ffe0", glow: 0.9 });
  for (let i = 0; i < 5; i++) {
    const z = 3 + i * 3.4;
    b.box(`door-${i}`, [0.08, 2.0, 0.9], [1.06, 1.0, z], doorM, { collide: false });
    b.sign(`d50${i + 1}`, [`50${i + 1}`], [0.3, 0.14], [1.0, 1.9, z], -Math.PI / 2 * -1, { bg: "#d0c8b0", fg: "#222" });
    b.box(`eye-${i}`, [0.02, 0.05, 0.05], [1.0, 1.55, z], b.mat("#e0e0e0", { emissive: "#808070" }), { collide: false });
  }
  b.lamp("corr", [0, 2.3, 4], "#d8e8c0", 0.5, 7, true);
  b.lamp("corr", [0, 2.3, 11], "#d8e8c0", 0.5, 7, true);
  b.lamp("corr", [0, 2.3, 17], "#d8e8c0", 0.5, 7, true);
  const st = { skin: "#c0c4bc", cloth: "#1c1c22", hair: "#050505", eyes: "#000000", height: 1.0, longHair: true };
  b.figure("behind-1", [0.2, 0, 1.6], st, false);
  b.figure("behind-2", [-0.2, 0, 7.0], st, false);
  const o = b.figure("outside", [0, 0, 21.4], st, false);
  o.rotation.y = Math.PI;
  return {};
};
