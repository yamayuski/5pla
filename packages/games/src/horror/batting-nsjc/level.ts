import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * バッティングセンター（x=-6〜6, z=0〜20）。ケージ 1〜5 が奥向きに並ぶ。プレイヤーはケージ3の前。
 * 球数表示 n0〜n3 を切り替え。奥の投球機 machine の影に pitcher が立つ。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a4a3a");
  const wall = b.mat("#6a7270");
  const ceil = b.mat("#3a3e40");
  const net = b.mat("#101810", { alpha: 0.45 });
  b.room("hall", [0, 0, 10], 12, 20, 4, { floor, wall, ceiling: ceil }, []);
  for (let i = 0; i < 5; i++) {
    const x = -4.8 + i * 2.4;
    b.box(`plate-${i}`, [1.0, 0.02, 1.0], [x, 0.01, 4], b.mat("#d8d8d0"), { collide: false });
    const nt = b.box(`net-${i}`, [0.04, 3, 14], [x + 1.2, 1.5, 11], net, { collide: false });
    nt.isPickable = false;
    b.box(`mach-${i}`, [0.8, 1.2, 0.8], [x, 0.6, 17.5], b.mat("#2a3a5a"));
    b.box(`target-${i}`, [1.6, 1.2, 0.05], [x, 2.2, 19.9], b.mat("#8a2020"), { collide: false });
  }
  b.sign("counter", ["残り 100 球"], [0.9, 0.3], [0, 2.8, 1.0], 0, { bg: "#101010", fg: "#ffcc20", glow: 0.9 });
  const mk = (n: string, t: string) => { const s = b.sign(n, [t], [0.9, 0.3], [0, 2.8, 1.0], 0, { bg: "#101010", fg: "#ffcc20", glow: 0.9 }); s.setEnabled(false); };
  mk("n1", "残り 20 球");
  mk("n2", "残り 0 球");
  mk("n3", "残り ―― 球");
  b.sign("start", ["打席に立つ"], [0.5, 0.2], [0, 1.3, 3.0], 0, { bg: "#204020", fg: "#c0ffc0", glow: 0.5 });
  b.lamp("hall", [0, 3.7, 3], "#fff0d0", 0.5, 10, true);
  b.lamp("hall", [0, 3.7, 12], "#fff0d0", 0.5, 10, true);
  b.lamp("cage", [2.4, 3.7, 15], "#ffffff", 0.9, 8, true).light.setEnabled(false);
  const p = b.figure("pitcher", [2.4, 0, 17.0], { skin: "#b8bab2", cloth: "#2a2e46", hair: "#050505", eyes: "#000000", height: 1.05 }, false);
  p.rotation.y = Math.PI;
  const s = b.figure("watcher", [-4.8, 0, 14], { skin: "#b8bab2", cloth: "#303034", hair: "#050505", eyes: "#000000", height: 1.0 }, false);
  s.rotation.y = Math.PI / 2;
  return {};
};
