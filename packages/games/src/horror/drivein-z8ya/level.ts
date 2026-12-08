import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 国道沿いの廃ドライブイン店内（x=-5〜5, z=0〜16）。カウンター席とボックス席。奥にジュークボックス jukebox。
 * 曲ボタン track1〜3（interact）。客の人影 g1〜g4 は席に座る。厨房の窓 kitchen の奥に cook。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a48");
  const wall = b.mat("#a89878");
  const ceil = b.mat("#8a7a60");
  const red = b.mat("#a02828");
  b.room("diner", [0, 0, 8], 10, 16, 3, { floor, wall, ceiling: ceil }, []);
  b.box("counter", [6, 1.0, 0.8], [-1.5, 0.5, 11.5], b.mat("#4a3a2a"));
  for (let i = 0; i < 5; i++) b.cylinder(`stool-${i}`, 0.7, 0.4, [-3.5 + i * 1.2, 0.35, 10.6], red, { collide: false });
  for (const [x, z] of [[-3.5, 4], [3.5, 4], [3.5, 8]] as Array<[number, number]>) {
    b.box(`table-${x}-${z}`, [1.6, 0.75, 0.9], [x, 0.38, z], b.mat("#3a2a1c"));
  }
  b.box("juke", [1.2, 2.0, 0.7], [-4.6, 1.0, 14], b.mat("#c8a030", { emissive: "#3a2808" }));
  b.sign("jukebox", ["JUKEBOX", "コインを入れてください"], [1.0, 0.5], [-4.6, 1.5, 13.62], 0, { bg: "#2a1a0a", fg: "#ffcc40", glow: 0.9 });
  [["1. 山田　清", 1], ["2. ＿＿＿＿", 2], ["3. （あなた）", 3]].forEach(([t, i]) => {
    b.sign(`track${i}`, [String(t)], [0.8, 0.2], [-3.2, 1.0 + (Number(i) - 1) * 0.28, 13.62], 0, { bg: "#202020", fg: "#ffcc40", glow: 0.55 });
  });
  b.box("kitchen-win", [2.0, 1.0, 0.1], [3.8, 1.6, 15.9], b.mat("#05080c"), { collide: false });
  b.sign("menu", ["本日の　おすすめ", "ハンバーグ　　¥600"], [1.2, 0.5], [3.8, 2.4, 15.9], Math.PI, { bg: "#e8e0c0", fg: "#331", glow: 0.15 });
  b.lamp("diner", [0, 2.8, 4], "#ffcc90", 0.4, 9, true);
  b.lamp("diner", [0, 2.8, 11], "#ffcc90", 0.4, 9, true);
  b.lamp("juke", [-4.4, 2.0, 13], "#ffb040", 0.7, 6, true);
  const st = { skin: "#a8a8a0", cloth: "#3a3a40", hair: "#050505", eyes: "#000000", height: 1.0 };
  b.figure("g1", [-3.5, 0, 5.2], st, false).rotation.y = 0;
  b.figure("g2", [-2.3, 0.35, 10.6], { ...st, longHair: true, cloth: "#a02838" }, false).rotation.y = Math.PI;
  b.figure("g3", [3.5, 0, 5.2], st, false).rotation.y = 0;
  b.figure("g4", [-4.5, 0, 12.3], { ...st, cloth: "#d8d8c8" }, false).rotation.y = Math.PI;
  b.figure("cook", [3.8, 0, 15.2], { ...st, cloth: "#f0f0f0", height: 1.15 }, false).rotation.y = Math.PI;
  return {};
};
