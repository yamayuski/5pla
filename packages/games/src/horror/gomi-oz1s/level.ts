import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 物が堆積した古い民家の内部。幅の狭い蛇行する獣道（x=-3〜3, z=0〜22）。
 * 荷物の山 pile1〜3 を interact で掘る。奥の仏間 butsudan に人影 ghost。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a3228");
  const wall = b.mat("#6a6458");
  const ceil = b.mat("#4a443a");
  const junk = [b.mat("#8a7a5a"), b.mat("#5a6a6a"), b.mat("#7a4a3a"), b.mat("#4a4a52"), b.mat("#9a9078")];
  const jk = (i: number) => junk[i % junk.length] ?? floor;
  b.room("house", [0, 0, 11], 6, 22, 2.6, { floor, wall, ceiling: ceil }, []);
  // 左右の荷物の壁（蛇行する獣道）
  const blocks: Array<[number, number, number, number]> = [
    [-2.0, 2.0, 2.0, 3.5], [1.8, 5.0, 2.4, 3.0], [-1.8, 8.5, 2.4, 3.5],
    [1.9, 12.0, 2.2, 3.5], [-2.0, 15.5, 2.0, 3.0], [1.8, 18.5, 2.4, 3.0],
  ];
  blocks.forEach(([x, z, w, d], i) => {
    for (let k = 0; k < 4; k++) {
      b.box(`junk-${i}-${k}`, [w * (0.7 + 0.1 * k), 0.7 + k * 0.5, d * (0.8 - 0.1 * k)], [x + (k % 2 ? 0.1 : -0.1), (0.7 + k * 0.5) / 2 + k * 0.1, z], jk(i + k));
    }
  });
  for (let i = 1; i <= 3; i++) {
    const z = 3.2 + i * 5.2;
    const x = i % 2 ? 0.9 : -0.9;
    b.box(`pile${i}`, [1.0, 0.9, 0.8], [x, 0.45, z], jk(i), { collide: true });
    b.sign(`pile${i}-hint`, ["掘る"], [0.3, 0.1], [x, 1.0, z - 0.42], 0, { bg: "#202020", fg: "#a0a0a0" });
  }
  b.box("altar", [1.8, 1.0, 0.7], [0, 0.5, 21.5], b.mat("#2a1c14"));
  b.sign("butsudan", ["仏間", "　"], [0.9, 0.3], [0, 2.0, 21.8], 0, { bg: "#2a1c14", fg: "#c8a860", glow: 0.15 });
  b.lamp("room", [0, 2.4, 3], "#ffd890", 0.35, 7, true);
  b.lamp("room", [0, 2.4, 14], "#ffd890", 0.3, 7, true);
  b.lamp("altar", [0, 1.4, 20.5], "#ff7030", 0.8, 6, true).light.setEnabled(false);
  const g = b.figure("ghost", [0, 0, 20.2], { skin: "#a8a8a0", cloth: "#4a4a50", hair: "#060606", eyes: "#000000", height: 1.0, longHair: true }, false);
  g.rotation.y = Math.PI;
  const s = b.figure("peek", [-0.3, 0, 9.5], { skin: "#a8a8a0", cloth: "#4a4a50", hair: "#060606", eyes: "#000000", height: 0.55, longHair: true }, false);
  s.rotation.y = 0;
  return {};
};
