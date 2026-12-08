import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * コンビニの店内（x=-5〜5, z=0〜14）。入口の自動ドアは手前（z=0）、レジカウンター register は入口脇。
 * 棚の列 aisle1〜3。客の人影 cust1〜cust4 は棚の通路に立つ。冷蔵ケース cooler は奥の壁。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8c8c0", { specular: 0.4 });
  const wall = b.mat("#e8e8e0");
  const ceil = b.mat("#f0f0e8");
  const shelf = b.mat("#8a9aa8");
  b.room("store", [0, 0, 7], 10, 14, 3, { floor, wall, ceiling: ceil }, []);
  b.box("counter", [3.2, 1.0, 0.8], [3.0, 0.5, 2.0], b.mat("#d8d8d0"));
  b.box("door-glass", [2.4, 2.4, 0.05], [-2.2, 1.2, 0.1], b.mat("#080c10", { alpha: 0.4, specular: 0.8 }), { collide: false }).isPickable = false;
  for (let i = 0; i < 3; i++) {
    b.box(`aisle${i + 1}`, [0.6, 1.6, 6], [-3 + i * 3, 0.8, 8], shelf);
    b.sign(`label${i + 1}`, [["おにぎり・パン", "飲料", "日用品"][i] ?? ""], [1.0, 0.25], [-3 + i * 3, 2.1, 5.0], 0, { bg: "#c02020", fg: "#fff", glow: 0.45 });
  }
  b.box("cooler", [8, 2.2, 0.6], [0, 1.1, 13.5], b.mat("#c8d8e8", { specular: 0.7 }));
  b.sign("register", ["レジ　応対中"], [0.9, 0.25], [3.0, 1.2, 1.55], 0, { bg: "#204020", fg: "#d0ffd0", glow: 0.55 });
  const cnt = (n: string, t: string, on: boolean) => { const s = b.sign(n, ["入店", t], [0.6, 0.3], [-2.2, 2.6, 0.12], Math.PI, { bg: "#101010", fg: "#ffa030", glow: 0.9 }); s.setEnabled(on); };
  cnt("c0", "0 名", true);
  cnt("c1", "1 名", false);
  cnt("c2", "3 名", false);
  cnt("c3", "7 名", false);
  b.lamp("store", [-2, 2.8, 4], "#f4fff8", 0.7, 9, true);
  b.lamp("store", [2, 2.8, 4], "#f4fff8", 0.7, 9, true);
  b.lamp("store", [0, 2.8, 11], "#f4fff8", 0.6, 9, true);
  const st = { skin: "#a8aaa4", cloth: "#383840", hair: "#050505", eyes: "#000000", height: 1.0 };
  [[-3, 10], [0, 9], [3, 11], [-1.5, 12]].forEach(([x, z], i) => {
    b.figure(`cust${i + 1}`, [x ?? 0, 0, z ?? 0], { ...st, longHair: i % 2 === 1 }, false).rotation.y = i % 2 ? Math.PI : 0;
  });
  return {};
};
